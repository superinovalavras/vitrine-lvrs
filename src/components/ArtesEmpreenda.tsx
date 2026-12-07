import type { CSSProperties } from "react";
import { Rocket } from "lucide-react";

/**
 * Artes animadas dos cards da aba Empreenda, uma diferente para cada card
 * (o da Banca e o GloboBanca). So CSS; com movimento reduzido, ficam paradas.
 * Estilos em styles/paginas.css (.arte-foguete, .arte-grafico).
 */

/** Programas: foguete subindo, com estrelas passando por tras e o rastro do motor. */
const ESTRELAS = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37) % 100,
  y: (i * 61) % 100,
  d: 1.4 + ((i * 7) % 10) / 6,
  a: -((i * 13) % 20) / 10,
}));

export function FogueteAnimado() {
  return (
    <div className="arte-foguete" aria-hidden="true">
      {ESTRELAS.map((e, i) => (
        <span
          key={i}
          className="arte-foguete-estrela"
          style={{ left: `${e.x}%`, top: `${e.y}%`, animationDuration: `${e.d}s`, animationDelay: `${e.a}s` } as CSSProperties}
        />
      ))}
      <div className="arte-foguete-nave">
        <span className="arte-foguete-rastro" />
        <Rocket className="sec-porta-foguete" strokeWidth={1.5} />
      </div>
    </div>
  );
}

/** Abra sua empresa: o escudo com barras amarelas crescendo por tras, como o grafico do proprio simbolo. */
const BARRAS = [28, 40, 34, 52, 46, 64, 58, 78, 70, 92];

export function GraficoAbra({ logo }: { logo: string }) {
  return (
    <div className="arte-grafico" aria-hidden="true">
      <div className="arte-grafico-barras">
        {BARRAS.map((h, i) => (
          <span key={i} style={{ "--h": `${h}%`, animationDelay: `${i * 0.12}s` } as CSSProperties} />
        ))}
      </div>
      <img src={logo} alt="" loading="lazy" className="arte-grafico-escudo" />
    </div>
  );
}
