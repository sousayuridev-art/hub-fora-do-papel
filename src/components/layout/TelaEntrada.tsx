import type { ReactNode } from "react";

import { SimboloPapel } from "@/components/layout/Marca";

/**
 * Fundo das telas de entrada (card ENT-1): o símbolo da marca vira cenário (papel de contorno e
 * quadrado âmbar como fonte de luz, conceito A) sobre um horizonte com grade em perspectiva
 * (conceito C). Tudo em CSS (`.entrada-*` em styles.css), sem imagens; o movimento some com
 * "reduzir movimento". O conteúdo (o cartão do formulário) não muda.
 */
export function TelaEntrada({ children, nota }: { children: ReactNode; nota?: string }) {
  return (
    <div className="entrada">
      <div className="entrada-cena" aria-hidden="true">
        <div className="entrada-ceu" />
        <div className="entrada-chao">
          <div className="entrada-grade" />
          <div className="entrada-varredura" />
        </div>
        <div className="entrada-horizonte" />
        <div className="entrada-composicao">
          <div className="entrada-aneis" />
          <div className="entrada-folha entrada-folha-1" />
          <div className="entrada-folha entrada-folha-2" />
          <div className="entrada-papel" />
          <div className="entrada-luz" />
          <div className="entrada-quadrado" />
        </div>
        <div className="entrada-veu" />
      </div>

      <header className="relative flex items-center gap-2.5 px-5 pt-6 md:px-12 md:pt-10">
        <SimboloPapel tamanho={28} />
        <span className="font-marca text-lg font-bold tracking-[-0.02em] text-[#F5F5F2]">
          Fora do Papel
        </span>
      </header>

      <main className="entrada-conteudo">
        <div className="entrada-cartao">{children}</div>
      </main>

      {nota ? (
        <p className="relative px-5 pb-6 text-[13px] text-[#F5F5F2]/65 md:px-12 md:pb-9">{nota}</p>
      ) : null}
    </div>
  );
}
