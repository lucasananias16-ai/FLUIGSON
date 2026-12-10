'use strict';
/**
 * Vídeo 39 — a miniatura única. Mostra o desafio que abre o vídeo: qual não
 * tem roda. De propósito, diferente das outras do canal: parece uma placa de
 * trânsito, com fundo amarelo liso, uma faixa listrada de preto e amarelo
 * embaixo e três placas redondas brancas de borda vermelha, com o carro, o
 * barco e a bicicleta. A Tuti fica embaixo, à esquerda, sem saber qual é, e
 * "SEM RODA?" vai no alto. Selo QUIZZITO no alto à esquerda e o canto de
 * baixo à direita sem nada importante (é onde o YouTube põe a duração).
 *
 * Uso: node src/v39/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { R, G, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const tr = require('../art/transportes');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v39-transportes', 'youtube');
// A Tuti sem saber qual é: os dois braços abertos e a cabeça de lado
const DUVIDA = { headTilt: 10, lean: 2, armL: [250, 570], armR: [750, 570], gaze: [0.9, -0.2], browL: 20, browR: 8, mouth: 0.7, earL: -6, earR: -16, extras: null };
const sobre = (fn, cx, base, s) => cenario.place(fn, cx - 500 * s, base - 900 * s, s);

/** Selo QUIZZITO no alto, à esquerda. */
const selo = () =>
  `<g transform="translate(210,84) rotate(-3)"><rect x="-170" y="-52" width="340" height="100" rx="50" fill="#fff" stroke="${LINE}" stroke-width="10"/>` +
  `<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#2E8BFF">QUIZZITO</text></g>`;

/** Placa redonda de trânsito com um desenho dentro. */
const placa = (fn, x, y, r, s, dy = 0) =>
  `<circle cx="${x}" cy="${y + 14}" r="${r}" fill="#B98A12" opacity="0.55"/>` +
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${LINE}" stroke-width="12"/>` +
  `<circle cx="${x}" cy="${y}" r="${r - 30}" fill="none" stroke="#E23B3B" stroke-width="30"/>` +
  withOutline(TRACO, () => sobre(fn, x, y + r * 0.5 + dy, s));

const unica = () => {
  let s = R(0, 0, 1920, 1080, 0, '#FFD23F', { sw: 0 });
  // raios claros saindo do meio, para o amarelo não ficar chapado
  for (let a = 0; a < 360; a += 30) s += `<path d="M1200 600 L${1200 + 2400 * Math.cos((a * Math.PI) / 180)} ${600 + 2400 * Math.sin((a * Math.PI) / 180)} L${1200 + 2400 * Math.cos(((a + 13) * Math.PI) / 180)} ${600 + 2400 * Math.sin(((a + 13) * Math.PI) / 180)}Z" fill="#FFE27A" opacity="0.7"/>`;
  // a faixa listrada de baixo
  s += `<defs><clipPath id="faixaThumb"><rect x="0" y="940" width="1920" height="140"/></clipPath></defs>`;
  s += `<g clip-path="url(#faixaThumb)">${R(0, 940, 1920, 140, 0, '#3D2C4E', { sw: 0 })}`;
  for (let x = -200; x < 2000; x += 180) s += `<path d="M${x} 1080 L${x + 140} 940 L${x + 230} 940 L${x + 90} 1080Z" fill="#FFD23F"/>`;
  s += `</g><rect x="0" y="934" width="1920" height="12" fill="${LINE}"/>`;
  // as três placas
  s += placa(tr.carro, 840, 600, 198, 0.28, 10);
  s += placa(tr.barco, 1250, 680, 198, 0.28, 14);
  s += placa(tr.bicicleta, 1660, 600, 198, 0.28, 14);
  s += withOutline(TRACO, () => G('translate(-150,300) scale(0.92)', tuti(DUVIDA, { shadow: false })));
  s += withOutline(TRACO, () => letreiro('SEM RODA?', 1230, 265, 200, '#FFFFFF', { stroke: 44, rot: -3 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v39', escolhida: 'unica' });
