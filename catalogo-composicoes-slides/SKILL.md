---
name: "catalogo-composicoes-slides"
description: "Catálogo de 21 composições de slide extraídas de um conjunto de apresentações de referência, com medidas, regras de ritmo e receitas pptxgenjs. Use ANTES de montar qualquer apresentação, para planejar o roteiro escolhendo um layout por slide."
---

# Catálogo de composições de slides

Apresentações com "cara de IA" quase nunca falham na tipografia. Elas falham na **composição**: todo conteúdo vira "título + fileira de 3 ou 4 itens iguais", todo slide tem o mesmo peso, não há foto e nenhum slide arrisca. Esta skill resolve isso antes de construir. Você planeja o deck como um diretor de arte, escolhendo para cada slide uma composição real das referências, e só depois monta.

Depois de montar, rode a skill **revisor-design-slides**, que cuida de tipografia, espaçamento e paleta.

## Fluxo obrigatório

### 1. Reescreva o conteúdo como roteiro de mensagens
Antes de pensar em layout, transforme o material em uma lista de slides, **uma ideia por slide**, cada um com uma frase-mensagem (o que a plateia precisa levar daquele slide).
- Corte. As referências têm mediana de 36 palavras por slide, e um quarto dos slides tem menos de 15.
- Quando o conteúdo é uma lista de 4 ou mais itens, pergunte: dá para virar um slide de impacto com o item mais forte, mais um slide com o resto? Ou um slide por item, com foto? Lista só quando a lista **é** a mensagem.
- Separe o que é para ler (vai no slide) do que é para falar (vai nas notas do apresentador).

### 2. Monte o storyboard (tabela) e escolha um layout por slide
Escreva a tabela antes de qualquer código:

| # | Mensagem | Papel | Layout | Foto/elemento |
|---|---|---|---|---|
| 1 | Reinventando a solidariedade | abertura | L02 | foto mãos (A1) |
| 2 | … | | | |

Papéis: **abertura · divisória · impacto · conteúdo · dados · fechamento**. Para cada layout escolhido, **abra a prancha dele** (pasta `Catálogo de composições`, dentro da pasta desta skill, arquivo `Lxx_….jpg`) e olhe os exemplos reais antes de construir.

### 3. Confira as regras de ritmo no storyboard
Só passe para o código se a tabela cumprir todas:

1. **Listas e colunas no máximo em 30% dos slides.** L17, L18 e L19 somados, mais qualquer slide com fileira de itens iguais.
2. **Nunca dois slides seguidos com o mesmo layout.** Nunca três seguidos do mesmo papel de "conteúdo".
3. **Foto grande (≥ 40% da área) em pelo menos 40% dos slides.** Nas referências, 65% dos slides têm imagem.
4. **Pelo menos um slide de impacto (L07–L10) por seção**, e um a cada 4–5 slides.
5. **Variação de escala:** o maior texto do slide varia ao longo do deck (nas referências vai de 33 a 120 pt). Se todos os títulos têm o mesmo tamanho, o deck fica monótono.
6. **Alternância de fundo:** claro → escuro/cor → foto, pelo menos a cada seção. No máximo 4 slides seguidos com o mesmo fundo.
7. **Um elemento marcante (textura, forma, mancha, ícone) em no máximo 3 slides.** Repetido em todos, vira carimbo.
8. **Divisórias** (L04–L06) quando o deck tiver mais de 12 slides ou mais de 2 seções.

### 4. Construa seguindo as medidas do layout
Use as receitas do final deste documento. Medidas em **% do slide** e em **pt para slide de 13,33 × 7,5 pol** (`pres.layout = 'LAYOUT_WIDE'`; para outro tamanho, multiplique pt pela proporção da altura).

### 5. Revise com o teste da referência
Renderize, coloque cada slide **ao lado da prancha do layout escolhido** e pergunte: "este slide caberia na apresentação de referência sem destoar?" Se não caberia, identifique o que falta (escala, foto, respiro, ousadia) e refaça. Depois rode a skill revisor-design-slides.

## Elementos de moldura (usar em quase todos os slides)
- **Microtexto nos cantos:** tema ou título do trabalho no alto à esquerda, disciplina/data/seção no alto à direita, número da página embaixo à direita. 7–9 pt, MAIÚSCULAS, tracking +7 a +10%, mesma cor do texto, a 3–4% das bordas.
- **Fios finos (0,5–0,75 pt)** como estrutura: separando linhas de lista, sob o rótulo de uma coluna, enquadrando. Nunca como barrinha colorida curta embaixo do título.
- **Numeração editorial** 01, 02, 03 (ou a, b, c em itálico) em vez de marcadores.

## O catálogo

Cada layout tem uma prancha `Lxx_….jpg` com 3–4 exemplos reais das referências.

### Abertura

**L01 · Capa tipográfica gigante.** Título ocupando 60–95% da largura, 130–220 pt, tracking −3%, entrelinha 0,8–0,95. Pode sangrar na borda inferior ou lateral (parte das letras cortada). Fundo de cor chapada ou neutro. Só microtexto além do título (autor, disciplina, data nos cantos). *Ex.: 06.1, 19.1, 23.1, 03.1.*

**L02 · Capa com foto sangrada.** Foto em 100% do slide, degradê escuro (0 → 75–85%) na metade onde fica o texto. Título 80–130 pt, quase-branco, em 1–3 linhas, ancorado embaixo à esquerda (x 4–7%, base em y 85–90%) ou centralizado à direita. *Ex.: 01.1, 12.1, 22.1, 10.4.*

**L03 · Capa dividida: foto | título.** Foto em 40–55% da largura (sangrada no topo, embaixo e numa lateral), título 65–90 pt na outra metade, alinhado pela base (y 60–85%), com rótulo pequeno acima ("Capítulo 01", disciplina). *Ex.: 10.3, 18.1, 20.1.*

### Divisórias

**L04 · Número gigante.** "01", "02" em 300–520 pt, tracking −4 a −5%, à direita, podendo ser cortado pela borda. Título da seção 44–72 pt à esquerda, no alto ou embaixo. Fundo escuro ou de cor alternando com o resto. *Ex.: 14.7, 14.6, 15.3.*

**L05 · Palavra gigante vertical ou cortada.** Uma palavra-chave em 130–180 pt, girada 270° na borda esquerda ou quebrada em sílabas (EDUC / ATIO / N), sangrando. Ao lado, título 36–44 pt e 1–3 blocos curtos de texto (12–14 pt) em coluna estreita. *Ex.: 03.6, 08.4, 22.4, 17.3.*

**L06 · Bloco de cor cheia.** Fundo 100% na cor de acento, título da seção 60–90 pt, rótulo "Parte 02" acima, 1–2 frases embaixo. Opcional: uma foto ou forma ocupando a outra metade. *Ex.: 10.2, 21.8, 16.3.*

### Impacto

**L07 · Frase de impacto sozinha.** Uma frase de até 20 palavras, 46–95 pt, ocupando 70–85% da largura. Nada além de microtexto. Centralizada ou alinhada à esquerda no terço inferior. É o slide que a plateia lembra: use para a tese, a pergunta norteadora, a conclusão. *Ex.: 14.31, 21.9, 16.28, 19.5.*

**L08 · Citação com foto.** Foto escura em 55–70% (sangrada), citação 17–28 pt em coluna de 25–30% da largura sobre fundo escuro ao lado, autor em cor de acento. Ou: aspas gigantes (300+ pt, cor clara) atrás de citação de 28–36 pt. *Ex.: 22.8, 22.6, 15.14.*

**L09 · Número herói.** Um número em 120–200 pt (dado central do trabalho), legenda em MAIÚSCULAS 18–29 pt logo abaixo, uma frase de contexto 14–20 pt. Ocupa metade do slide; a outra metade tem foto ou cor. *Ex.: 10.16, 16.21, 11.9.*

**L10 · Foto em tela cheia.** Foto em 100% (ou 96% com margem fina), sem título, ou com legenda de 1 linha em microtexto. Respiro entre slides densos. *Ex.: 13.15, 09.15, 10.10, 18.12.*

### Conteúdo com imagem

**L11 · Meia página: foto + texto.** Foto sangrada em 36–45% da largura (topo a base). No outro lado: título 54–96 pt em 2–3 linhas no alto, fio fino, 1–3 parágrafos curtos de 14–17 pt em coluna de até 45% da largura, ancorados embaixo. *Ex.: 10.11, 22.3, 15.11, 01.5.*

**L12 · Faixa de foto + título sobreposto.** Foto ocupando os 50–72% superiores; título 90–100 pt sobreposto na junção foto/fundo (metade sobre a foto); texto 15–17 pt abaixo, em coluna larga. *Ex.: 22.2, 18.14, 03.7, 06.6.*

**L13 · Foto + bloco de cor sobreposto.** Foto P&B grande e, sobre um canto dela, um retângulo da cor de acento com o título ou um texto curto dentro. A sobreposição (bloco invadindo a foto em 15–30%) é o que dá profundidade. *Ex.: 01.7, 01.8, 01.10, 01.6.*

**L14 · Mosaico assimétrico.** 3–5 fotos de tamanhos diferentes (uma dominante com 2–3× a área das outras), alinhadas a um grid mas com alturas variadas; título e texto curto ocupando a área livre. *Ex.: 01.2, 22.7, 22.9, 23.14.*

**L15 · Grade regular com legenda.** 2–4 fotos do mesmo tamanho lado a lado, cada uma com rótulo 15 pt e 1–2 linhas de legenda 11–13 pt embaixo. Bom para pessoas, casos e exemplos. *Ex.: 09.13, 16.31, 01.14, 13.14.*

### Conteúdo tipográfico (sem foto)

**L16 · Título gigante + coluna de texto.** Título 80–115 pt ocupando 60–95% da largura no alto, entrelinha 0,75–0,9; uma coluna de texto 14–21 pt com 25–38% da largura, deslocada para a direita embaixo. A assimetria é o design. *Ex.: 19.3, 07.2, 12.2, 03.4.*

**L17 · Lista editorial com fios.** Linhas separadas por fios finos de borda a borda; número à esquerda (19–21 pt), item em 19–30 pt, descrição opcional 14–15 pt em segunda coluna. Variação: título 80 pt numa metade, lista na outra. **Conta no limite de 30%.** *Ex.: 09.5, 23.2, 18.8, 20.5.*

**L18 · Fileira de números grandes.** 2–4 números em 70–95 pt (serifa de display ou grotesca), rótulo MAIÚSCULO 15 pt, 1–2 linhas 13 pt. Números na cor de acento ou no texto; nunca dentro de caixas. **Conta no limite de 30%.** *Ex.: 13.16, 14.9, 10.13, 21.6.*

**L19 · Linha do tempo editorial.** Fio horizontal, anos 38 pt (serifa) acima, rótulo 15 pt e texto 13 pt abaixo, 3–6 marcos. Variação: faixa de foto ou cor no topo ou embaixo. **Conta no limite de 30%.** *Ex.: 13.20, 10.17, 16.16, 23.12.*

**L20 · Gráfico com um único destaque.** Gráfico simples (barras) em cinza ou na cor do texto, **só a barra que importa** na cor de acento; título-afirmação 54 pt no alto ("O mercado triplicou em 5 anos", não "Crescimento do mercado"). *Ex.: 19.4, 21.12, 10.20.*

### Fechamento

**L21 · Encerramento gigante.** "Obrigado", a frase final ou a pergunta para a plateia em 150–220 pt, ocupando 70% da largura, podendo sangrar; contatos ou referências em microtexto na base. Ou foto em meia página + palavra gigante. *Ex.: 06.10, 02.10, 23.15, 12.10.*

**Referências bibliográficas** podem usar L17 (lista com fios), em 11–13 pt, com autor em negrito ou versalete.

## Não copiar (prancha X00)
Alguns modelos de referência também têm vícios. Mesmo que um modelo use, **não reproduza**:
- Cartões com borda arredondada, sombra ou efeito neumórfico com ícones (05.5, 23.11)
- "Pílulas" ou botões com contorno arredondado como itens de lista (23.6, 19.9)
- Grade de caixas coloridas iguais (04.2)
- Mancha pontilhada, brilho ou textura repetidos atrás de títulos em vários slides (23.3)
- Mockups de celular ou notebook vazios, enquetes e formulários (14.23, 09.21): são recursos de pitch de produto, não de trabalho acadêmico
- Ícones genéricos em círculos coloridos, emojis, barrinha colorida sob o título

## Fotos
- **Fonte:** fotos fornecidas pela usuária (pasta `Fotos_tema`) ou bancos livres. Escolha fotos com um único assunto claro, espaço vazio e luz dramática, e evite fotos de banco "posadas" (pessoas sorrindo para a câmera em escritório).
- **Tratamento coerente:** todas P&B, ou todas no mesmo tom (duotone na cor do deck). Nunca misture.
- **Recorte, nunca estique.** Use a receita `foto()`, que corta o arquivo na proporção exata da caixa.
- **Texto sobre foto** só com degradê (`degrade()`) ou sobre área lisa da foto (céu, parede).
- Sem foto disponível para um slide que pede foto? Troque o layout por um tipográfico de impacto (L07, L16) em vez de colocar uma foto fraca pequena.

## Receitas pptxgenjs (testadas)
Salve como `receitas.js` e importe: `const R = require('./receitas.js')`. Coordenadas em % do slide 13,33 × 7,5. Requer `pptxgenjs` e `sharp` (pré-instalados no ambiente de código do Claude).

```js
// Receitas testadas para o catálogo (pptxgenjs + sharp)
const pptxgen = require('pptxgenjs');
const sharp = require('sharp');
const W = 13.333, H = 7.5;                       // LAYOUT_WIDE
const pct = (v, base) => v / 100 * base;         // % do slide -> polegadas

// Foto recortada sem distorcer: corta o arquivo na proporção exata da caixa
async function foto(slide, arq, xP, yP, wP, hP, pos = 'attention') {
  const w = pct(wP, W), h = pct(hP, H);
  const px = Math.round(w * 220), py = Math.round(h * 220);
  const buf = await sharp(arq).resize(px, py, { fit: 'cover', position: pos }).jpeg({ quality: 85 }).toBuffer();
  slide.addImage({ data: 'image/jpeg;base64,' + buf.toString('base64'), x: pct(xP, W), y: pct(yP, H), w, h });
}
// Degradê escuro por cima da foto, para texto legível
async function degrade(slide, xP, yP, wP, hP, dir = 'baixo', cor = '000000', max = 0.75) {
  const [x1, y1, x2, y2] = { baixo: [0, 0, 0, 1], cima: [0, 1, 0, 0], esquerda: [1, 0, 0, 0], direita: [0, 0, 1, 0] }[dir];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="#${cor}" stop-opacity="0"/><stop offset="1" stop-color="#${cor}" stop-opacity="${max}"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/></svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  slide.addImage({ data: 'image/png;base64,' + buf.toString('base64'), x: pct(xP, W), y: pct(yP, H), w: pct(wP, W), h: pct(hP, H) });
}
// Texto com medidas do padrão (tracking em % vira charSpacing em pt)
function texto(slide, t, xP, yP, wP, hP, o = {}) {
  const pt = o.pt || 14, trk = o.trk ?? (pt >= 36 ? -2.5 : 0);
  slide.addText(t, { x: pct(xP, W), y: pct(yP, H), w: pct(wP, W), h: pct(hP, H), margin: 0, isTextBox: true,
    fontFace: o.fonte || 'Inter', fontSize: pt, color: o.cor || '141412', bold: !!o.bold, italic: !!o.italic,
    charSpacing: +(trk * pt / 100).toFixed(2), lineSpacingMultiple: o.ln || (pt >= 36 ? 0.95 : 1.3),
    align: o.align || 'left', valign: o.valign || 'top', rotate: o.rot || 0, fit: 'none' });
}
// Fio fino (hairline)
function fio(slide, xP, yP, wP, cor = '141412', esp = 0.75) {
  slide.addShape('line', { x: pct(xP, W), y: pct(yP, H), w: pct(wP, W), h: 0, line: { color: cor, width: esp } });
}
// Microtexto de moldura (cantos)
function moldura(slide, esq, dir, cor = '141412', num = '') {
  texto(slide, esq.toUpperCase(), 3, 4, 40, 3, { pt: 8, trk: 8, cor });
  texto(slide, dir.toUpperCase(), 57, 4, 40, 3, { pt: 8, trk: 8, cor, align: 'right' });
  if (num) texto(slide, num, 92, 92, 5, 3, { pt: 8, trk: 8, cor, align: 'right' });
}
// Palavra gigante na vertical, lendo de baixo para cima, centrada em cxP (% da largura).
// No pptxgenjs a caixa é posicionada ANTES de girar: largura = comprimento do texto, altura = espessura.
function vertical(slide, t, cxP, pt, o = {}) {
  const L = H * (o.comprimento || 1.6), T = pt / 72 * 0.9, cx = pct(cxP, W), cy = H / 2;
  slide.addText(t, { x: cx - L / 2, y: cy - T / 2, w: L, h: T, margin: 0, isTextBox: true, rotate: 270,
    fontFace: o.fonte || 'Inter', fontSize: pt, bold: !!o.bold, color: o.cor || '141412', align: 'center', valign: 'middle', wrap: false,
    charSpacing: +((o.trk ?? -3) * pt / 100).toFixed(2), fit: 'none' });
}
module.exports = { W, H, pct, foto, degrade, texto, fio, moldura, vertical };

if (require.main === module) (async () => {
  const pres = new pptxgen(); pres.layout = 'LAYOUT_WIDE';
  // L02 capa com foto sangrada
  let s = pres.addSlide(); s.background = { color: '141412' };
  await foto(s, 'A1_maos_pb.jpg', 0, 0, 100, 100); await degrade(s, 0, 30, 100, 70, 'baixo', '000000', 0.85);
  texto(s, 'Reinventando a solidariedade', 4, 52, 70, 38, { pt: 88, cor: 'F6F5F3', fonte: 'Instrument Serif', ln: 0.92 });
  moldura(s, 'Teologia e Fenômeno Humano', 'PUC-Campinas · 2026', 'F6F5F3');
  // L04 número gigante cortado
  s = pres.addSlide(); s.background = { color: '1F5C45' };
  texto(s, '02', 40, 8, 70, 100, { pt: 520, cor: '9ED3B4', fonte: 'Instrument Serif', ln: 0.8, trk: -4 });
  texto(s, 'Saúde e Ciências Econômicas', 4, 66, 40, 20, { pt: 44, cor: 'F3F1EB', fonte: 'Instrument Serif', ln: 0.95 });
  moldura(s, 'Saúde e Ética', 'Parte 02', 'F3F1EB', '09');
  // L05 palavra vertical
  s = pres.addSlide(); s.background = { color: 'F3F1EB' };
  vertical(s, 'MERCADO', 9, 150, { cor: '1F5C45', bold: true });
  texto(s, 'Nenhuma vida pode ser sacrificada pelo mercado', 30, 14, 40, 30, { pt: 40, fonte: 'Instrument Serif', ln: 0.95 });
  texto(s, 'Jung Mo Sung critica a lógica que aceita a morte dos mais pobres como “custo necessário” do crescimento econômico.', 30, 62, 28, 20, { pt: 14 });
  // L11 meia página
  s = pres.addSlide(); s.background = { color: 'F3F1EB' };
  await foto(s, 'E1_cidade_pb.jpg', 55, 0, 45, 100);
  texto(s, 'Toda decisão técnica tem efeito social', 5, 14, 44, 40, { pt: 54, fonte: 'Instrument Serif', ln: 0.92 });
  fio(s, 5, 70, 40); texto(s, 'O desenho de uma via define quem acessa a cidade.', 5, 73, 36, 12, { pt: 15 });
  moldura(s, 'Reinventando a solidariedade', '', '141412', '24');
  await pres.writeFile({ fileName: 'receitas.pptx' }); console.log('ok');
})();
```

O bloco `if (require.main === module)` no final é um exemplo de uso com quatro layouts (L02, L04, L05, L11): rode `node receitas.js` para ver.