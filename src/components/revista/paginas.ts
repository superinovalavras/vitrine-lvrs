import conteudo from "./conteudo.json";

/**
 * A revista, pagina por pagina, identica a original impressa e em portugues.
 *
 * Cada pagina tem /revista/folha (a pagina pronta, leve, para o movimento) e,
 * parada, /revista/fundo (fotos e formas do PDF original, sem letras) com
 * /revista/texto por cima (o texto em desenho vetorial, sempre nitido). Este arquivo, as imagens e o
 * conteudo.json saem dos scripts em "Vale dos Ipes/pacto/revista/montagem":
 * para corrigir um texto, mude la e gere de novo.
 */
export type Bloco = ["t" | "h" | "p" | "q", string] | ["l" | "s", string[]];
export type Pagina = {
  titulo: string;
  blocos?: Bloco[];
  /** Legendas das fotos. */
  fotos?: string[];
  semTexto?: boolean;
  /** Linhas do sumario: titulo, pagina e altura na folha (em %). */
  sumario?: [string, number, number][];
};

export const PAGINAS = conteudo as unknown as Pagina[];

export const arquivo = (pasta: "folha" | "fundo" | "texto" | "mini", numero: number) =>
  `/revista/${pasta}/${String(numero).padStart(2, "0")}.${pasta === "texto" ? "svg" : "webp"}`;
