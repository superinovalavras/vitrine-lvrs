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
 *
 * A camera tem duas distancias: longe, a revista inteira na mesa; perto, uma
 * pagina so, de frente. `c` vai de 0 (longe) a 1 (perto) e `lado` de 0 (pagina
 * esquerda) a 1 (direita). Os comandos so mudam os alvos; `tique` leva tudo ate
 * la, quadro a quadro, e por isso um comando novo no meio do caminho emenda.
 * Parada perto, a rolagem e a do navegador (ver `repousa`).
 */
type Opcoes = {
  palco: HTMLElement; moldes: HTMLElement[]; folha: number; altura: number;
  uma: boolean; inicial: number; perto: boolean;
  /** Tamanho da area visivel e largura da pagina vista de perto. */
  area: { l: number; a: number }; larguraPerto: number;
  aoVer: (pagina: number, perto: boolean, quer: boolean) => void;
};
type Queda = { partida: number[]; frente: boolean; solto: boolean; dura: number; t: number };
type Voo = { folhas: Folheando[]; de: number; ate: number; p: number[]; queda?: Queda };
type Mola = { x: number; vel: number; alvo: number };
type Zona = { acao: "frente" | "tras" | "perto" | "lado"; lado: number; fy: number } | null;
type Folheando = { el: HTMLElement; curva: number; dura: boolean; mostra: (p: number, z: number) => void };
type Gesto = { id: number; x: number; y: number; puxando: boolean; frente: boolean; ultimo: number; quando: number; vel: number };

const DURACAO = 1050;
const ATRASO = 0.13;
const RIGIDEZ = 12; // da camera: quanto maior, mais depressa ela chega

const cria = (classe: string, pai?: HTMLElement, l?: number, a?: number) => {
  const d = document.createElement("div");
  d.className = classe;
  if (l !== undefined) d.style.width = `${l}px`;
  if (a !== undefined) d.style.height = `${a}px`;
  pai?.append(d);
  return d;
};
const mistura = (a: number, b: number, t: number) => a + (b - a) * t;
const mola = (x: number): Mola => ({ x, vel: 0, alvo: x });
/** Mola sem balanco: acelera e freia sozinha, mesmo se o alvo muda no caminho. */
function puxaMola(m: Mola, dt: number) {
  const d = m.x - m.alvo, e = Math.exp(-RIGIDEZ * dt), k = (m.vel + RIGIDEZ * d) * dt;
  m.x = m.alvo + (d + k) * e;
  m.vel = (m.vel - RIGIDEZ * k) * e;
}
const ritmo = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export class Livro3D {
  private v: number;
  private alvo: number;
  private ultima: number;
  private voo: Voo | null = null;
  private quadro = 0;
  private antes = 0;
  private quer: boolean;        // a pessoa prefere ver uma pagina de perto
  private c: Mola;
  private lado: Mola;
  private y = mola(0);          // deslocamento vertical, quando perto
  private repouso = false;      // parada perto, com a rolagem do navegador
  private folga = 0;            // meia barra de rolagem, para nada pular de lado
  private ampliacao: number;
  private topo: number;         // `y` que mostra o alto da pagina
  private altoPerto: number;
  private mesa: HTMLElement;
  private tampo: HTMLElement;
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
    this.quer = o.perto;
    this.c = mola(0);
    this.lado = mola(o.uma ? 1 : o.inicial % 2);
    this.ampliacao = o.larguraPerto / o.folha;
    this.altoPerto = o.altura * this.ampliacao + 36;
    this.topo = Math.max(0, (this.altoPerto - o.area.a) / 2);
    this.y = mola(this.topo);
    this.mesa = o.palco.closest<HTMLElement>(".rv-mesa") ?? o.palco;
    const { folha: L, altura: A, palco } = o;
    this.borda = Math.max(2, Math.round(L * 0.011));
    this.tabua = Math.max(2, L * 0.009);
    this.grosso = L * 0.092;

    palco.replaceChildren();
    // Inclinado, o texto perde nitidez em tela comum: a pagina parada e desenhada
    // com o dobro do tamanho e reduzida. Tela de celular ja tem pontos de sobra.
    palco.classList.toggle("fina", window.devicePixelRatio < 2);
    this.medePalco();
    palco.style.perspective = `${Math.round(L * 6.5)}px`;
    this.tampo = cria("rv-tampo", palco, L * (o.uma ? 1.18 : 2.46), A * 1.13);
    this.cena = cria("rv-cena", palco);
    this.chao = cria("rv-chao", this.cena, L, A);
    this.lombada = cria("rv-lombada", this.cena, this.grosso + this.tabua * 2, A + this.borda * 2);
    cria("nome", this.lombada).textContent = "Lavras";
    this.lombada.setAttribute("aria-hidden", "true");
    this.esq = new Lado(this.cena, L, A, this.borda, this.tabua, this.grosso, true);
    this.dir = new Lado(this.cena, L, A, this.borda, this.tabua, this.grosso, false);
    this.poe(this.esquerda(this.v), this.direita(this.v));
    this.salta();
    this.avisa(o.inicial);

    const ouve = { signal: this.fim.signal };
    palco.addEventListener("pointerdown", this.aperta, ouve);
    palco.addEventListener("pointermove", this.move, ouve);
    palco.addEventListener("pointerup", this.solta, ouve);
    palco.addEventListener("pointercancel", this.solta, ouve);
    palco.addEventListener("click", this.clica, { ...ouve, capture: true });
  }

  destroi() {
    this.fim.abort();
    cancelAnimationFrame(this.quadro);
    window.clearTimeout(this.espera);
    this.mesa.classList.remove("perto", "corta");
    this.o.palco.replaceChildren();
  }

  /** De perto, da esquerda para a direita e so um passo de lado; o resto vira a folha. */
  proxima() {
    if (this.deLado(0)) this.vai(this.alvo, 1);
    else this.vai(this.alvo + 1, 0);
  }
  anterior() {
    if (this.deLado(1)) this.vai(this.alvo, 0);
    else this.vai(this.alvo - 1, this.quer ? 1 : 0);
  }
  ir(pagina: number) { this.vai(this.folhaDe(pagina), pagina % 2); }

  aproxima(lado = this.lado.alvo, fy = 0) {
    if (this.fechada(this.alvo)) return;
    this.desperta();
    this.quer = true;
    this.lado.alvo = this.o.uma ? 1 : lado;
    // Chega com o trecho tocado no meio da tela, sem passar do fim da pagina.
    this.y.alvo = limita((0.5 - fy) * this.o.altura * this.ampliacao, -this.topo, this.topo);
    if (this.c.x < 0.05) this.y.x = this.y.alvo;
    this.avisa();
    this.segue();
  }
  afasta() {
    this.desperta();
    this.quer = false;
    this.avisa();
    this.segue();
  }

  /* ---------- Paginas ---------- */

  private folhaDe(pagina: number) {
    const p = limita(pagina, 1, this.o.moldes.length);
    return this.o.uma ? p - 1 : Math.floor(p / 2);
  }
  /** Numero impresso da pagina a direita (ou da unica), com `v` folhas viradas. */
  private direita(v: number) { return this.o.uma ? v + 1 : 2 * v + 1; }
  private esquerda(v: number) { return this.o.uma ? 0 : 2 * v; }
  private eCapa(n: number) { return n === 1 || n === this.o.moldes.length; }

  /**
   * Copia da pagina n. `leve` e para a folha no ar: so a imagem unica, porque
   * ela se repete em cada tira. Parada, a pagina ganha por cima a versao nitida
   * (foto grande e texto vetorial), que so aparece depois de pronta.
   */
  private copia(n: number, leve = false) {
    const molde = this.o.moldes[n - 1];
    if (!molde) return null;
    const c = molde.cloneNode(true) as HTMLElement;
    c.classList.add(n % 2 || this.o.uma ? "lado-dir" : "lado-esq");
    const base = c.querySelector<HTMLImageElement>("img[data-src]");
    if (base) { base.decoding = "sync"; base.src = base.dataset.src!; } // "sync" evita piscar no primeiro quadro
    const nitidas = Array.from(c.querySelectorAll<HTMLImageElement>("img[data-nitida]"));
    if (leve) nitidas.forEach((i) => i.remove());
    else {
      nitidas.forEach((i) => { i.src = i.dataset.nitida!; });
      // Se alguma falhar, fica a imagem unica, que ja traz tudo.
      Promise.all(nitidas.map((i) => i.decode())).then(() => c.classList.add("nitida"), () => {});
    }
    return c;
  }

  /* ---------- Animacao ---------- */

  private fechada(v: number) { return v === 0 || v === this.ultima; }
  private deLado(de: number) {
    return this.quer && !this.o.uma && !this.fechada(this.alvo) && this.lado.alvo === de;
  }

  private avisa(pagina = this.v === 0 ? 1 : this.o.uma ? this.v + 1 : 2 * this.v + (this.fechada(this.v) ? 0 : this.lado.alvo)) {
    this.o.aoVer(pagina, this.quer && !this.fechada(this.v), this.quer);
  }

  private vai(v: number, lado: number) {
    if (v < 0 || v > this.ultima) return;
    const mudou = v !== this.alvo || (!this.o.uma && lado !== this.lado.alvo);
    if (!mudou) return;
    this.desperta();
    this.alvo = v;
    if (!this.o.uma) this.lado.alvo = lado;
    this.y.alvo = this.topo;
    if (v === this.v && !this.voo) this.avisa();
    this.segue();
  }

  /** Poe a animacao para andar ou, sem animacao, vai direto ao destino. */
  private segue() {
    if (this.calmo) { if (this.alvo !== this.v) this.pousa(this.alvo); this.salta(); return; }
    if (this.quadro) return;
    this.antes = performance.now();
    this.o.palco.classList.add("movendo");
    this.quadro = requestAnimationFrame(this.passo);
  }

  private passo = (agora: number) => {
    const dt = limita((agora - this.antes) / 1000, 0, 0.05);
    this.antes = agora;
    this.quadro = 0;
    if (this.tique(dt)) this.quadro = requestAnimationFrame(this.passo);
  };

  /** Um quadro. Devolve falso quando tudo chegou ao lugar. */
  private tique(dt: number) {
    this.cai(dt);
    // So vira depois de se afastar o bastante para a folha caber na tela.
    if (!this.voo && this.alvo !== this.v && this.c.x < 0.35) {
      const frente = this.alvo > this.v;
      this.decola(this.alvo);
      this.larga(frente);
    }
    const voo = this.voo, q = voo?.queda;
    // A camera ja volta a se aproximar com a folha terminando de pousar.
    const pousando = q && this.alvo === (q.frente ? voo.ate : voo.de) && voo.p.every((p) => Math.abs((q.frente ? 1 : 0) - p) < 0.3);
    const livre = voo ? pousando : this.alvo === this.v;
    this.c.alvo = this.quer && livre && !this.fechada(this.alvo) ? 1 : 0;
    const molas = [this.c, this.lado, this.y];
    molas.forEach((m) => puxaMola(m, dt));
    const chegou = Math.abs(this.c.x - this.c.alvo) < 0.0015 && Math.abs(this.lado.x - this.lado.alvo) < 0.0015
      && (this.c.alvo === 0 || Math.abs(this.y.x - this.y.alvo) < 0.5);
    if (chegou && !voo && this.alvo === this.v) { this.salta(); return false; }
    this.desenha();
    return !chegou || !!q || (!voo && this.alvo !== this.v);
  }

  /** Para a camera no destino. */
  private salta() {
    this.c.alvo = this.quer && !this.fechada(this.v) ? 1 : 0;
    [this.c, this.lado, this.y].forEach((m) => { m.x = m.alvo; m.vel = 0; });
    this.o.palco.classList.remove("movendo");
    if (this.c.x === 1) this.repousa();
    this.desenha();
    this.prepara();
  }

  private medePalco() {
    this.o.palco.style.width = `${this.o.folha * (this.o.uma ? 1 : 2)}px`;
    this.o.palco.style.height = `${this.o.altura}px`;
  }

  /** Parada perto: o palco fica do tamanho da pagina e quem rola e o navegador. */
  private repousa() {
    this.repouso = true;
    this.mesa.classList.add("perto");
    this.o.palco.style.width = "100%";
    this.o.palco.style.height = `${Math.max(this.altoPerto, this.o.area.a)}px`;
    this.folga = (this.mesa.offsetWidth - this.mesa.clientWidth) / 2;
    this.mesa.scrollTop = this.topo - this.y.x;
  }
  private desperta() {
    if (!this.repouso) return;
    this.y = mola(this.topo - this.mesa.scrollTop);
    this.repouso = false;
    this.folga = 0;
    this.mesa.scrollTop = 0;
    this.mesa.classList.remove("perto");
    this.medePalco();
    this.o.palco.classList.add("movendo");
    this.desenha();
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
    if (this.calmo) return;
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

  /** Larga a folha que esta no ar: ela termina a virada (ou volta) sozinha. */
  private larga(frente: boolean) {
    const voo = this.voo;
    if (!voo) return;
    const falta = Math.max(...voo.p.map((p) => Math.abs((frente ? 1 : 0) - p)));
    const solto = falta < 0.999; // veio da mao: desacelera, sem arrancar de novo
    const dura = DURACAO * (this.quer ? 0.8 : 1) * (solto ? mistura(0.35, 1, falta) : 1);
    voo.queda = { partida: [...voo.p], frente, solto, dura, t: 0 };
    this.segue();
  }

  private cai(dt: number) {
    const voo = this.voo, q = voo?.queda;
    if (!voo || !q) return;
    const n = voo.folhas.length, destino = q.frente ? voo.ate : voo.de;
    // Pediram outra pagina: a folha no ar se apressa e a proxima ja sai.
    q.t += ((dt * 1000) / q.dura) * (this.alvo !== destino && !q.solto ? 2.4 : 1);
    voo.p = q.partida.map((p, i) => {
      const x = limita(q.t - ATRASO * (q.frente ? i : n - 1 - i));
      return mistura(p, q.frente ? 1 : 0, q.solto ? 1 - (1 - x) ** 3 : ritmo(x));
    });
    if (q.t >= 1 + ATRASO * (n - 1)) this.pousa(destino);
  }

  private pousa(v: number) {
    const guardadas = [...this.prontas.values()];
    this.voo?.folhas.forEach((f) => { if (guardadas.includes(f)) f.el.style.visibility = "hidden"; else f.el.remove(); });
    this.voo = null;
    const mudou = v !== this.v;
    this.v = v;
    this.poe(this.esquerda(v), this.direita(v));
    if (mudou) this.avisa();
  }

  private poe(esq: number, dir: number) {
    this.esq.poe(esq, () => this.copia(esq), this.eCapa(esq));
    this.dir.poe(dir, () => this.copia(dir), this.eCapa(dir));
  }

  /** Poe tudo no lugar para a posicao atual: folhas no ar, miolo, sombras e camera. */
  private desenha() {
    const { folha: L, altura: A, uma } = this.o;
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

    // De longe, o livro inclinado na mesa; de perto, a pagina de frente.
    const c = this.c.x, longe = 1 - c, zoom = this.ampliacao ** c;
    const foco = uma ? 0 : c * (0.5 - this.lado.x) * L;
    const y = this.repouso ? 0 : this.y.x * c;
    const lombadaX = (uma ? -L / 2 : (L / 2) * (final - inicio)) + foco;
    const tomba = 21 * longe, gira = 27 * (inicio - final) * longe;
    const camera = `translate3d(${this.folga}px, ${y}px, 0) scale(${zoom}) rotateX(${tomba}deg)`;
    this.cena.style.transform = `${camera} rotateY(${gira}deg) translate3d(${lombadaX}px, ${-A / 2}px, ${fechado * (T / 2) * longe}px)`;
    this.tampo.style.transform = `${camera} translate3d(calc(-50% + ${foco}px), -50%, ${-T - b * 2 - 4}px)`;
    this.mesa.classList.toggle("corta", c > 0.02);
    this.esq.apaga(c * this.lado.x * 0.62);
    this.dir.apaga(uma ? 0 : c * (1 - this.lado.x) * 0.62);

    this.lombada.style.visibility = fechado > 0.02 ? "visible" : "hidden";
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
        const c = pagina ? this.copia(pagina, true) : null;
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
      const c = this.copia(pagina, true);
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
    if (!g) { if (e.pointerType === "mouse") this.mostraCursor(e); return; }
    if (g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.puxando) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      // Puxou de novo antes de a anterior pousar: ela pousa ja.
      if (this.voo) { const q = this.voo.queda; this.alvo = q && !q.frente ? this.voo.de : this.voo.ate; this.pousa(this.alvo); }
      g.frente = dx < 0;
      // De perto, com a outra pagina ao lado, basta deslizar ate ela.
      if (this.deLado(g.frente ? 0 : 1)) {
        this.gesto = null;
        this.engoleClique = true;
        if (g.frente) this.proxima(); else this.anterior();
        return;
      }
      const para = this.v + (g.frente ? 1 : -1);
      if (para < 0 || para > this.ultima) { this.gesto = null; return; }
      g.puxando = true;
      this.engoleClique = true;
      this.o.palco.setPointerCapture(e.pointerId);
      this.desperta();
      this.alvo = para;
      if (!this.calmo) this.decola(para);
    }
    const dt = e.timeStamp - g.quando;
    if (dt > 0) g.vel = mistura(g.vel, (e.clientX - g.ultimo) / dt, 0.5);
    g.ultimo = e.clientX; g.quando = e.timeStamp;
    if (!this.voo) return;
    // A borda da folha acompanha o dedo, de onde quer que ele tenha comecado.
    const quadro = this.o.palco.getBoundingClientRect();
    const L = this.o.folha * this.ampliacao ** this.c.x, meio = quadro.left + quadro.width / 2;
    const x = g.x - meio;
    const curso = this.o.uma ? L * 0.85 : limita(L + (g.frente ? x : -x), L * 0.9, L * 2);
    const borda = g.frente ? 1 + (2 * Math.min(dx, 0)) / curso : -1 + (2 * Math.max(dx, 0)) / curso;
    this.voo.p = [avancoPara(limita(borda, -1, 1), this.voo.folhas[0].curva)];
    this.segue();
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
    if (vira) {
      if (!this.o.uma) this.lado.alvo = this.quer && !g.frente ? 1 : 0;
      this.y.alvo = this.topo;
    }
    if (this.voo) this.larga(destino === this.voo.ate);
    else this.segue();
  };

  /** O que um toque faz naquele ponto: o canto vira, o resto da pagina aproxima. */
  private zona(e: MouseEvent): Zona {
    const alvo = e.target as HTMLElement;
    const pagina = alvo.closest<HTMLElement>(".rv-parada");
    if (!pagina || alvo.closest("a, button, [data-pagina]")) return null;
    if (this.fechada(this.alvo)) return { acao: this.alvo === 0 ? "frente" : "tras", lado: 0, fy: 0 };
    const q = pagina.getBoundingClientRect();
    const fx = (e.clientX - q.left) / q.width, fy = (e.clientY - q.top) / q.height;
    const canto = (fora: number) => fora > 0.93 || (fora > 0.76 && (fy < 0.16 || fy > 0.84));
    const { uma } = this.o, direita = uma || this.dir.contem(pagina), lado = direita ? 1 : 0;
    if (this.quer && !uma && lado !== this.lado.alvo) return { acao: "lado", lado, fy };
    if (canto(direita ? fx : 1 - fx)) return { acao: direita ? "frente" : "tras", lado, fy };
    if (uma && canto(1 - fx)) return { acao: "tras", lado, fy };
    return this.quer ? null : { acao: "perto", lado, fy };
  }

  private mostraCursor(e: PointerEvent) {
    const acao = this.zona(e)?.acao;
    this.o.palco.style.cursor = acao === "perto" ? "zoom-in" : acao ? "pointer" : "";
  }

  private clica = (e: MouseEvent) => {
    if (this.engoleClique) { this.engoleClique = false; e.stopPropagation(); e.preventDefault(); return; }
    const z = this.zona(e);
    if (z?.acao === "frente") this.proxima();
    else if (z?.acao === "tras") this.anterior();
    else if (z?.acao === "lado") this.vai(this.alvo, z.lado);
    else if (z) this.aproxima(z.lado, z.fy);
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
  private veu: HTMLElement;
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
    this.veu = cria("rv-veu", cena, L, A);
    if (esquerdo) this.veu.style.left = `${-L}px`;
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

  contem(pagina: HTMLElement) { return pagina === this.pagina; }

  /** Escurece a pagina que nao esta sendo lida. */
  apaga(forca: number) {
    this.veu.style.visibility = forca > 0.004 && this.numero > 0 ? "visible" : "hidden";
    this.veu.style.opacity = `${forca}`;
  }

  sombreia(alcance: number, forca: number) {
    const s = this.sombra.style;
    s.visibility = forca > 0.004 && this.numero > 0 ? "visible" : "hidden";
    s.opacity = `${forca}`;
    s.transform = `translateZ(.5px) scaleX(${(this.esquerdo ? -1 : 1) * alcance})`;
  }
}
