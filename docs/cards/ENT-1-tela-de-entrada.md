# ENT-1 · Novo fundo das telas de entrada

Pedido do Yuri (03/12/2026): a entrada do Hub deve ser a primeira demonstração da qualidade do produto. Foram apresentados 3 conceitos no canvas "Hub · Tela de entrada · 3 conceitos"; aprovada a mistura do **A (papel em camadas)** com o **C (horizonte de luz)**.

## O que muda
- Vale para `/gestor`, `/entrar`, `/entrar/senha` e `/entrar/codigo`, pelo componente `TelaEntrada` (`src/components/layout/TelaEntrada.tsx`) e pelas classes `.entrada-*` em `src/styles.css`.
- Cenário: céu escuro com brilho azul-marinho, horizonte com linha âmbar e grade em perspectiva (C); o símbolo da marca como cenário, com o papel de contorno pousado no horizonte, folhas translúcidas atrás e o quadrado âmbar aceso, cercado por anéis finos (A).
- Marca no topo à esquerda (símbolo + "Fora do Papel"); o símbolo saiu de dentro do cartão.
- Cartão do formulário com borda de vidro; no computador ele fica à esquerda, no celular embaixo, com o cenário em cima.
- Gestor: nota no rodapé "Entrada protegida com o código do seu app autenticador."
- Movimento discreto (brilho que respira, folha que flutua, luz que passa pela grade), desligado com "reduzir movimento".
- Só CSS: nenhuma imagem, fonte ou biblioteca nova.

## Não muda
Campos, textos, botões, validações e o funcionamento da entrada.

## Critérios de aceite
- [x] Formulário igual ao anterior nas 4 telas.
- [x] Composição inteira visível em 1440×900, 1280×720 e 390×844.
- [x] Sem imagens novas; animações só de `transform` e `opacity`.
- [x] `bun run build`, `bun run lint` e testes passam.

Exceção registrada ao manual ("nada de degradê, sombra"): brilhos e sombras aqui fazem a profundidade pedida; vale só para o fundo das telas de entrada.
