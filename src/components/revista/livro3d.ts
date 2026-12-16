import { avancoPara, angulo, CURVA, limita, sombra, tiras } from "./dobra";

/**
 * O livro em 3D, so com CSS: nada vira imagem.
 *
 * Parado, sao duas paginas HTML de verdade (texto nitido, botoes clicaveis)
 * sobre um miolo com espessura. So a folha que esta virando e cortada em tiras
 * verticais, cada uma com uma copia da pagina, que giram juntas e formam a
 * curva do papel; ao pousar, ela some e fica a pagina inteira.
 *
 * Medidas: x = 0 na lombada, y = 0 no topo, z = 0 na face das paginas. As duas
 * paginas abertas ficam sempre na mesma altura (por isso a foto dupla nao tem
 * emenda) e o miolo de cada lado cresce para baixo.
 *
 * `v` e a quantidade de folhas ja viradas. Com uma pagina por vez (celular),
 * cada pagina conta como uma folha e o lado esquerdo nao aparece.
 */
type Opcoes = {
  palco: HTMLElement; moldes: HTMLElement[]; folha: number; altura: number;
  uma: boolean; plano: boolean; inicial: number; aoVirar: (pagina: number) => void;
};
type Voo = { folhas: Folheando[]; de: number; ate: number; p: number[] };
type Folheando = { el: HTMLElement; curva: number; dura: boolean; mostra: (p: number, z: number) => void };
type Gesto = { id: number; x: number; y: number; puxando: boolean; frente: boolean; ultimo: number; quando: number; vel: number };

const DURACAO = 1050;
const ATRASO = 0.13;

const cria = (classe: string, pai?: HTMLElement, l?: number, a?: number) => {
  const d = document.createElement("div");
  d.className = classe;
  if (l !== undefined) d.style.width = `${l}px`;
  if (a !== undefined) d.style.height = `${a}px`;
  pai?.append(d);
  return d;
};
const mistura = (a: number, b: number, t: number) => a + (b - a) * t;
const ritmo = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export class Livro3D {
  private v: number;
  private alvo: number;
  private ultima: number;
  private voo: Voo | null = null;
  private quadro = 0;
  private prontas = new Map<number, Folheando>();
  private espera = 0;
  private gesto: Gesto | null = null;
  private engoleClique = false;
  private calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  private fim = new AbortController();

  private borda: number;   // quanto a capa dura passa do miolo
  private tabua: number;   // espessura da capa dura
  private grosso: number;  // espessura do miolo inteiro
  private cena: HTMLElement;
  private chao: HTMLElement;
  private lombada: HTMLElement;
  private dir: Lado;
  private esq: Lado;

  constructor(private o: Opcoes) {
    const n = o.moldes.length;
    this.ultima = o.uma ? n - 1 : n / 2;
    this.v = this.alvo = this.folhaDe(o.inicial);
    const { folha: L, altura: A, palco } = o;
    this.borda = Math.max(2, Math.round(L * 0.011));
    this.tabua = Math.max(2, L * 0.009);
    this.grosso = L * 0.092;

    palco.replaceChildren();
    // Inclinado, o texto perde nitidez em tela comum: a pagina parada e desenhada
    // com o dobro do tamanho e reduzida. Tela de celular ja tem pontos de sobra.
    palco.classList.toggle("fina", !o.plano && window.devicePixelRatio < 2);
    palco.style.width = `${L * (o.uma ? 1 : 2)}px`;
    palco.style.height = `${A}px`;
    palco.style.perspective = `${Math.round(L * 6.5)}px`;
    this.cena = cria("rv-cena", palco);
    this.chao = cria("rv-chao", this.cena, L, A);
    this.lombada = cria("rv-lombada", this.cena, this.grosso + this.tabua * 2, A + this.borda * 2);
    cria("nome", this.lombada).textContent = "Lavras";
    this.lombada.setAttribute("aria-hidden", "true");
    this.esq = new Lado(this.cena, L, A, this.borda, this.tabua, this.grosso, true);
    this.dir = new Lado(this.cena, L, A, this.borda, this.tabua, this.grosso, false);
    this.assenta();

    const ouve = { signal: this.fim.signal };
    if (!o.plano) {
      palco.addEventListener("pointerdown", this.aperta, ouve);
      palco.addEventListener("pointermove", this.move, ouve);
      palco.addEventListener("pointerup", this.solta, ouve);
      palco.addEventListener("pointercancel", this.solta, ouve);
      palco.addEventListener("click", this.clica, { ...ouve, capture: true });
    }
  }

  destroi() {
    this.fim.abort();
    cancelAnimationFrame(this.quadro);
    window.clearTimeout(this.espera);
    this.o.palco.replaceChildren();
  }

  proxima() { this.vai(this.alvo + 1); }
  anterior() { this.vai(this.alvo - 1); }
  ir(pagina: number) { this.vai(this.folhaDe(pagina)); }

  /* ---------- Paginas ---------- */

  private folhaDe(pagina: number) {
    const p = limita(pagina, 1, this.o.moldes.length);
    return this.o.uma ? p - 1 : Math.floor(p / 2);
  }
  /** Numero impresso da pagina a direita (ou da unica), com `v` folhas viradas. */
  private direita(v: number) { return this.o.uma ? v + 1 : 2 * v + 1; }
  private esquerda(v: number) { return this.o.uma ? 0 : 2 * v; }
  private eCapa(n: number) { return n === 1 || n === this.o.moldes.length; }

  private copia(n: number) {
    const molde = this.o.moldes[n - 1];
    if (!molde) return null;
    const c = molde.cloneNode(true) as HTMLElement;
    c.classList.add(n % 2 || this.o.uma ? "lado-dir" : "lado-esq");
    // Sem isto a foto pode piscar no primeiro quadro da copia.
    c.querySelectorAll("img").forEach((i) => { i.decoding = "sync"; });
    return c;
  }

  /* ---------- Animacao ---------- */

  private vai(v: number) {
    this.alvo = limita(v, 0, this.ultima);
    // Ja virando: a folha no ar acelera e a proxima sai quando ela pousar.
    if (this.voo || this.alvo === this.v) return;
    if (this.calmo) { this.pousa(this.alvo); return; }
    const frente = this.alvo > this.v;
    this.decola(this.alvo);
    this.anima(frente);
  }

  /** Solta as folhas entre a posicao atual e `para`; num salto, vao em leque. */
  private decola(para: number) {
    const de = Math.min(this.v, para), ate = Math.max(this.v, para);
    const quantas = Math.min(ate - de, 3);
    const temCapa = de === 0 || (!this.o.uma && ate === this.ultima);
    const folhas = quantas === 1 ? [this.pronta(de)] : Array.from({ length: quantas }, (_, i) =>
      this.monta(i === 0 ? de : i === quantas - 1 ? ate - 1 : -1, temCapa ? 0.2 : CURVA));
    const p0 = para > this.v ? 0 : 1;
    this.voo = { folhas, de, ate, p: folhas.map(() => p0) };
    this.poe(this.esquerda(de), this.direita(ate));
    folhas.forEach((f) => { f.el.style.visibility = "visible"; if (!f.el.isConnected) this.cena.append(f.el); });
    this.desenha();
  }

  /** Monta a folha `k` (a que vira da posicao k para k + 1); -1 e uma folha em branco. */
  private monta(k: number, curva = CURVA) {
    const dura = k === 0 || (!this.o.uma && k === this.ultima - 1);
    const frente = k < 0 ? 0 : this.direita(k), verso = k < 0 ? 0 : this.esquerda(k + 1);
    return dura ? this.folhaDura(frente, verso) : this.folhaMole(frente, verso, curva);
  }

  /** A folha `k`, de preferencia a que ja estava montada, escondida, a espera. */
  private pronta(k: number) {
    const f = this.prontas.get(k) ?? this.monta(k);
    this.prontas.set(k, f);
    return f;
  }

  /** Enquanto a pessoa le, monta as duas folhas vizinhas: assim virar nao engasga. */
  private prepara() {
    window.clearTimeout(this.espera);
    if (this.calmo || this.o.plano) return;
    const uteis = [this.v, this.v - 1].filter((k) => k >= 0 && k < this.ultima);
    this.prontas.forEach((f, k) => { if (!uteis.includes(k)) { f.el.remove(); this.prontas.delete(k); } });
    const proxima = () => {
      const k = uteis.find((x) => !this.prontas.has(x));
      if (k === undefined || this.voo) return;
      const f = this.pronta(k);
      f.el.style.visibility = "hidden";
      this.cena.append(f.el);
      this.espera = window.setTimeout(proxima, 120);
    };
    this.espera = window.setTimeout(proxima, 200);
  }

  private anima(frente: boolean) {
    const voo = this.voo;
    if (!voo) return;
    const n = voo.folhas.length;
    const partida = [...voo.p], chegada = frente ? 1 : 0;
    const falta = Math.max(...partida.map((p) => Math.abs(chegada - p)));
    const solto = falta < 0.999; // veio da mao: desacelera, sem arrancar de novo
    const dura = DURACAO * (solto ? mistura(0.35, 1, falta) : 1);
    const total = 1 + ATRASO * (n - 1);
    let t = 0, antes = performance.now();
    const passo = (agora: number) => {
      const pressa = this.alvo !== (frente ? voo.ate : voo.de) && !solto ? 2.4 : 1;
      t += (Math.min(agora - antes, 50) / dura) * pressa;
      antes = agora;
      voo.p = partida.map((p, i) => {
        const x = limita(t - ATRASO * (frente ? i : n - 1 - i));
        return mistura(p, chegada, solto ? 1 - (1 - x) ** 3 : ritmo(x));
      });
      if (t < total) {
        this.desenha();
        this.quadro = requestAnimationFrame(passo);
      } else this.pousa(frente ? voo.ate : voo.de);
    };
    this.quadro = requestAnimationFrame(passo);
  }

  private pousa(v: number) {
    cancelAnimationFrame(this.quadro);
    const guardadas = [...this.prontas.values()];
    this.voo?.folhas.forEach((f) => { if (guardadas.includes(f)) f.el.style.visibility = "hidden"; else f.el.remove(); });
    this.voo = null;
    const mudou = v !== this.v;
    this.v = v;
    this.assenta();
    if (mudou) this.o.aoVirar(v === 0 ? 1 : this.o.uma ? v + 1 : 2 * v);
    if (this.alvo !== v) this.vai(this.alvo);
  }

  private assenta() {
    this.poe(this.esquerda(this.v), this.direita(this.v));
    this.desenha();
    this.prepara();
  }

  private poe(esq: number, dir: number) {
    this.esq.poe(esq, () => this.copia(esq), this.eCapa(esq));
    this.dir.poe(dir, () => this.copia(dir), this.eCapa(dir));
  }

  /** Poe tudo no lugar para a posicao atual: folhas no ar, miolo, sombras e camera. */
  private desenha() {
    const { folha: L, altura: A, uma, plano } = this.o;
    const voo = this.voo, u = this.ultima;
    const media = voo ? voo.p.reduce((a, b) => a + b, 0) / voo.p.length : 0;
    const v = voo ? mistura(voo.de, voo.ate, media) : this.v;
    const inicio = 1 - limita(v), final = limita(v - (u - 1)), fechado = Math.max(inicio, final);
    const T = this.grosso, b = this.tabua;

    if (uma) {
      const h = mistura(T * (1 - limita(v - 1, 0, u - 2) / (u - 2)), T, final);
      this.esq.mostra(0, 0, 0, false);
      this.dir.mostra(h, b * fechado, fechado, true);
    } else {
      this.esq.mostra((T * limita(v - 1, 0, u - 2)) / (u - 2), b * final, final, voo ? voo.de > 0 : v > 0);
      this.dir.mostra((T * limita(u - 1 - v, 0, u - 2)) / (u - 2), b * inicio, inicio, voo ? voo.ate < u : v < u);
    }

    const lombadaX = uma ? -L / 2 : (L / 2) * (final - inicio);
    const tomba = plano ? 0 : 21;
    const gira = plano ? 0 : 27 * (inicio - final);
    const desce = plano ? 0 : fechado * (T / 2);
    this.cena.style.transform = `rotateX(${tomba}deg) rotateY(${gira}deg) translate3d(${lombadaX}px, ${-A / 2}px, ${desce}px)`;

    this.lombada.style.visibility = fechado > 0.02 && !plano ? "visible" : "hidden";
    // Fechado na capa, a lombada e vista pela esquerda; na contracapa, pela direita.
    this.lombada.style.transform = inicio > 0
      ? `translate3d(0, ${-this.borda}px, ${-T - b * 2}px) rotateY(-90deg)`
      : `translate3d(${uma ? L + this.borda : 0}px, ${-this.borda}px, 0) rotateY(90deg)`;

    // A sombra na mesa cresce so quando a capa desce, nao enquanto ela sobe.
    const pousado = (f: number) => limita(-Math.cos(Math.PI * (1 - f)));
    const esqL = uma ? 0 : pousado(inicio), dirL = uma ? 1 : pousado(final);
    this.chao.style.transform = `translate3d(${-L * esqL}px, 0, ${-T - b * 2}px) scaleX(${esqL + dirL})`;

    let somD = 0, somE = 0, alcD = 0, alcE = 0;
    voo?.folhas.forEach((f, i) => {
      const p = voo.p[i], n = voo.folhas.length;
      f.mostra(p, 0.8 + 0.8 * mistura(n - i, i + 1, p));
      const { borda, altura } = tiras(p, 12, f.curva);
      const ar = limita(altura * 1.6);
      alcD = Math.max(alcD, limita(borda + altura * 0.25, 0.12)); somD = Math.max(somD, ar * 0.5);
      alcE = Math.max(alcE, limita(-borda + altura * 0.12, 0.1)); somE = Math.max(somE, ar * 0.4 * limita(p * 1.6 - 0.3));
    });
    this.dir.sombreia(alcD, somD);
    this.esq.sombreia(alcE, somE);
  }

  /* ---------- Folhas no ar ---------- */

  private folhaMole(frente: number, verso: number, curva: number): Folheando {
    const { folha: L, altura: A, uma } = this.o;
    const n = uma ? 10 : 14;
    const el = cria("rv-voo");
    el.setAttribute("aria-hidden", "true");
    const cortes = Array.from({ length: n + 1 }, (_, j) => Math.round((L * j) / n));
    const partes = Array.from({ length: n }, (_, j) => {
      const x = cortes[j], l = cortes[j + 1] - x;
      const tira = cria("rv-tira", el, l, A);
      const lado = (pagina: number, atras: boolean) => {
        // 1px a mais de cada lado do corte fecha a fresta entre as tiras.
        const sobra = j < n - 1 ? 1 : 0;
        const f = cria(`rv-face${atras ? " verso" : ""}`, tira, l + sobra, A);
        if (atras) f.style.transformOrigin = `${l / 2}px 0`;
        const c = pagina ? this.copia(pagina) : null;
        if (c) {
          c.style.cssText = `position:absolute;top:0;width:${L}px;height:${A}px;left:${atras ? -(L - cortes[j + 1]) : -x}px`;
          if (atras && sobra) { f.style.left = "-1px"; f.style.transformOrigin = `${l / 2 + 1}px 0`; c.style.left = `${-(L - cortes[j + 1] - 1)}px`; }
          f.append(c);
        }
        return [cria("rv-luz a", f), cria("rv-luz b", f)];
      };
      return { tira, frente: lado(frente, false), verso: lado(verso, true) };
    });
    const mostra = (p: number, z: number) => {
      tiras(p, n, curva).lista.forEach((t, j) => {
        const { tira, frente: f, verso: w } = partes[j];
        tira.style.transform = `translate3d(${t.x * L}px, 0, ${t.z * L + z}px) rotateY(${-t.a}rad)`;
        const a0 = angulo(p, j / n, curva), a1 = angulo(p, (j + 1) / n, curva);
        f[0].style.opacity = `${sombra(a0, false)}`; f[1].style.opacity = `${sombra(a1, false)}`;
        w[0].style.opacity = `${sombra(a1, true)}`; w[1].style.opacity = `${sombra(a0, true)}`;
      });
      // No celular a folha sai pela esquerda da tela em vez de pousar.
      if (uma) el.style.opacity = `${limita((1 - p) * 8)}`;
    };
    return { el, curva, dura: false, mostra };
  }

  private folhaDura(frente: number, verso: number): Folheando {
    const { folha: L, altura: A, uma } = this.o;
    const el = cria("rv-voo");
    el.setAttribute("aria-hidden", "true");
    const b = this.tabua, o = this.borda;
    prancha(el, L, A, o, b);
    const luzes = [frente, verso].map((pagina, i) => {
      const atras = i === 1, capa = this.eCapa(pagina);
      const f = cria(`rv-face${atras ? " verso" : ""}`, el, L, A);
      if (capa) { f.style.top = `${-o}px`; f.style.width = `${L + o}px`; f.style.height = `${A + o * 2}px`; }
      f.style.transform = atras ? `translate3d(${capa ? L + o : L}px, 0, ${-b - 0.6}px) rotateY(180deg)` : "translateZ(.6px)";
      const c = this.copia(pagina);
      if (c) { c.style.cssText = "position:absolute;inset:0"; f.append(c); }
      const luz = cria("rv-luz", f);
      return luz;
    });
    const mostra = (p: number, z: number) => {
      const a = angulo(p, 1, 0);
      el.style.transform = `translateZ(${z - b * p}px) rotateY(${-a}rad)`;
      luzes.forEach((l, i) => { l.style.opacity = `${sombra(a, i === 1)}`; });
      if (uma) el.style.opacity = `${limita((1 - p) * 8)}`;
    };
    return { el, curva: 0, dura: true, mostra };
  }

  /* ---------- Mao: puxar e clicar ---------- */

  private aperta = (e: PointerEvent) => {
    if (e.button !== 0 || !e.isPrimary) return;
    this.engoleClique = false;
    this.gesto = { id: e.pointerId, x: e.clientX, y: e.clientY, puxando: false, frente: true, ultimo: e.clientX, quando: e.timeStamp, vel: 0 };
  };

  private move = (e: PointerEvent) => {
    const g = this.gesto;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.puxando) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      // Puxou de novo antes de a anterior pousar: ela pousa ja.
      if (this.voo) { this.alvo = this.alvo > this.v ? this.voo.ate : this.voo.de; this.pousa(this.alvo); }
      g.frente = dx < 0;
      const para = this.v + (g.frente ? 1 : -1);
      if (para < 0 || para > this.ultima) { this.gesto = null; return; }
      g.puxando = true;
      this.engoleClique = true;
      this.o.palco.setPointerCapture(e.pointerId);
      this.alvo = para;
      if (!this.calmo) this.decola(para);
    }
    const dt = e.timeStamp - g.quando;
    if (dt > 0) g.vel = mistura(g.vel, (e.clientX - g.ultimo) / dt, 0.5);
    g.ultimo = e.clientX; g.quando = e.timeStamp;
    if (!this.voo) return;
    // A borda da folha acompanha o dedo, de onde quer que ele tenha comecado.
    const quadro = this.o.palco.getBoundingClientRect();
    const L = this.o.folha, meio = quadro.left + quadro.width / 2;
    const x = g.x - meio;
    const curso = this.o.uma ? L * 0.85 : limita(L + (g.frente ? x : -x), L * 0.9, L * 2);
    const borda = g.frente ? 1 + (2 * Math.min(dx, 0)) / curso : -1 + (2 * Math.max(dx, 0)) / curso;
    this.voo.p = [avancoPara(limita(borda, -1, 1), this.voo.folhas[0].curva)];
    cancelAnimationFrame(this.quadro);
    this.quadro = requestAnimationFrame(() => this.desenha());
  };

  private solta = (e: PointerEvent) => {
    const g = this.gesto;
    if (!g || g.id !== e.pointerId) return;
    this.gesto = null;
    if (!g.puxando) return;
    const para = g.frente ? -1 : 1;
    const parado = e.timeStamp - g.quando > 90;
    const rapido = !parado && g.vel * para > 0.25, volta = !parado && g.vel * para < -0.25;
    const longe = Math.abs(g.ultimo - g.x) > this.o.folha * 0.4;
    const vira = !volta && (rapido || longe);
    const destino = vira ? this.alvo : this.v;
    this.alvo = destino;
    if (!this.voo) { if (this.calmo) this.pousa(destino); return; }
    cancelAnimationFrame(this.quadro);
    this.anima(destino === this.voo.ate);
  };

  private clica = (e: MouseEvent) => {
    if (this.engoleClique) { this.engoleClique = false; e.stopPropagation(); e.preventDefault(); return; }
    const alvo = e.target as HTMLElement;
    if (alvo === this.o.palco || alvo.closest("a, button, [data-pagina]")) return;
    const quadro = this.o.palco.getBoundingClientRect();
    const x = (e.clientX - quadro.left) / quadro.width;
    if (this.alvo === 0) this.proxima();
    else if (this.alvo === this.ultima) this.anterior();
    else if (x > (this.o.uma ? 0.35 : 0.5)) this.proxima();
    else this.anterior();
  };
}

/** A capa dura: uma tabua com face, fundo e as duas bordas que aparecem. */
function prancha(pai: HTMLElement, L: number, A: number, o: number, b: number) {
  const g = cria("rv-prancha", pai);
  const l = L + o, a = A + o * 2;
  const face = (classe: string, w: number, h: number, t: string) => { cria(classe, g, w, h).style.transform = t; };
  face("chapa", l, a, `translate3d(0, ${-o}px, 0)`);
  face("chapa", l, a, `translate3d(0, ${-o}px, ${-b}px)`);
  face("canto", l, b, `translate3d(0, ${A + o}px, 0) rotateX(-90deg)`);
  face("canto", b, a, `translate3d(${l}px, ${-o}px, 0) rotateY(90deg)`);
  return g;
}

/** Um lado do livro parado: a pagina de cima, o miolo em camadas e a capa embaixo. */
class Lado {
  private grupo: HTMLElement;
  private pagina: HTMLElement;
  private capa: HTMLElement;
  private cortePe: HTMLElement;
  private corteLado: HTMLElement;
  private base: HTMLElement;
  private sombra: HTMLElement;
  private numero = -1;
  private dura = false;

  constructor(private cena: HTMLElement, private L: number, private A: number, private o: number, private b: number, private T: number, private esquerdo: boolean) {
    // O volume do lado esquerdo e o do direito espelhado; a pagina, nao.
    this.grupo = cria(`rv-lado${esquerdo ? " esq" : ""}`, cena);
    this.cortePe = cria("rv-corte pe", this.grupo, L, T);
    this.corteLado = cria("rv-corte lado", this.grupo, T, A);
    this.base = prancha(this.grupo, L, A, o, b);
    this.capa = prancha(this.grupo, L, A, o, b);
    this.pagina = cria("rv-parada", cena, L, A);
    this.sombra = cria(`rv-sombra${esquerdo ? " esq" : ""}`, cena, L, A);
  }

  poe(numero: number, copia: () => HTMLElement | null, dura: boolean) {
    if (numero === this.numero) return;
    this.numero = numero;
    this.dura = dura;
    const c = copia();
    const o = dura ? this.o : 0;
    Object.assign(this.pagina.style, {
      left: `${this.esquerdo ? -this.L - o : 0}px`, top: `${-o}px`,
      width: `${this.L + o}px`, height: `${this.A + o * 2}px`,
    });
    this.pagina.classList.toggle("dura", dura);
    this.pagina.replaceChildren(...(c ? [c] : []));
    this.pagina.style.visibility = c ? "visible" : "hidden";
  }

  /** `h` = espessura do miolo; `recuo` = quanto ele desce por baixo da capa fechada. */
  mostra(h: number, recuo: number, fechado: number, tem: boolean) {
    this.grupo.style.visibility = tem ? "visible" : "hidden";
    const { L, A, T } = this;
    const leque = h * 0.55 * (1 - fechado);
    const z = -recuo;
    this.cortePe.style.transform = `translate3d(0, ${A}px, ${z}px) rotateX(-90deg) skewX(${Math.atan2(leque, h || 1)}rad) scaleY(${h / T})`;
    this.corteLado.style.transform = `translate3d(${L}px, 0, ${z}px) rotateY(${Math.atan2(h, leque || 1e-6)}rad) scaleX(${Math.hypot(h, leque) / T})`;
    this.base.style.transform = `translate3d(0, 0, ${z - h - 0.6}px) scaleX(${1 + leque / L})`;
    this.capa.style.visibility = tem && this.dura ? "visible" : "hidden";
    this.capa.style.transform = "translateZ(-.6px)";
    this.pagina.style.transform = this.dura ? "translateZ(.6px)" : recuo ? `translateZ(${z}px)` : "none";
  }

  sombreia(alcance: number, forca: number) {
    const s = this.sombra.style;
    s.visibility = forca > 0.004 && this.numero > 0 ? "visible" : "hidden";
    s.opacity = `${forca}`;
    s.transform = `translateZ(.5px) scaleX(${(this.esquerdo ? -1 : 1) * alcance})`;
  }
}
