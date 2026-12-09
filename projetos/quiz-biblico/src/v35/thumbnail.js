'use strict';
/**
 * Vídeo 35 — a miniatura única. Mostra o desafio que abre o vídeo: o rabinho
 * do porquinho para fora da porta do celeiro. De propósito, diferente das
 * outras do canal: a parede vermelha de tábuas ocupa a tela inteira (sem céu
 * de raios, sem bolinhas, sem tempestade), a pergunta vai numa placa de
 * madeira e a Tuti fica embaixo, à esquerda, apontando. Selo QUIZZITO no alto
 * à esquerda e o canto de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v35/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, L, withOutline } = kit;
const { tuti } = require('../tuti');
const fz = require('../art/fazenda');
const { gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v35-fazenda', 'youtube');
// A Tuti rindo, apontando para o rabinho
const APONTA = { headTilt: 6, lean: 1, armR: [800, 470], armL: [394, 800], gaze: [0.85, -0.3], browL: 14, browR: 14, mouth: 0.95, extras: null };

/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;
/** Placa de madeira com a pergunta. */
const placa = (cx, cy, txt) =>
  `<g transform="rotate(-3 ${cx} ${cy})"><rect x="${cx - 420}" y="${cy - 110}" width="840" height="220" rx="36" fill="#E0A458" stroke="${LINE}" stroke-width="14"/>` +
  `<path d="M${cx - 380} ${cy - 40} L${cx + 380} ${cy - 40} M${cx - 380} ${cy + 46} L${cx + 380} ${cy + 46}" stroke="#C08A42" stroke-width="8" stroke-linecap="round"/>` +
  `<circle cx="${cx - 370}" cy="${cy - 70}" r="14" fill="#8A4F22"/><circle cx="${cx + 370}" cy="${cy - 70}" r="14" fill="#8A4F22"/>` +
  `<text x="${cx}" y="${cy + 52}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="150" fill="#FFFFFF" stroke="${LINE}" stroke-width="30" stroke-linejoin="round" paint-order="stroke">${txt}</text></g>`;

const unica = () => {
  const PX = 1330; // o meio da porta
  // a parede do celeiro, de tábuas, na tela toda
  let s = withOutline(TRACO, () => {
    let t = R(0, 0, 1920, 1080, 0, '#E2554B', { sw: 0 });
    for (let x = 120; x < 1920; x += 170) t += L(`M${x} 0 L${x} 1080`, { color: '#C2403A', sw: 10 });
    return t + R(-20, 960, 1960, 140, 0, '#7ED07D');
  });
  // a porta, com a moldura branca e o X, e a fresta escura no meio
  s += withOutline(TRACO, () => {
    let t = R(PX - 370, 250, 740, 760, 16, '#FFFFFF') + R(PX - 340, 280, 680, 730, 8, '#5A3A28');
    for (const x of [PX - 340, PX + 14]) t += R(x, 280, 326, 730, 8, '#C2403A') + L(`M${x + 20} 300 L${x + 306} 990 M${x + 306} 300 L${x + 20} 990`, { color: '#FFFFFF', sw: 20 }) + R(x, 280, 326, 730, 8, 'none', {});
    return t;
  });
  // o rabinho, bem grande, saindo da fresta
  s += withOutline(TRACO, () => G(`translate(${PX - 8},760) rotate(-10) scale(2.5)`, withOutline(TRACO / 2.5, fz.rabinho)));
  s += withOutline(TRACO, () => G('translate(-150,300) scale(0.92)', tuti(APONTA, { shadow: false })));
  s += placa(760, 190, 'DE QUEM É?');
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v35', escolhida: 'unica' });
