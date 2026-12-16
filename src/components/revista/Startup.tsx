import { Imagem } from "./pecas";

/** Ficha de uma startup ou empresa, com a marca dela. */
export function Startup({ logo, nome, quem, faz, importa, estagio }: {
  logo: string; nome: string; quem: string; faz: string; importa: string; estagio: string;
}) {
  return (
    <section>
      <div className="marca"><Imagem src={`/revista/logo-${logo}.webp`} alt="" /></div>
      <div className="dados">
        <h4>{nome}</h4>
        <p className="quem">{quem}</p>
        <p><b>O que faz:</b> {faz}</p>
        <p><b>Por que importa:</b> {importa}</p>
        <p><b>Estágio:</b> {estagio}</p>
      </div>
    </section>
  );
}
