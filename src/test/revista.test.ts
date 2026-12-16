import { describe, expect, it } from "vitest";
import { avancoPara, sombra, tiras } from "@/components/revista/dobra";
import { PAGINAS } from "@/components/revista/paginas";

describe("revista: a folha que vira", () => {
  it("comeca deitada a direita e termina deitada a esquerda", () => {
    expect(tiras(0, 14).borda).toBeCloseTo(1);
    expect(tiras(1, 14).borda).toBeCloseTo(-1);
    expect(tiras(1, 14).altura).toBeCloseTo(0);
  });

  it("nunca atravessa a pagina de baixo e a borda so anda para a esquerda", () => {
    let antes = 2;
    for (let p = 0; p <= 1; p += 0.02) {
      const { lista, borda } = tiras(p, 14);
      expect(Math.min(...lista.map((t) => t.z))).toBeGreaterThanOrEqual(0);
      expect(borda).toBeLessThanOrEqual(antes + 1e-9);
      antes = borda;
    }
  });

  it("a borda acompanha o dedo", () => {
    for (const alvo of [0.9, 0.4, 0, -0.5, -0.9]) expect(tiras(avancoPara(alvo), 12).borda).toBeCloseTo(alvo, 2);
  });

  it("deitada, a folha tem a mesma luz da pagina parada", () => {
    expect(sombra(0, false)).toBeCloseTo(0);
    expect(sombra(Math.PI, true)).toBeCloseTo(0);
  });

  it("tem numero par de paginas, para a contracapa fechar sozinha", () => {
    expect(PAGINAS.length % 2).toBe(0);
  });

  it("tem as 52 paginas da original e o sumario aponta para dentro dela", () => {
    expect(PAGINAS).toHaveLength(52);
    const alvos = PAGINAS[3].sumario!.map(([, alvo]) => alvo);
    expect(Math.min(...alvos)).toBeGreaterThan(1);
    expect(Math.max(...alvos)).toBeLessThanOrEqual(52);
    expect(alvos).toEqual([...alvos].sort((a, b) => a - b));
  });

  it("nao sobra marca de conferencia no texto", () => {
    expect(JSON.stringify(PAGINAS)).not.toMatch(/CONFIRMAR|¶/);
  });
});
