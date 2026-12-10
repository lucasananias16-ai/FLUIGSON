'use strict';
/**
 * Vídeo 37 — a miniatura única. Mostra o desafio que abre o vídeo: o que
 * falta para cuidar do dodói. De propósito, diferente das outras do canal:
 * um objeto só, gigante (o curativo, atravessando a tela na diagonal, com um
 * coraçãozinho no meio), sobre um fundo dividido em duas cores. Sem raios,
 * bolinhas, respingos, tempestade ou parede. A Tuti fica embaixo, à
 * esquerda. Selo QUIZZITO no alto à esquerda e o canto de baixo à direita
 * livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v37/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, P, Ci, withOutline } = kit;
const { tuti } = require('../tuti');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v37-biblico-bom-samaritano', 'youtube');
// A Tuti com dó, de sobrancelha levantada, com o casco no peito
const COM_DO = { headTilt: -8, lean: -1, armR: [640, 640], armRFront: true, armL: [394, 800], gaze: [0.8, -0.4], browL: 20, browR: 6, browTiltL: 10, mouth: 0.35, earL: -18, earR: -18, extras: null };

/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;
/** O curativo gigante: as duas pontas, a gaze do meio com furinhos e um coração. */
const curativao = () => {
  let s = R(-760, -170, 1520, 340, 160, '#F2C49B') + R(-250, -170, 500, 340, 26, '#FBE3C8');
  for (const [x, y] of [[-600, -60], [-520, 60], [-430, -70], [-360, 70], [600, -60], [520, 60], [430, -70], [360, 70], [-660, 40], [660, 40]]) s += Ci(x, y, 18, '#D99D6E', { sw: 0 });
  s += P('M0 110 C-130 20 -170 -50 -150 -110 C-130 -160 -50 -170 0 -110 C50 -170 130 -160 150 -110 C170 -50 130 20 0 110Z', '#E25A52');
  return s;
};

const unica = () => {
  // fundo de duas cores, cortado na diagonal
  let s = R(0, 0, 1920, 1080, 0, '#FFFFFF', { sw: 0 }) + P('M0 0 L1250 0 L560 1080 L0 1080Z', '#8FE0C4', { sw: 0 });
  s += withOutline(TRACO * 1.4, () => G('translate(1080,600) rotate(-24)', curativao()));
  s += withOutline(TRACO, () => G('translate(-170,330) scale(0.9)', tuti(COM_DO, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('DODÓI?', 1390, 250, 230, '#FFD23F', { stroke: 46, rot: 5 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v37', escolhida: 'unica' });
