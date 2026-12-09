'use strict';
/**
 * Vídeo 33 — a miniatura única. Mostra o desafio que abre o vídeo: a cestinha
 * do menino com o paninho meio levantado e a pontinha de um pão aparecendo.
 * De propósito, diferente das outras do canal: fundo vermelho-coral de
 * bolinhas (as outras têm raios), sem lupa, a palavra embaixo ("ADIVINHA!")
 * e a Tuti espiando de lado. Selo QUIZZITO no alto à esquerda e o canto de
 * baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v33/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, Ci, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const pp = require('../art/paes');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v33-biblico-paes-e-peixes', 'youtube');
// A Tuti curiosa, olhando de lado para a cestinha, com o casco no queixo
const CURIOSA = { headTilt: 9, lean: 2, armR: [606, 536], armRFront: true, armL: [394, 800], gaze: [0.95, 0.1], browL: 16, browR: 16, mouth: 0.9, earL: -10, earR: -14, extras: null };
const sobre = (fn, cx, base, s) => cenario.place(fn, cx - 500 * s, base - 900 * s, s);

/** Fundo de bolinhas, como o lenço da Tuti. */
function bolinhas(cor, cor2) {
  let s = R(0, 0, 1920, 1080, 0, cor, { sw: 0 });
  for (let y = 60, i = 0; y < 1100; y += 150, i++) for (let x = (i % 2 ? 140 : 40); x < 1960; x += 200) s += Ci(x, y, 34, cor2, { sw: 0 });
  return s;
}
/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;
/** Risquinhos de cheiro subindo da cestinha. */
const cheiro = (x, y) => `<path d="M${x} ${y} q-40 -50 0 -100 q40 -50 0 -100" fill="none" stroke="${LINE}" stroke-width="30" stroke-linecap="round"/><path d="M${x} ${y} q-40 -50 0 -100 q40 -50 0 -100" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>`;

const unica = () => {
  const CX = 1290; // a cestinha
  let s = withOutline(TRACO, () => bolinhas('#FF6B5E', '#FF8377'));
    s += cheiro(CX - 150, 250) + cheiro(CX + 40, 200) + cheiro(CX + 230, 260);
  // os pães, a cestinha e o paninho meio levantado, deixando a pontinha de um pão de fora
  s += withOutline(TRACO, () => kit.E(CX - 250, 410, 110, 84, '#E0A458') + kit.L(`M${CX - 290} 370 q34 30 24 70`, { color: '#FBEBC8', sw: 16 }) + sobre(pp.cestaCorpo, CX, 810, 0.92));
  s += withOutline(TRACO, () => G(`rotate(-7 ${CX + 380} 430)`, sobre(() => pp.paninho().replace(/#FF7A6B/g, '#FFD23F'), CX + 30, 812, 0.94)));
  s += withOutline(TRACO, () => G('translate(-230,150) scale(1.02)', tuti(CURIOSA, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('ADIVINHA!', 800, 1010, 215, '#FFFFFF', { stroke: 44, rot: -2 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v33', escolhida: 'unica' });
