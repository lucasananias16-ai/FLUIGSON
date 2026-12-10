'use strict';
/**
 * Vídeo 38 — a miniatura única. Mostra o desafio que abre o vídeo: quem está
 * atrás da cortina. De propósito, diferente das outras do canal: é um palco,
 * com a cortina vermelha fechada na tela toda, bordas roxo-escuras e um
 * círculo de luz de holofote com a silhueta da rainha. A Tuti fica embaixo,
 * à esquerda, pedindo silêncio, e "PSIU!" vai no alto à direita. Selo
 * QUIZZITO no alto à esquerda e o canto de baixo à direita livre (é onde o
 * YouTube põe a duração).
 *
 * Uso: node src/v38/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, L, Ci, E, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const pasto = require('../art/pasto');
const es = require('../art/ester');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v38-biblico-rainha-ester', 'youtube');
// A Tuti pedindo silêncio: o casco na frente da boca, olhando para a cortina
const PSIU = { headTilt: 6, lean: 1, armR: [560, 560], armRFront: true, armL: [394, 800], gaze: [0.9, -0.3], browL: 16, browR: 16, mouth: 0.1, earL: -8, earR: -8, extras: null };
const sobre = (fn, cx, base, s) => cenario.place(fn, cx - 500 * s, base - 900 * s, s);

/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;

const unica = () => {
  const LUZ = { x: 1120, y: 620, r: 400 };
  // a cortina fechada na tela toda, com as pregas
  let s = R(0, 0, 1920, 1080, 0, '#C9362F', { sw: 0 });
  for (let x = 70; x < 1920; x += 130) s += `<path d="M${x} 0 Q${x + 26} 540 ${x} 1080" fill="none" stroke="#9E2620" stroke-width="18"/>`;
  // as bordas escuras e o círculo de luz do holofote
  s += `<defs><radialGradient id="holofote" cx="${LUZ.x}" cy="${LUZ.y}" r="1100" gradientUnits="userSpaceOnUse"><stop offset="0.36" stop-color="#2B1B4E" stop-opacity="0"/><stop offset="0.37" stop-color="#2B1B4E" stop-opacity="0.72"/><stop offset="1" stop-color="#2B1B4E" stop-opacity="0.9"/></radialGradient></defs>`;
  s += `<circle cx="${LUZ.x}" cy="${LUZ.y}" r="${LUZ.r}" fill="#FFE27A" opacity="0.5"/>` + R(0, 0, 1920, 1080, 0, 'url(#holofote)', { sw: 0 });
  s += `<circle cx="${LUZ.x}" cy="${LUZ.y}" r="${LUZ.r}" fill="none" stroke="#FFF4C2" stroke-width="14"/>`;
  // a silhueta da rainha, com a coroa, dentro da luz
  s += pasto.sombra(withOutline(TRACO, () => sobre(() => es.ester({ shadow: false }), LUZ.x, 1010, 0.86)), 'silThumb');
  // a barra dourada de cima da cortina
  s += withOutline(TRACO, () => R(-20, -40, 1960, 96, 20, '#FFD23F') + [200, 520, 840, 1160, 1480, 1800].map((x) => Ci(x, 8, 20, '#E0A93F', { sw: 6 })).join(''));
  s += withOutline(TRACO, () => G('translate(-150,300) scale(0.92)', tuti(PSIU, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('PSIU!', 1600, 290, 210, '#FFFFFF', { stroke: 44, rot: 6 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v38', escolhida: 'unica' });
