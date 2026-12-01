'use strict';
/**
 * Vídeo 22, versão 2 — a miniatura única (regra de variação de 30/11/2026):
 * mostra o desafio que abre o vídeo, as 5 meias coloridas penduradas, com
 * "QUANTAS?", fundo azul-turquesa, o selo QUIZZITO no alto à esquerda e o canto
 * de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v22/thumbnail_v2.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const vp = require('../art/vespera');
const { letreiro, gravar, TRACO, LINE } = require('../thumb');
const { L } = kit;
// A Tuti contando nos dedos, de boca aberta e olhando para as meias
const CONTA = { headTilt: -6, armL: [250, 500], armR: [760, 440], gaze: [0.7, -0.6], browL: 16, browR: 16, mouth: 0.9, earL: -12, earR: -12, extras: 'sparkles' };

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v22-natal-vespera', 'youtube');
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

const CORES = [['#E25A52', '#C2443D'], ['#FFD23F', '#E0A800'], ['#7B5CE0', '#5E43C0'], ['#FF8A3D', '#E06A1F'], ['#FF6FA8', '#E0508A']];
const unica = () =>
  withOutline(TRACO, () => {
    let s = raios(1240, 640, '#1FB5B0', '#3CC7C2');
    s += P('M-20 940 Q560 900 1100 930 Q1520 950 1940 910 L1940 1100 L-20 1100Z', '#FFFFFF');
    // o varal e as cinco meias
    s += L('M700 470 Q1280 560 1880 450', { color: '#8F5A2E', sw: 16 });
    [820, 1050, 1280, 1510, 1740].forEach((x, i) => {
      s += sobre(vp.meiaCor(CORES[i][0], CORES[i][1]), x, 850 + (i % 2 ? 26 : 0) - Math.abs(i - 2) * 14, 0.38);
    });
    s += G('translate(-170,250) scale(0.94)', tuti(CONTA, { shadow: false, gorro: true }));
    s += letreiro('QUANTAS?', 1240, 330, 250, '#FFD23F', { stroke: 42, rot: -3 });
    return s + selo();
  });

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v22_v2', escolhida: 'unica' });
