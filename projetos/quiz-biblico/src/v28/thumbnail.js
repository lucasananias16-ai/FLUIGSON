'use strict';
/**
 * Vídeo 28 — a miniatura única (regra de variação de 30/11/2026): mostra o
 * desafio que abre o vídeo, a cortina fechada com as notinhas saindo e um "?",
 * e "QUE SOM É ESSE?". Fundo azul-turquesa, a Tuti de gorro com a mão no
 * ouvido, o selo QUIZZITO no alto à esquerda e o canto de baixo à direita livre.
 *
 * Uso: node src/v28/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, L, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const banda = require('../art/banda');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v28-natal-bandinha', 'youtube');
// A Tuti escutando, com a mão no ouvido, de boca aberta
const ESCUTA = { headTilt: 10, lean: 1, armR: [700, 330], armL: [330, 800], gaze: [0.85, -0.2], browL: 16, browR: 16, mouth: 0.8, earL: -8, earR: 14, extras: null };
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

const cortina = (x0, x1, topo, chao) => {
  let c = P(`M${x0} ${topo} L${x1} ${topo} L${x1} ${chao} Q${(x0 + x1) / 2} ${chao + 40} ${x0} ${chao}Z`, '#D9534F');
  for (let i = 1; i < 6; i++) {
    const x = x0 + ((x1 - x0) * i) / 6;
    c += L(`M${x} ${topo + 20} Q${x + 18} ${(topo + chao) / 2} ${x} ${chao - 20}`, { color: '#B93E3A', sw: 12 });
  }
  return c + L(`M${(x0 + x1) / 2} ${topo} L${(x0 + x1) / 2} ${chao + 18}`, { color: '#3D2C4E', sw: 10 }) + R(x0 - 50, topo - 40, x1 - x0 + 100, 46, 23, '#FFD23F');
};
const unica = () => {
  let s = withOutline(TRACO, () => raios(1330, 640, '#1FB5B0', '#3CC7C2') + P('M-20 960 Q560 920 1100 950 Q1520 970 1940 930 L1940 1100 L-20 1100Z', '#FFFFFF'));
  s += withOutline(TRACO, () => cortina(980, 1700, 470, 980));
  s += banda.notinha(900, 640, 1.5, '#FFD23F', 1) + banda.notinha(1760, 520, 1.3, '#FF8FB1', 1) + banda.notinha(1640, 330, 1.1, '#FFFFFF', 1);
  s += withOutline(TRACO, () => letreiro('?', 1340, 840, 300, '#FFFFFF', { stroke: 40, rot: 8 }));
  s += withOutline(TRACO, () => G('translate(-150,240) scale(0.94)', tuti(ESCUTA, { shadow: false, gorro: true })));
  s += withOutline(TRACO, () => letreiro('QUE SOM', 1100, 190, 170, '#FFFFFF', { stroke: 34, rot: -3 }) + letreiro('É ESSE?', 1200, 360, 200, '#FFD23F', { stroke: 38, rot: -3 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v28', escolhida: 'unica' });
