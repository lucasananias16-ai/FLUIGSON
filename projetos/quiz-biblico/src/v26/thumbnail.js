'use strict';
/**
 * Vídeo 26 — a miniatura única (regra de variação de 30/11/2026): mostra o
 * desafio que abre o vídeo, o cestinho fechado balançando no rio, com um "?"
 * e "QUEM ESTÁ AÍ?". Fundo laranja, a Tuti de espanto, o selo QUIZZITO no alto
 * à esquerda e o canto de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v26/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, L, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const rio = require('../art/rio');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v26-biblico-moises', 'youtube');
// A Tuti de espanto, com as duas mãos no rosto
const ESPANTO = { headTilt: -5, armL: [236, 520], armR: [764, 520], gaze: [0.75, -0.1], browL: 18, browR: 18, mouth: 1, earL: -16, earR: -16, extras: null };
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
  let s = withOutline(TRACO, () => raios(1300, 620, '#FF8A3D', '#FFA05E'));
  // o rio, com as ondinhas
  s += withOutline(TRACO, () => P('M-20 800 Q560 760 1100 790 Q1520 810 1940 770 L1940 1100 L-20 1100Z', '#6FC3F2') + L('M700 880 q50 -20 100 0 M1500 860 q50 -20 100 0 M1050 1000 q50 -20 100 0 M1650 990 q50 -20 100 0', { color: '#FFFFFF', sw: 12 }));
  s += rio.juncos(1760, 900, 1.25);
  s += withOutline(TRACO, () => G('rotate(-4 1260 800)', sobre(rio.cestoFechado, 1260, 1010, 0.82)));
  s += withOutline(TRACO, () => P('M-20 980 Q560 940 1100 968 Q1520 990 1940 950 L1940 1100 L-20 1100Z', '#6FC3F2', { sw: 0 }));
  s += withOutline(TRACO, () => letreiro('?', 1270, 600, 250, '#FFFFFF', { stroke: 38, rot: 8 }));
  s += withOutline(TRACO, () => G('translate(-160,230) scale(0.96)', tuti(ESPANTO, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('QUEM', 760, 200, 170, '#FFFFFF', { stroke: 34, rot: -3 }) + letreiro('ESTÁ AÍ?', 1130, 370, 200, '#FFD23F', { stroke: 40, rot: -3 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v26', escolhida: 'unica' });
