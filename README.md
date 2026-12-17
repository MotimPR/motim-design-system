# motim-design-system

Design system da MOTIM: a fonte única de cores, tipografia, espaços, raios e arquivos de marca para todas as interfaces da Motim (o site, em `MotimPR/motim-site`, e qualquer interface do `MotimPR/motim-saas`).

A fonte da verdade do conteúdo é o manual da marca no vault (`Posicionamento e Marca/Manual da marca MOTIM.md`), montado a partir da apresentação de marca da diretoria (documento interno, guardado no Drive, fora deste repositório). O padrão entre repositórios está em `Tecnologia/Design system da MOTIM - padrão entre repositórios.md`, no vault. Os nomes dos tokens são os mesmos nos três lugares.

## O que tem aqui

| Arquivo | O que é |
|---|---|
| `tokens.json` | **A fonte.** Cores, tipografia, espaços e raios, com a nota de uso de cada um |
| `dist/tokens.css` | Variáveis CSS e classes de texto, geradas do `tokens.json` |
| `dist/tokens.js` e `dist/tokens.d.ts` | Os mesmos tokens para JavaScript e TypeScript |
| `marca/` | Logo, símbolo, grafismos do X e textura de fundo |
| `fontes/` | Lato em WOFF2 (300, 400, 700 e 900) e a licença OFL |
| `scripts/build.mjs` | Gera o `dist/` |
| `scripts/check-contrast.mjs` | Confere as regras de contraste da marca |

## Como usar em outro repositório

Instale numa versão fixa (o repositório é público; não precisa de token):

```bash
npm install github:MotimPR/motim-design-system#v1.2.0
```

No CSS:

```css
@import "@motim/design-system/tokens.css";

.botao { background: var(--roxo-motim); color: var(--branco); border-radius: var(--raio-medio); }
```

No JavaScript:

```js
import { tokens } from "@motim/design-system";
tokens.cores["roxo-motim"]; // "#8a0bfc"
```

Fonte (Lato): desde a v1.2.0, os arquivos WOFF2 vêm no pacote, em `fontes/`, e o `tokens.css` já traz as regras `@font-face` e a fonte de reserva "Lato Reserva" (Arial ajustada às medidas da Lato). Não use o Google Fonts. Para a página aparecer mais rápido, pré-carregue os pesos do topo da página (no site, 400 e 700):

```html
<link rel="preload" href="/caminho/para/lato-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
```

## Cores

| Token | Cor | Uso |
|---|---|---|
| `--branco` | `#ffffff` | Fundo principal |
| `--fundo-cinza` | `#e7e7e7` | Fundo alternativo |
| `--tinta` | `#0f0f0f` | Texto e logo em fundo claro; nunca cor dominante |
| `--roxo-motim` | `#8a0bfc` | Cor da marca: destaques, links, botões, primeira série de gráfico |
| `--rosa-canto` | `#ff00fb` | Canto, ponta do degradê, segunda série de gráfico; texto só a partir de 24px |
| `--roxo-foto` | `#2a085e` | Só no degradê sobre fotos |
| `--detalhe-verde` | `#00ffa7` | Detalhe pontual; nunca texto sobre branco |
| `--cinza-texto` | `#999999` | Texto de apoio só a partir de 24px (2,9:1, use com parcimônia) |
| `--cinza-claro` | `#b7b7b7` | Linhas e contornos; nunca texto |
| `--cinza-legenda` | `#6b6b6b` | Legendas e rodapés pequenos |
| `--lilas-faixa` | `#f3e8ff` | Fundo de faixa de destaque em slide, com filete roxo; texto tinta ou roxo-motim |

Degradê da marca: `--degrade-marca`, de `--roxo-motim` a `--rosa-canto`.

## Tipografia

Lato, uma família só. Classes: `.display` e `.titulo` (Lato Black), `.subtitulo` (Lato Light), `.rotulo` (caixa alta), `.corpo`, `.corpo-forte` e `.legenda`. O grupo **Site** (`.site-*`, em px) é a escala do motim.cc. O grupo **Deck** (`.deck-*`, em pt) é a escala dos slides do deck de cases no Google Slides, com mínimo de 9pt. O grupo **Relatório** (`.relatorio-*`, em pt) é a escala do relatório em PDF (A4) do painel de Presença em IA do `motim-saas`, com texto corrido em 12pt e mínimo de 9pt.

## Deck de cases

O `tokens.json` guarda, em `deck`, as medidas do deck de cases da MOTIM no Google Slides (base: a v2 do deck de fintech), em polegadas: o tamanho do slide, a grade (margens, título, faixas, número de página), os layouts do tema e os 12 componentes (capa, frase de impacto, título, editorial, faixa lilás, big numbers, divisória, slide de case, método, mural de logos, escala de posicionamento e contato), cada elemento com posição, tamanho, estilo de texto, cor e limite de texto. Sai no `dist/tokens.js` como `tokens.deck` (não entra no CSS). O processo de montagem está no vault, em `1. Revenue/Cases MOTIM/Playbook MOTIM de deck de cases.md`, e a skill `deck-de-cases-motim` confere o deck contra estes tokens.

## Regras

1. Só se edita o `tokens.json`. Depois: `npm run build`.
2. `npm run check` confere que o `dist/` está em dia e que as regras de contraste passam; roda também no GitHub a cada envio.
3. Toda mudança sobe a versão no `package.json`, ganha tag (`v1.1.0`) e linha no `CHANGELOG.md`.
4. Toda mudança de token atualiza o manual da marca no vault no mesmo dia.
5. Os repositórios que consomem não escrevem cor, fonte ou espaço direto no código: sempre `var(--token)` ou a classe de texto.
