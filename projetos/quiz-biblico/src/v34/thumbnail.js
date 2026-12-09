'use strict';
/**
 * Vídeo 34 — a miniatura única. Mostra o desafio que abre o vídeo: a onda
 * enorme por cima do barquinho, na tempestade. De propósito, diferente das
 * outras do canal: é a única escura (azul-marinho, com um raio), a Tuti fica
 * do lado direito e a frase vai em duas linhas tortas no alto. Sem lupa, sem
 * raios de sol e sem bolinhas. Selo QUIZZITO no alto à esquerda e o canto de
 * baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v34/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, P, withOutline } = kit;
const { tuti } = require('../tuti');
const tp = require('../art/tempestade');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v34-biblico-tempestade', 'youtube');
// A Tuti de susto, olhando para a onda (ela aparece espelhada, do lado direito)
const SUSTO = { headTilt: 8, lean: 2, armL: [236, 520], armR: [764, 520], gaze: [0.9, -0.5], browL: 20, browR: 20, mouth: 1, earL: -18, earR: -18, extras: null };

/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;
const chuva = () => {
  let r = '';
  for (let i = 0; i < 34; i++) r += `M${(i * 233 + 60) % 1960} ${(i * 419) % 1000 + 10} l-16 70 `;
  return `<path d="${r}" fill="none" stroke="#BFE1FF" stroke-width="11" stroke-linecap="round" opacity="0.6"/>`;
};

const unica = () => {
  let s = R(0, 0, 1920, 1080, 0, '#2B3566', { sw: 0 });
  s += withOutline(TRACO, () => tp.nuvemEscura(380, 110, 1.5) + tp.nuvemEscura(1300, 70, 1.6) + tp.nuvemEscura(1820, 170, 1.2));
  // o raio, grande, saindo da nuvem
  s += withOutline(TRACO, () => G('translate(1010,150) rotate(8) scale(0.62)', withOutline(TRACO / 0.62, tp.raio)));
  s += chuva();
  s += tp.faixa(800, 60, 420, 120, '#3C86C4', true);
  // o barquinho inclinado, subindo a onda
  s += withOutline(TRACO, () => G('translate(1010,760) rotate(-20) scale(0.62)', withOutline(TRACO / 0.62, () => G('translate(20,-10)', tp.velaMastro(470)) + G('translate(0,-20)', tp.amigos()) + tp.casco(760, 250))));
  // a ondona, curvada por cima do barco
  s += withOutline(TRACO, () => tp.onda(470, 1120, 760));
  s += tp.faixa(960, 50, 380, 40, '#2F6DA8', true);
  // a Tuti do lado direito, espelhada, olhando para a onda
  s += withOutline(TRACO, () => G('translate(1960,250) scale(-0.84,0.84)', tuti(SUSTO, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('OLHA', 960, 250, 190, '#FFFFFF', { stroke: 40, rot: -5 }) + letreiro('A ONDA!', 1050, 440, 200, '#FFD23F', { stroke: 42, rot: -5 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v34', escolhida: 'unica' });
