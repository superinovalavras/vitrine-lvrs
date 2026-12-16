/**
 * A curva da folha que vira, vista de cima para baixo: cada ponto `s`
 * (0 = lombada, 1 = borda de fora) tem um angulo entre 0 (deitado a direita) e
 * PI (deitado a esquerda). A borda sai na frente e a lombada vem atras; `curva`
 * diz o quanto (0 = capa dura, que gira reta).
 *
 * Como o angulo nunca passa de PI, a folha nunca atravessa a pagina de baixo.
 */
export const limita = (x: number, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const suave = (x: number) => x * x * (3 - 2 * x);

export const CURVA = 0.75;

export function angulo(p: number, s: number, curva = CURVA) {
  const x = limita(p * (1 + curva) - curva * (1 - s));
  return Math.PI * (curva ? suave(x) : x);
}

/** Onde cada tira comeca e para onde aponta, em fracoes da largura da folha. */
export function tiras(p: number, n: number, curva = CURVA) {
  let x = 0, z = 0;
  const lista = Array.from({ length: n }, (_, j) => {
    const a = angulo(p, (j + 0.5) / n, curva);
    const t = { x, z, a };
    x += Math.cos(a) / n;
    z += Math.sin(a) / n;
    return t;
  });
  return { lista, borda: x, altura: z };
}

/** O avanco `p` que poe a borda da folha em `alvo` (1 = direita, -1 = esquerda). */
export function avancoPara(alvo: number, curva = CURVA) {
  let a = 0, b = 1;
  for (let i = 0; i < 16; i++) {
    const m = (a + b) / 2;
    if (tiras(m, 12, curva).borda > alvo) a = m; else b = m;
  }
  return (a + b) / 2;
}

/** Quanto escurece um lado do papel naquele angulo (luz do alto, um pouco a esquerda). */
export function sombra(a: number, verso: boolean) {
  const lado = verso ? -1 : 1;
  const luz = lado * (0.3 * Math.sin(a) + 0.95 * Math.cos(a));
  return limita((0.95 - luz) * 0.42, 0, 0.5);
}
