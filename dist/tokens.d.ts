// MOTIM: gerado de tokens.json por scripts/build.mjs. Não edite à mão; altere o tokens.json.
export type Cor = "branco" | "fundo-cinza" | "tinta" | "roxo-motim" | "rosa-canto" | "roxo-foto" | "detalhe-verde" | "cinza-texto" | "cinza-claro" | "cinza-legenda" | "grafite" | "lilas-faixa";
export type EstiloTexto = "display" | "titulo" | "subtitulo" | "rotulo" | "corpo" | "corpo-forte" | "legenda" | "site-hero-grande" | "site-hero" | "site-titulo" | "site-chamada" | "site-destaque" | "site-subtitulo" | "site-corpo" | "site-botao" | "site-menu" | "site-pequeno" | "site-numero" | "site-numero-case" | "deck-capa" | "deck-subtitulo-capa" | "deck-data-capa" | "deck-impacto" | "deck-impacto-apoio" | "deck-numero-destaque" | "deck-numero-mural" | "deck-titulo" | "deck-numero" | "deck-editorial" | "deck-nome-cliente" | "deck-nome-mural" | "deck-destaque" | "deck-faixa" | "deck-legenda-numero" | "deck-legenda-destaque" | "deck-rotulo" | "deck-texto" | "relatorio-capa" | "relatorio-subtitulo-capa" | "relatorio-data-capa" | "relatorio-titulo" | "relatorio-subtitulo" | "relatorio-numero-destaque" | "relatorio-numero" | "relatorio-rotulo" | "relatorio-corpo" | "relatorio-corpo-forte" | "relatorio-tabela" | "relatorio-legenda";
export type Espaco = "espaco-1" | "espaco-2" | "espaco-3" | "espaco-4";
export type Raio = "raio-reto" | "raio-medio" | "raio-simbolo";
export interface ElementoDeck { name: string; x?: number; y?: number; w?: number; h?: number; estilo?: string; cor?: string; limite?: string; usage?: string }
export interface ComponenteDeck { name: string; layout?: string; usage?: string; elements: ElementoDeck[] }
export interface Deck { unit: "in"; usage: string; slide: { width: number; height: number; emuPorPolegada: number; fonteMinima: string }; grid: { name: string; value: number | number[]; usage: string }[]; layouts: { name: string; usage: string }[]; components: ComponenteDeck[] }
export interface EstiloTextoValor { fontFamily: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string }
export declare const tokens: {
  nome: string;
  cores: Record<Cor, string>;
  fontes: Record<string, string>;
  arquivosDeFonte: { familia: string; peso: number; arquivo: string }[];
  texto: Record<EstiloTexto, EstiloTextoValor>;
  espacos: Record<Espaco, string>;
  raios: Record<Raio, string>;
  degradeMarca: string;
  deck: Deck;
};
export default tokens;
