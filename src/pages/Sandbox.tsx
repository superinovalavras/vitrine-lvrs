import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import Pagina from "@/components/Pagina";
import { CHAMAMENTO_URL, PASSOS } from "@/data/sandbox";
import { EMAIL_CONTATO } from "@/data/invista";

/**
 * /conexoes/sandbox — fase 4 (estrutura/fase-4.md), na identidade do Sandbox
 * Lavras (marcas/sandbox): fundo claro, petroleo, azul claro e ambar. Os
 * colchetes do logo [ SBX ] sao o elemento grafico: o teste acontece dentro
 * de limites claros.
 *
 * Blocos: abertura · manual em abas (como o site do Launch) · dois botoes:
 * ver o proximo chamamento e sugerir um tema (cada sandbox tem um tema).
 *
 * A sugestao de tema vai por e-mail para a Superintendencia. Por enquanto
 * abre o e-mail da pessoa ja preenchido (como o Atendimento); a fase 7 troca
 * pelo envio do proprio site.
 */
export default function Sandbox() {
  return (
    <Pagina titulo="Sandbox Lavras" vertical="sandbox">
      <header className="sbx-topo">
        <span className="sbx-col sbx-col--e" aria-hidden="true" />
        <span className="sbx-col sbx-col--d" aria-hidden="true" />
        <div className="lv-wrap sbx-topo-grid">
          <div>
            <Link className="lv-tag" to="/conexoes">Conexões</Link>
            <h1>Traga sua solução. Teste em Lavras, com segurança.</h1>
            <p className="sbx-lead">
              Um ambiente controlado para testar tecnologias e produtos alimentícios inovadores, com segurança
              jurídica e científica, no mundo real.
            </p>
            <Botoes />
          </div>
          <img className="sbx-logo" src="/marca/sandbox.webp" alt="Sandbox Lavras" />
        </div>
      </header>

      <Manual />

      <section id="participe" className="sbx-chamada">
        <div className="lv-wrap sbx-chamada-grid">
          <div className="sbx-cartao">
            <span className="sbx-selo">{CHAMAMENTO_URL ? "Inscrições abertas" : "Em breve"}</span>
            <h2>Próximo chamamento</h2>
            <p>
              {CHAMAMENTO_URL
                ? "O edital está publicado. Veja o tema, quem pode participar e como se inscrever."
                : "O edital do próximo chamamento ainda não tem data. Quando sair, ele aparece aqui."}
            </p>
            <BotaoChamamento />
          </div>
          <SugerirTema />
        </div>
      </section>
    </Pagina>
  );
}

function BotaoChamamento() {
  return CHAMAMENTO_URL ? (
    <a className="sbx-btn" href={CHAMAMENTO_URL} target="_blank" rel="noopener noreferrer">
      Ver o próximo chamamento <span aria-hidden="true">↗</span>
    </a>
  ) : (
    <span className="sbx-btn sbx-btn--off" aria-disabled="true">Ver o próximo chamamento · em breve</span>
  );
}

function Botoes() {
  return (
    <div className="sbx-botoes">
      <BotaoChamamento />
      <a className="sbx-btn sbx-btn--linha" href="#sugerir-tema">Sugerir um tema</a>
    </div>
  );
}

/** O manual em abas, como o site do Launch. Setas do teclado trocam de aba. */
function Manual() {
  const [ativo, setAtivo] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);

  const teclas = (e: KeyboardEvent) => {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const novo = (ativo + passo + PASSOS.length) % PASSOS.length;
    setAtivo(novo);
    abas.current[novo]?.focus();
  };

  return (
    <section className="sbx-manual" aria-label="Como funciona o Sandbox">
      <div className="lv-wrap">
        <div className="sbx-abas" role="tablist" aria-label="Manual do Sandbox" onKeyDown={teclas}>
          {PASSOS.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => (abas.current[i] = el)}
              role="tab"
              id={`sbx-aba-${p.id}`}
              aria-selected={i === ativo}
              aria-controls={`sbx-painel-${p.id}`}
              tabIndex={i === ativo ? 0 : -1}
              onClick={() => setAtivo(i)}
            >
              <span className="sbx-num">[{String(i + 1).padStart(2, "0")}]</span>
              {p.rotulo}
            </button>
          ))}
        </div>
        {PASSOS.map((p, i) => (
          <div
            key={p.id}
            role="tabpanel"
            id={`sbx-painel-${p.id}`}
            aria-labelledby={`sbx-aba-${p.id}`}
            hidden={i !== ativo}
            className="sbx-painel"
          >
            <div>
              <h2>{p.titulo}</h2>
              {p.texto.map((t) => <p key={t}>{t}</p>)}
              {i < PASSOS.length - 1 ? (
                <button className="sbx-proximo" onClick={() => { setAtivo(i + 1); abas.current[i + 1]?.focus(); }}>
                  {PASSOS[i + 1].rotulo} <span aria-hidden="true">→</span>
                </button>
              ) : (
                <Botoes />
              )}
            </div>
            {p.itens && (
              <ol className={p.id === "como-funciona" ? "sbx-etapas" : "sbx-itens"}>
                {p.itens.map((it) => <li key={it}>{it}</li>)}
              </ol>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Sugestao de tema. Coleta dados pessoais: aviso de LGPD e consentimento
 * obrigatorio (guia em documentos/). Vai para o e-mail da Superintendencia.
 */
function SugerirTema() {
  const [enviado, setEnviado] = useState(false);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const linhas = [
      `Nome: ${f.get("nome")}`,
      `Organização: ${f.get("organizacao") || "-"}`,
      `E-mail: ${f.get("email")}`,
      "",
      `Tema sugerido: ${f.get("tema")}`,
      "",
      "O desafio:",
      String(f.get("desafio") || ""),
      "",
      "Consentimento LGPD: sim",
    ];
    const assunto = `Sandbox Lavras — sugestão de tema: ${f.get("tema")}`;
    window.location.href = `mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(linhas.join("\n"))}`;
    setEnviado(true);
  };

  return (
    <form id="sugerir-tema" className="sbx-cartao sbx-form" onSubmit={enviar}>
      <span className="sbx-selo sbx-selo--ambar">Cada sandbox tem um tema</span>
      <h2>Sugira um tema</h2>
      <p>Conte qual desafio merece um sandbox. A sugestão chega à equipe e pode virar o próximo chamamento.</p>
      <div className="sbx-campos">
        <label>Nome<input name="nome" required autoComplete="name" /></label>
        <label>Organização <small>(opcional)</small><input name="organizacao" autoComplete="organization" /></label>
        <label className="sbx-largo">E-mail<input name="email" type="email" required autoComplete="email" /></label>
        <label className="sbx-largo">Tema<input name="tema" required /></label>
        <label className="sbx-largo">O desafio<textarea name="desafio" rows={3} required placeholder="Que problema o teste resolveria?" /></label>
      </div>
      <label className="sbx-lgpd">
        <input type="checkbox" name="lgpd" required />
        <span>
          Autorizo o uso dos meus dados apenas para analisar esta sugestão e entrar em contato sobre ela, conforme a
          Lei Geral de Proteção de Dados (Lei 13.709/2018). Os dados não são compartilhados com terceiros.
        </span>
      </label>
      <button className="sbx-btn" type="submit">Enviar sugestão</button>
      {enviado && (
        <p className="sbx-ok" role="status">
          Seu programa de e-mail abriu com a sugestão pronta. É só enviar. Se não abriu, escreva para {EMAIL_CONTATO}.
        </p>
      )}
    </form>
  );
}
