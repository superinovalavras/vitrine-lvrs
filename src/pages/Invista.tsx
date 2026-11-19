import { useState } from "react";
import MenuSite from "@/components/MenuSite";
import RodapeSimples from "@/components/RodapeSimples";
import Hero from "@/components/invista/Hero";
import Numeros from "@/components/invista/Numeros";
import Cidade from "@/components/invista/Cidade";
import Setor from "@/components/invista/Setor";
import OndeSeInstalar from "@/components/invista/OndeSeInstalar";
import Incentivos from "@/components/invista/Incentivos";
import Passos from "@/components/invista/Passos";
import { Agenda, FaixaObservatorio, FaixaRevista } from "@/components/invista/Faixas";
import Contato from "@/components/invista/Contato";
import { semMovimento } from "@/components/invista/comum";
import { PORTAS_ORDEM, type Porta } from "@/data/invista";

/**
 * Home de lvrs.com.br: a introducao a Lavras para empresas que se identificam
 * com a vocacao economica da cidade (maquete aprovada em 05/10/2026). Cada
 * secao mora num arquivo proprio em src/components/invista/ (fase 0 da
 * repaginacao, 19/11/2026).
 *
 * A pessoa escolhe uma porta (Agro, Food, Tech, Sul de Minas) e a pagina
 * inteira veste a cor e o simbolo daquela vertical, pelo mesmo [data-vertical]
 * do resto do site. Antes da escolha, vale a cor do Agro (o setor que abre).
 *
 * 19/11/2026: a home fala de Lavras em geral. Sairam a identidade do Pacto
 * (amarelo, arcos, logos LVRS+ por vertical) e a do Vale dos Ipes, a porta
 * Sul de Minas (virou /ecossistema/sri) e o tom de "site da Prefeitura".
 *
 * Cada secao tem um efeito proprio, sem repetir (pedido de 24/09/2026):
 * hero = arcos que se desenham e fundo que troca no hover; numeros = contador;
 * cidade = pecas do mosaico que se encaixam; setor = cortina na cor da porta; mapa = rotas que se desenham; onde se
 * instalar = paineis que se abrem; incentivos = cartas que inclinam; passos =
 * linha que enche com a rolagem; faixas = Observatorio e revista.
 */

/** /?setor=agro abre a home com a porta ja escolhida (vem das abas do Pacto). */
function portaDaUrl(): Porta | null {
  const s = new URLSearchParams(window.location.search).get("setor");
  return PORTAS_ORDEM.find((p) => p === s) ?? null;
}

export default function Invista() {
  const [porta, setPorta] = useState<Porta | null>(portaDaUrl);

  const escolher = (p: Porta) => {
    setPorta(p);
    document.getElementById("setor")?.scrollIntoView({ behavior: semMovimento() ? "auto" : "smooth" });
  };

  return (
    <div className="lv" data-vertical={porta ?? "agro"}>
      <a href="#conteudo" className="skip-to-content">Pular para o conteúdo</a>
      <MenuSite />
      <main id="conteudo">
        <Hero porta={porta} escolher={escolher} />
        <Numeros />
        <Cidade />
        <Setor porta={porta} escolher={(p) => setPorta(p)} />
        <OndeSeInstalar />
        <Incentivos />
        <Passos />
        <FaixaObservatorio />
        <FaixaRevista />
        <Agenda />
        <Contato porta={porta} />
      </main>
      <RodapeSimples fontes semValeDosIpes />
    </div>
  );
}
