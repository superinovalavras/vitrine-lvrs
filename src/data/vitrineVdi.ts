/**
 * Vitrine VDI (/conexoes/vitrine-vdi), fase 4 (estrutura/fase-4.md).
 *
 * Uma vitrine de produtos: pesquisas, pesquisadores e startups. Cada item e
 * um card com "Tenho interesse", que leva ao Atendimento ja com o item.
 *
 * Os dados chegam depois (o Ramon traz). Depois da fase A (banco), esta lista
 * sai daqui e passa a ser editada no admin, com o mesmo formato.
 *
 * Pesquisador so entra com consentimento dele. A regra de nao expor nomes vale
 * para servidores da Prefeitura, nao para quem aceitou aparecer na vitrine.
 */

export type TipoVdi = "pesquisa" | "pesquisador" | "startup";
export type AreaVdi = "agro" | "food" | "tech";

export type ItemVdi = {
  /** Vira o endereco: /conexoes/vitrine-vdi/<id> */
  id: string;
  tipo: TipoVdi;
  nome: string;
  /** Uma linha: o que e. */
  resumo: string;
  areas: AreaVdi[];
  /** Instituicao, departamento ou cidade, numa linha. */
  origem?: string;
  /** Foto ou logo em public/vitrine-vdi/. */
  imagem?: string;
  /** Texto maior da pagina do item, um paragrafo por linha. */
  texto?: string[];
  links?: { rotulo: string; url: string }[];
};

export const TIPOS: { id: TipoVdi; rotulo: string; plural: string }[] = [
  { id: "pesquisa", rotulo: "Pesquisa", plural: "Pesquisas" },
  { id: "pesquisador", rotulo: "Pesquisador", plural: "Pesquisadores" },
  { id: "startup", rotulo: "Startup", plural: "Startups" },
];

export const AREAS: { id: AreaVdi; rotulo: string }[] = [
  { id: "agro", rotulo: "Agro" },
  { id: "food", rotulo: "Food" },
  { id: "tech", rotulo: "Tech" },
];

/** Vazia ate o Ramon trazer os dados. A pagina mostra o estado vazio. */
export const ITENS_VDI: ItemVdi[] = [];
