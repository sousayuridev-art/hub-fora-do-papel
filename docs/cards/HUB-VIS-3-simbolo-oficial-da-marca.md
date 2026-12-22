# Card HUB-VIS-3 · Símbolo oficial da marca no Hub e no portal

> **Origem:** Yuri, 18/12/2026, 12h41. Ao aprovar o padrão Folha das redes, escolheu o símbolo de 28/10 (grade de 30, cantos retos) como o oficial ("28 10"). O Hub mostra dois desenhos antigos.
> **Regras que valem:** skill `marca-fora-do-papel` (28/10) e sistema de design Fora do Papel, seção Logo e grupo Logos (https://claude.ai/artifact/EZuXF3MjLXccWLCamX6fjJ).

**Objetivo:** o menu do gestor, o portal do cliente, a entrada, as páginas públicas (proposta, recibo, segurança) e o ícone do app mostram o mesmo símbolo dos posts, do site e dos documentos.

## Problema

- `Simbolo` (`src/components/layout/Marca.tsx`) é o desenho do protótipo: quadrado âmbar arredondado (`rx=9`) com um "L" e um quadrado escuro. Aparece no topo do Hub (`Marca`), na proposta pública (`TopoProposta`, `EstadoProposta`), no recibo (`recibo.$id.tsx`), em `/seguranca` e em `/sem-acesso`.
- `SimboloPapel` (mesmo arquivo) usa a grade de 64, com o quadrado maior e cantos arredondados (`rx=2`). Aparece no menu do gestor (`MenuOperador`), no menu do portal (`MenuPortal`), no topo do portal no celular (`PortalLayout`) e na entrada (`TelaEntrada`).
- `public/favicon.svg` e os ícones do app (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`) usam a grade de 64.
- O `QuadroMarca` (modelos de post, card MK-6) já desenha o símbolo certo, numa função só dele.

## Não entra

- O desenho dos modelos de post (card MK-7).
- Cores, fontes e layout do menu (cards HUB-VIS-1 e HUB-VIS-2).
- O nome "Fora do Papel" ao lado do símbolo, que continua como está.

## Requisitos (P0)

1. **Um componente só**, `SimboloMarca` em `Marca.tsx`, com o desenho da grade de 30: `viewBox="0 0 30 30"`, papel em `x=2 y=8` de 18 × 18 sem preenchimento e com traço de 2,4, quadrado em `x=16 y=2` de 12 × 12, sem `rx`, `aria-hidden`.
   - Contorno em `currentColor`, para seguir a cor do texto ao lado (inclusive na impressão da proposta, que troca o fundo escuro por branco).
   - Quadrado `#FFB020`. Com `sobreAmarelo`, o quadrado também fica em `currentColor` (nunca âmbar sobre âmbar).
   - Recebe `tamanho` (o mesmo de hoje em cada lugar).
2. **`Simbolo` e `SimboloPapel` passam a usar `SimboloMarca`** em todos os lugares listados no Problema. O quadrado âmbar arredondado do protótipo sai de todas as telas. Onde o texto ao lado não define a cor certa para o contorno, passar a cor pelo `className` (`text-[#F5F5F2]` no fundo escuro, `text-hub-tinta` no claro).
3. **`QuadroMarca`** usa o mesmo `SimboloMarca` no lugar da função própria, sem mudar o desenho dos modelos.
4. **`favicon.svg`:** o desenho novo, contorno `#0E1013` e, com o navegador no modo escuro, `#F5F5F2`; quadrado `#FFB020`.
5. **Ícones do app** (180, 192, 512 e 512 "maskable"): gerados de novo com o símbolo novo, no mesmo fundo de hoje (`#F5F5F2`); no "maskable", o símbolo dentro dos 80% do centro.

## Critérios de aceite

- [ ] Busca no código: nenhum `viewBox="0 0 64 64"`, `rx="9"` ou `rx="2"` em símbolo da marca em `src/` e `public/`.
- [ ] Prints em 390 e 1366 px do menu do gestor, do portal (computador e celular), da entrada, da proposta pública (tela e prévia de impressão), do recibo, de `/seguranca` e de `/sem-acesso`: símbolo novo, com o contorno visível no fundo de cada tela.
- [ ] Os modelos de post gerados antes e depois da troca são iguais (comparação dos PNG de uma mesma versão).
- [ ] `bun run build` e `bun run lint` passam. Sem mudança no banco.

## Para o Yuri depois de publicar

- O ícone do app já instalado no celular pode demorar a trocar, porque o aparelho guarda o antigo. Remover e adicionar de novo à tela inicial mostra o novo.
