'use strict';
/**
 * Vídeo 20, versão 3 — a miniatura única (regra de variação de 30/11/2026):
 * mostra o desafio que abre o vídeo, "qual é maior?", com o urso-polar grandão
 * e o pequenino, fundo laranja, o selo QUIZZITO no alto à esquerda e o canto
 * de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v20/thumbnail_v3.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const pl = require('../art/polo');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v20-natal-polo-norte', 'youtube');
// A Tuti pensando, com a mão no queixo e olhando para os ursos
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

const unica = () =>
  withOutline(TRACO, () => {
    let s = raios(1200, 600, '#FF8A3D', '#FFA05E');
    s += P('M-20 900 Q560 850 1100 884 Q1520 906 1940 860 L1940 1100 L-20 1100Z', '#FFFFFF');
    s += sobre(pl.ursoPolar, 1440, 960, 0.86);
    s += sobre(pl.ursoPolar, 860, 950, 0.34);
    s += G('translate(-140,230) scale(0.94)', tuti(PENSA, { shadow: false, gorro: true }));
    s += letreiro('QUAL É', 880, 200, 170, '#FFFFFF', { stroke: 34, rot: -3 });
    s += letreiro('MAIOR?', 1300, 370, 230, '#FFD23F', { stroke: 40, rot: -3 });
    return s + selo();
  });

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v20_v3', escolhida: 'unica' });
