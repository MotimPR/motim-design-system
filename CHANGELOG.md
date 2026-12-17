# Changelog

## v1.5.2 (17/12/2026)

Os números de exemplo dos grupos Site e Deck vinham de cases reais. Passam a ser valores inventados, no mesmo formato e dentro dos mesmos limites de caracteres. Os tokens não mudam.

## v1.5.1 (17/12/2026)

O repositório é público: saem os nomes de cliente e o nome do CEO dos exemplos e das notas de uso. Os tokens não mudam.

- Exemplos com nome de cliente trocados por "Marca Exemplo": `site-pequeno`, `deck-titulo`, `deck-nome-cliente` e `deck-nome-mural`.
- A nota de uso de `deck-legenda-numero` e a entrada da v1.4.0 deixam de citar o cliente e o CEO pelo nome.
- O histórico do git continua com o texto antigo.

## v1.5.0 (17/12/2026)

Grupo de texto do relatório em PDF do painel de Presença em IA, que o cliente recebe junto do relatório mensal de PR (MOT-429). Decisão do Felipe em 17/12/2026: o relatório usa o design system, com escala própria para A4.

- Grupo de texto **Relatório**, em pt, com 12 estilos: `relatorio-capa`, `relatorio-subtitulo-capa`, `relatorio-data-capa`, `relatorio-titulo`, `relatorio-subtitulo`, `relatorio-numero-destaque`, `relatorio-numero`, `relatorio-rotulo`, `relatorio-corpo`, `relatorio-corpo-forte`, `relatorio-tabela` e `relatorio-legenda`.
- O texto corrido fica em 12pt, o tamanho que o checklist do relatório mensal de PR pede. Tabela e gráfico usam 10pt, e nota de método, eixo e rodapé usam 9pt, o mesmo mínimo do deck.
- Nenhuma cor nova e nenhuma regra nova de contraste: o relatório usa tinta, roxo-motim e cinza-legenda sobre branco, que já passam na checagem.
- As medidas da página (A4 e margens) ficam na folha de impressão do app por enquanto, porque o `@page` não lê variável CSS.

## v1.4.0 (13/12/2026)

Padrão novo do slide de case do deck de cases, a partir de um slide de case ajustado pelo CEO da MOTIM na v2 do deck de fintech (comentários de 11/12 e 13/12/2026).

- Estilo novo **deck-legenda-numero** (11pt, 400, entrelinha 14pt), cor tinta: legenda ao lado do número nos três cards do slide de case. Antes a legenda usava `deck-texto` (9pt) em cinza-legenda.
- Componente **legenda-numero** do slide de case: caixa mais larga, de x 7,48 w 1,95 para x 6,96 w 2,47; limite de 30 caracteres por linha e 4 linhas.
- Componente **estrategia** ganha, no `usage`, a regra do parágrafo: recuo pendurado de 4,5pt e 10pt de espaço depois de cada item.
- Já aplicado na v2 do deck de fintech e nas 8 cópias por setor. Processo no vault: `1. Revenue/Cases MOTIM/Playbook MOTIM de deck de cases.md`, v1.7.

## v1.3.0 (04/12/2026)

Deck de cases no design system.

- Cor **lilas-faixa** (`#f3e8ff`): fundo das faixas de destaque do deck de cases (O QUE MUDOU e VEÍCULOS), com filete roxo-motim à esquerda. Já estava na v2 do deck de fintech, aprovada pelo Felipe, e vira token por decisão dele em 04/12/2026, para o deck ficar todo dentro do design system.
- Duas regras novas na checagem de contraste: tinta sobre lilas-faixa (16,2:1) e roxo-motim sobre lilas-faixa (5,0:1).
- Grupo de texto **Deck**, em pt, com 17 estilos para os slides do deck de cases (`deck-capa`, `deck-subtitulo-capa`, `deck-data-capa`, `deck-impacto`, `deck-impacto-apoio`, `deck-numero-destaque`, `deck-numero-mural`, `deck-titulo`, `deck-numero`, `deck-editorial`, `deck-nome-cliente`, `deck-nome-mural`, `deck-destaque`, `deck-faixa`, `deck-legenda-destaque`, `deck-rotulo` e `deck-texto`). Mínimo de 9pt.
- Seção nova **deck** no `tokens.json`: tamanho do slide, grade, layouts e os 12 componentes do deck de cases com posição, tamanho, estilo, cor e limite de texto, em polegadas, medidos na v2 do deck de fintech. Sai em `dist/tokens.js` como `tokens.deck`, com os tipos em `dist/tokens.d.ts`. Decisão do Felipe em 04/12/2026.

## v1.2.0 (25/11/2026)

- **Fonte Lato no próprio pacote**, em `fontes/` (WOFF2, subconjunto latino, pesos 300, 400, 700 e 900, licença OFL em `fontes/OFL.txt`). O `dist/tokens.css` passa a trazer as regras `@font-face`, e quem consome não precisa mais do Google Fonts. Motivo: velocidade do site novo, em que a folha do Google Fonts atrasava a primeira exibição em cerca de 0,85 s no celular (Lighthouse de 25/11/2026). Decisão do Felipe em 25/11/2026 (prioridade máxima para SEO e GEO no site).
- **Fonte de reserva "Lato Reserva"**: Arial ajustada às medidas da Lato (`size-adjust` de 95,87%, `ascent-override` de 102,95%, `descent-override` de 22,22%), usada enquanto a Lato carrega, para o texto não pular de lugar. Entra na família `--fonte-lato` logo depois de Lato.
- `tokens.json` ganha a lista `type.fonts` (arquivos) e `type.fallback` (reserva); `dist/tokens.js` ganha `arquivosDeFonte`.
- Os pesos 600 e 800 usados no grupo Site continuam sem arquivo próprio (a Lato não tem esses pesos): o navegador usa 700 e 900, como antes.

## v1.1.1 (18/11/2026)

- `site-corpo` fica em 20px também no celular, como no motim.cc (decisão do Felipe). Antes a nota de uso dizia 18px no celular.

## v1.1.0 (18/11/2026)

- Grupo de texto **Site**, com a escala medida no motim.cc: 12 estilos (`site-hero-grande`, `site-hero`, `site-titulo`, `site-chamada`, `site-destaque`, `site-subtitulo`, `site-corpo`, `site-botao`, `site-menu`, `site-pequeno`, `site-numero`, `site-numero-case`). O site novo usa esses estilos para ficar igual ao atual; os estilos da apresentação (display, titulo, corpo e os outros) continuam para slides, estudos e o produto.
- Cor **grafite** (`#2a2a2a`), do motim.cc: fundo da faixa de contato no fim das páginas.
- Duas regras novas na checagem de contraste: branco sobre grafite e grafite sobre branco.

## v1.0.0 (14/11/2026)

- Primeira versão no repositório próprio. Os tokens e a marca vieram de `motim-saas/design/`, montados a partir da apresentação de marca da diretoria (interna, fora do repositório) e do manual da marca no vault.
- 10 cores, 7 estilos de texto em Lato, 4 espaços e 3 raios, com a nota de uso de cada um.
- Gera `dist/tokens.css` (idêntico ao que estava no motim-saas), `dist/tokens.js` e `dist/tokens.d.ts`.
- Checagem de contraste com as regras da marca e checagem automática no GitHub.
