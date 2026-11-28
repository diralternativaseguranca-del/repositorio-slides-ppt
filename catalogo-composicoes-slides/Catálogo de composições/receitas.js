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
