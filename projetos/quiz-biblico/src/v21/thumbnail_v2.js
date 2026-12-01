'use strict';
/**
 * Vídeo 21, versão 2 — a miniatura única (regra de variação de 30/11/2026):
 * mostra o desafio que abre o vídeo, o leão dorminhoco no meio dos acordados,
 * com o "zZ" bem grande, fundo verde, o selo QUIZZITO no alto à esquerda e o
 * canto de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v21/thumbnail_v2.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, withOutline } = kit;
const { tuti } = require('../tuti');
const cenario = require('../art/cenario');
const dn = require('../art/daniel');
const { letreiro, gravar, TRACO, LINE, APONTA } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v21-biblico-daniel', 'youtube');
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

const unica = () =>
  withOutline(TRACO, () => {
    let s = raios(1240, 640, '#34A853', '#4CBB69');
    s += P('M-20 900 Q560 850 1100 884 Q1520 906 1940 860 L1940 1100 L-20 1100Z', '#FFF1B8');
    // os acordados atrás, o dorminhoco grande na frente
    s += sobre(dn.leao('feliz'), 820, 900, 0.36) + sobre(dn.leao('feliz'), 1700, 880, 0.36);
    s += sobre(dn.leao('dormindo'), 1270, 1010, 0.66);
    s += letreiro('Z', 1560, 500, 150, '#FFFFFF', { stroke: 30, rot: 10 });
    s += letreiro('Z', 1690, 380, 210, '#FFFFFF', { stroke: 36, rot: 14 });
    s += G('translate(-150,240) scale(0.94)', tuti(APONTA, { shadow: false }));
    s += letreiro('QUAL', 800, 200, 180, '#FFFFFF', { stroke: 34, rot: -3 });
    s += letreiro('DORME?', 1180, 370, 220, '#FFD23F', { stroke: 40, rot: -3 });
    return s + selo();
  });

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v21_v2', escolhida: 'unica' });
