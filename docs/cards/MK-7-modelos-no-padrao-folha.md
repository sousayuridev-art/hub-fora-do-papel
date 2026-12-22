# Card MK-7 · Modelos da marca no padrão Folha

> **Origem:** Yuri, 18/12/2026, 12h41. Aprovou o padrão Folha para todos os posts novos ("Aprovado", "Tire", "28 10"). Os modelos que o Hub gera (MK-6) seguem a regra anterior: capa escura com brilho e grade fina, "Arraste para o lado", slides do meio centralizados e chamada final alternando âmbar e escuro.
> **Regras que valem:** skill `marca-fora-do-papel` (seção Posts) e sistema de design Fora do Papel, seção Redes sociais e componente PostFolha (https://claude.ai/artifact/EZuXF3MjLXccWLCamX6fjJ). Quadros de referência no canvas do padrão Folha (https://claude.ai/artifact/JtigzHXAgMew5Wstin5st8): Capa-Papel, Capa-Decisao, Decisao-01 a Decisao-07, Capa-Reels e Story.
> **Depende de:** MK-6 no ar. Pode andar junto com o HUB-VIS-3 (o símbolo do `QuadroMarca` já é o certo).

**Objetivo:** o carrossel e a capa vertical gerados pelo Hub saem iguais aos quadros do canvas, para que nenhum post novo volte ao desenho antigo.

## Problema

O MK-6 foi feito com a regra de 28/10. Desde 18/12, todo post novo segue o padrão Folha. Se o Hub continuar gerando o desenho antigo, o perfil volta a misturar estilos, que é justamente o que a revisão de 18/12 corrigiu.

## Não entra

- Capas Foto, Tela e Número com imagem ou número real: continuam feitas por pessoa, como no MK-6.
- Série Caderno do Yuri (a única com pauta): continua feita à mão.
- PDF do documento do LinkedIn (segue no P1 do MK-6).
- Imagem gerada por IA.

## Requisitos (P0)

### Folha, em todos os quadros

- Fundo `#F5F5F2` com granulação leve; moldura de 2px a 48px da borda (`#0E1013` a 20%; no fundo âmbar, a 34%).
- Margens de 96px nos lados e 88px em cima e embaixo; 6 colunas de 128px com 24px entre elas.
- Cantos retos em tudo, etiqueta TUDO e botão incluídos (hoje a etiqueta tem `borderRadius: 0.12em`).
- Sai o fundo escuro dos modelos (o escuro fica só para a capa Tela, feita por pessoa).

### Capa (1080 × 1350)

- No lugar de escura, clara e âmbar, duas opções: **Papel** (padrão) e **Amarelo** (só para a série Decisão da semana).
- Assinatura (símbolo de 44 e "fora do papel" de 34) no alto à esquerda; nome da série ou do pilar em Geist Mono 500 de 24, caixa alta, no alto à direita; título em Bricolage 800 de 104px (124px quando couber em até quatro linhas curtas); apoio em Geist 40px; "foradopapel.com.br" em Geist Mono, minúsculas, embaixo à esquerda; contador "01 / N →" embaixo à direita.
- Sai "Arraste para o lado →" (o campo `arraste` deixa de existir).
- Amarelo: fundo `#FFB020`, símbolo com o quadrado em `#0E1013` e a composição grande da grade de 30 com k = 16 (papel de 288 com traço de 10 em (0, 96), quadrado de 192 em (224, 0)), posicionada em x 696 e y -32. Entre ela e qualquer texto, no mínimo 192px.

### Slide do meio

- Sempre em papel.
- Nome da seção no alto à esquerda (Geist Mono 24, caixa alta); título em Bricolage 800 de 76px começando a 176px do topo; texto em Geist 36px (nunca abaixo de 34); lista índice presa embaixo, aberta por régua de 3px em `#0E1013`, itens em Bricolage 700 de 48 a 56px com o número em Geist Mono e fio de 2px entre eles; nota em Geist 500 de 26px embaixo à esquerda; contador "02 / N" embaixo à direita.
- Sai o texto centralizado. O espaço livre fica entre o título e a lista, nunca embaixo.

### Chamada final, sempre a mesma

- Papel, assinatura e a composição grande com o quadrado âmbar no canto de cima, à direita.
- Presos embaixo: a pergunta da peça em Bricolage 800 de 104px, apoio em Geist 40px, botão em `#0E1013` com "Marcar uma conversa →" (Geist 600 de 40px, cantos retos) e "Link na bio · @somosforadopapel" em Geist Mono, com o @ em minúsculas.
- Sai a escolha entre âmbar e escuro (o tipo `TemaFinal` deixa de existir).

### Capa vertical (1080 × 1920)

- A mesma folha; o título fica dentro da faixa central 3:4, de 240 a 1680 de altura, para a capa funcionar também na grade do perfil.

### Âmbar e TUDO

- Uma coisa âmbar por quadro: o marca-texto (uma a três palavras do título), a etiqueta TUDO, o botão ou o quadrado do símbolo. `avisosDoModelo` bloqueia quando passar de uma.

### Banco (`supabase/migrations/[data]_mk7_modelos_folha.sql`)

- `mkt_versions.modelo`: `capa` passa a aceitar `"papel" | "ambar"` e `final` sai. Versões antigas com `"escuro"`, `"claro"` ou `final` continuam abrindo para leitura; ao gerar de novo, usam o padrão novo.
- `mkt_proxima_capa(p_canal)`: sai a ordem escuro → claro → âmbar. Sugere Amarelo para Decisão da semana e Papel para o resto, e devolve um aviso quando a capa anterior do canal for do mesmo tipo ("duas capas iguais lado a lado").
- Teste pgTAP `supabase/tests/mk6_modelos.test.sql` atualizado.

## Critérios de aceite

- [ ] Carrossel de 7 slides gerado a partir de uma versão: os quadros batem com Decisao-01 a Decisao-07 do canvas em posições, tamanhos e cores (até 4px de diferença).
- [ ] Nenhum quadro gerado tem brilho, grade, degradê, "Arraste para o lado" ou fundo escuro.
- [ ] Capa vertical com o título entre 240 e 1680 de altura.
- [ ] Teste de `quadrosDaVersao`: uma coisa âmbar por quadro; título do miolo em 176px; nada fora das margens.
- [ ] `bun run build`, `bun run lint` e `supabase test db` passam.

## Para o Yuri depois de publicar

- Gerar de novo uma versão já aprovada e comparar com o canvas antes de postar.
- Versões geradas antes deste card continuam com o desenho antigo: gerar de novo antes de publicar qualquer uma delas.
