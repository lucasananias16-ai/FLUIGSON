'use strict';
/**
 * Vídeo 32 — a miniatura única, no estilo "CADÊ?" (estratégia de 09/12/2026):
 * mostra o desafio que abre o vídeo, o Zaqueu meio escondido nas folhas da
 * figueira, com uma lupa em cima dele. Fundo amarelo, a Tuti grande
 * procurando com a mão na testa, o selo QUIZZITO no alto à esquerda e o canto
 * de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v32/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, Ci, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const z = require('../art/zaqueu');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v32-biblico-zaqueu', 'youtube');
// A Tuti procurando: casco sobre os olhos, olhando para cima
const PROCURA = { headTilt: -7, lean: -1, armR: [640, 318], armRFront: true, armL: [394, 800], gaze: [0.8, -0.8], browL: 14, browR: 14, mouth: 0.8, extras: null };
const sobre = (fn, cx, base, s) => cenario.place(fn, cx - 500 * s, base - 900 * s, s);

function raios(cx, cy, cor, cor2) {
  let r = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const w = Math.PI / 32;
    r += `<path d="M${cx} ${cy} L${cx + Math.cos(a - w) * 2600} ${cy + Math.sin(a - w) * 2600} L${cx + Math.cos(a + w) * 2600} ${cy + Math.sin(a + w) * 2600}Z"/>`;
  }
  return R(0, 0, 1920, 1080, 0, cor, { sw: 0 }) + `<g fill="${cor2}">${r}</g>`;
}
/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;
/** A lupa: o aro, o vidro meio transparente e o cabo. */
const lupa = (cx, cy, r) =>
  `<g transform="rotate(-18 ${cx} ${cy})"><rect x="${cx - 26}" y="${cy + r - 6}" width="52" height="${r * 1.05}" rx="26" fill="#E25A52" stroke="${LINE}" stroke-width="12"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" fill-opacity="0.22" stroke="${LINE}" stroke-width="44"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="22"/>` +
  `<path d="M${cx - r * 0.55} ${cy - r * 0.35} Q${cx - r * 0.3} ${cy - r * 0.68} ${cx + r * 0.1} ${cy - r * 0.7}" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.9"/></g>`;

const unica = () => {
  const AX = 1330; // o tronco da figueira
  let s = withOutline(TRACO, () => raios(AX, 520, '#FFC928', '#FFD95C'));
  s += withOutline(TRACO, () => P('M-20 930 Q560 880 1100 916 Q1520 944 1940 900 L1940 1100 L-20 1100Z', '#F3DFA8'));
  s += withOutline(TRACO, () => z.tronco(AX, 1010, 700, 110) + z.copa(AX, 520, 520, 330));
  // o Zaqueu, meio escondido: só da boca para cima, entre os tufos
  s += withOutline(TRACO, () => sobre(z.zaqueuEspia, AX + 20, 800, 0.56));
  s += withOutline(TRACO, () => z.tufos(AX + 20, 540, 800) + z.tufos(AX - 40, 640, 700));
  s += lupa(AX + 20, 440, 205);
  s += withOutline(TRACO, () => G('translate(-150,236) scale(0.95)', tuti(PROCURA, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('CADÊ?', 700, 250, 250, '#FFFFFF', { stroke: 44, rot: -4 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v32', escolhida: 'unica' });
