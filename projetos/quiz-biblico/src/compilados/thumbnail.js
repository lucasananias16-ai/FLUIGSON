'use strict';
/**
 * Miniatura de um compilado (`regras/compilados-quizzito.md`): os 4 temas em
 * grade, a Tuti grande apontando, o selo "4 QUIZZES" em amarelo, o badge
 * QUIZZITO no alto à esquerda e o canto de baixo à direita livre.
 *
 * Uso: node src/compilados/thumbnail.js <c1|c2|c3>
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, withOutline } = kit;
const { tuti } = require('../tuti');
const { letreiro, gravar, TRACO, LINE, APONTA } = require('../thumb');
const { COMPILADOS } = require('./lista');

const k = process.argv[2] || 'c1';
const c = COMPILADOS[k];
const OUT = path.join(path.resolve(__dirname, '..', '..'), c.pasta, 'youtube');

function raios(cx, cy, cor, cor2) {
  let r = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const w = Math.PI / 32;
    r += `<path d="M${cx} ${cy} L${cx + Math.cos(a - w) * 2600} ${cy + Math.sin(a - w) * 2600} L${cx + Math.cos(a + w) * 2600} ${cy + Math.sin(a + w) * 2600}Z"/>`;
  }
  return R(0, 0, 1920, 1080, 0, cor, { sw: 0 }) + `<g fill="${cor2}">${r}</g>`;
}
const badge = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;
/** Um quadro da grade, com o desenho do tema. */
const quadro = (q, x, y, lado, rot) =>
  `<g transform="translate(${x},${y}) rotate(${rot})">` +
  `<rect x="${-lado / 2}" y="${-lado / 2 + 16}" width="${lado}" height="${lado}" rx="50" fill="${LINE}" opacity="0.2"/>` +
  `<rect x="${-lado / 2}" y="${-lado / 2}" width="${lado}" height="${lado}" rx="50" fill="${q.icone.fundo}" stroke="${LINE}" stroke-width="12"/>` +
  `<g transform="translate(${-lado * 0.45},${-lado * 0.45}) scale(${(lado * 0.9) / 1000})">${withOutline(TRACO / ((lado * 0.9) / 1000), q.icone.arte)}</g></g>`;

const unica = () => {
  let s = withOutline(TRACO, () => raios(1250, 560, c.thumb.cor, c.thumb.cor2) + P('M-20 960 Q560 920 1100 950 Q1520 970 1940 930 L1940 1100 L-20 1100Z', '#FFFFFF'));
  // a grade 2 x 2, deixando o canto de baixo à direita livre (a duração do vídeo fica ali)
  const L0 = 300;
  const pos = [[1010, 470, -3], [1350, 450, 3], [1000, 810, 3], [1340, 790, -3]];
  c.quizzes.forEach((q, i) => {
    s += quadro(q, pos[i][0], pos[i][1], L0, pos[i][2]);
  });
  s += withOutline(TRACO, () => G('translate(-150,230) scale(0.96)', tuti(APONTA, { shadow: false, gorro: !!c.gorro })));
  // o selo "4 QUIZZES"
  s += `<g transform="translate(1250,160) rotate(-4)"><rect x="-430" y="-110" width="860" height="210" rx="60" fill="#FFD23F" stroke="${LINE}" stroke-width="16"/>` +
    `<text x="0" y="52" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="170" fill="${LINE}">${c.quizzes.length} QUIZZES</text></g>`;
  s += withOutline(TRACO, () => letreiro('EM 1', 1700, 470, 130, '#FFFFFF', { stroke: 30, rot: 8 }));
  return s + badge();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: k, escolhida: 'unica' });
