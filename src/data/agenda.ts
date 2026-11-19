/**
 * Agenda de eventos da home (manual). Quando o admin existir (fase A), sai
 * daqui e vai para o banco. Datas no formato AAAA-MM-DD.
 */
export type Evento = { data: string; titulo: string; local?: string; link?: string };

export const EVENTOS: Evento[] = [];
