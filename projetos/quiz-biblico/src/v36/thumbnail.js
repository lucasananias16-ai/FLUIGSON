'use strict';
/**
 * Vídeo 36 — a miniatura única. Mostra o desafio que abre o vídeo: a túnica
 * do José sendo pintada, com três faixas coloridas e duas ainda brancas. De
 * propósito, diferente das outras do canal: fundo creme com respingos de
 * tinta (sem raios, bolinhas, tempestade ou parede), a túnica no meio, a
 * palavra "CONTA!" à direita, de lado, e a Tuti à direita, embaixo. Selo
 * QUIZZITO no alto à esquerda e o canto de baixo à direita livre (é onde o
 * YouTube põe a duração).
 *
 * Uso: node src/v36/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, Ci, E, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const js = require('../art/jose');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v36-biblico-jose', 'youtube');
// A Tuti encantada, de braços abertos (aparece espelhada, do lado direito)
const ENCANTADA = { headTilt: -6, lean: -1, armL: [240, 500], armR: [760, 500], gaze: [0.8, -0.2], browL: 16, browR: 16, mouth: 0.9, earL: -10, earR: -10, extras: null };
const sobre = (fn, cx, base, s) => cenario.place(fn, cx - 500 * s, base - 900 * s, s);
const C = js.CORES_TUNICA;

/** Um respingo de tinta: uma bolha grande e umas gotas em volta. */
const respingo = (x, y, r, cor) =>
  Ci(x, y, r, cor, { sw: 0 }) + Ci(x + r * 1.1, y - r * 0.5, r * 0.34, cor, { sw: 0 }) + Ci(x - r * 0.9, y + r * 0.8, r * 0.28, cor, { sw: 0 }) + E(x + r * 0.4, y + r * 1.15, r * 0.22, r * 0.3, cor, { sw: 0 }) + Ci(x - r * 1.2, y - r * 0.6, r * 0.2, cor, { sw: 0 });
/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;

const unica = () => {
  let s = R(0, 0, 1920, 1080, 0, '#FFF4DC', { sw: 0 });
  s += respingo(180, 420, 120, C[3]) + respingo(520, 950, 150, C[1]) + respingo(1500, 180, 130, C[0]) + respingo(1760, 620, 110, C[2]) + respingo(1050, 90, 90, C[4]) + respingo(120, 900, 80, C[0]) + respingo(1320, 1000, 90, C[3]);
  // a túnica, com três faixas pintadas e duas brancas, um pouco torta
  s += withOutline(TRACO, () => G('rotate(-5 760 600)', sobre(() => js.tunica([C[0], C[1], C[2], null, null]), 760, 1040, 1.02)));
  // o pincel pingando tinta azul, apontando para a faixa branca
  s += withOutline(TRACO, () => G('translate(1010,560) rotate(52) scale(0.42)', withOutline(TRACO / 0.42, () => js.pincel(C[3]))));
  s += withOutline(TRACO, () => G('translate(1960,400) scale(-0.7,0.7)', tuti(ENCANTADA, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('CONTA!', 1420, 330, 230, '#FFFFFF', { stroke: 46, rot: 6 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v36', escolhida: 'unica' });
