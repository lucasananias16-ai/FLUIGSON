'use strict';
/**
 * Vídeo 27 — a miniatura única (regra de variação de 30/11/2026): mostra o
 * desafio que abre o vídeo, o embrulho gigante em formato de bola, com um "?"
 * e "O QUE TEM?". Fundo verde, a Tuti de gorro pensando, o selo QUIZZITO no
 * alto à esquerda e o canto de baixo à direita livre.
 *
 * Uso: node src/v27/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, L, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const pr = require('../art/presentes');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v27-natal-presentes', 'youtube');
// A Tuti pensando, com a mão no queixo e olhando para o presente
const PENSA = { headTilt: 7, lean: 1, armR: [640, 560], armL: [330, 800], gaze: [0.8, 0.1], browL: 16, browR: 4, mouth: 0.35, earL: -8, earR: 6, extras: null };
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

const unica = () => {
  let s = withOutline(TRACO, () => raios(1340, 640, '#34A853', '#4CBB69') + P('M-20 940 Q560 900 1100 930 Q1520 950 1940 910 L1940 1100 L-20 1100Z', '#FFFFFF'));
  s += withOutline(TRACO, () => G('rotate(6 1360 700)', sobre(pr.embrulhoBola, 1360, 1010, 0.78)));
  s += withOutline(TRACO, () => letreiro('?', 1740, 520, 260, '#FFFFFF', { stroke: 38, rot: 12 }));
  s += withOutline(TRACO, () => G('translate(-150,240) scale(0.94)', tuti(PENSA, { shadow: false, gorro: true })));
  s += withOutline(TRACO, () => letreiro('O QUE', 800, 210, 180, '#FFFFFF', { stroke: 36, rot: -4 }) + letreiro('TEM?', 880, 410, 240, '#FFD23F', { stroke: 42, rot: -4 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v27', escolhida: 'unica' });
