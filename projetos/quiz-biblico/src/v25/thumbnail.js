'use strict';
/**
 * Vídeo 25 — a miniatura única (regra de variação de 30/11/2026): mostra o
 * desafio que abre o vídeo, a árvore gigante com uma luz apagada, e "QUAL
 * COR?". Fundo roxo, a Tuti apontando, o selo QUIZZITO no alto à esquerda e o
 * canto de baixo à direita livre (é onde o YouTube põe a duração).
 *
 * Uso: node src/v25/thumbnail.js
 */
const path = require('path');
const kit = require('../kit');
const { P, R, G, withOutline } = kit;
const { tuti } = require('../tuti');
const sala = require('../art/sala');
const lz = require('../art/luzes');
const { letreiro, gravar, TRACO, LINE, APONTA } = require('../thumb');

const OUT = path.join(path.resolve(__dirname, '..', '..'), 'v25-natal-luzes', 'youtube');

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

/** Uma lâmpada grande na árvore; `acesa: false` fica cinza, com um "?" em cima. */
function lampada(x, y, r, cor, acesa = true) {
  return (
    (acesa ? `<circle cx="${x}" cy="${y + r * 0.2}" r="${r * 2}" fill="${cor}" opacity="0.4"/>` : '') +
    `<rect x="${x - r * 0.42}" y="${y - r * 1.35}" width="${r * 0.84}" height="${r * 0.7}" rx="${r * 0.18}" fill="#3F9E60" stroke="${LINE}" stroke-width="${TRACO}"/>` +
    `<ellipse cx="${x}" cy="${y + r * 0.1}" rx="${r * 0.86}" ry="${r * 1.08}" fill="${acesa ? cor : lz.APAGADA}" stroke="${LINE}" stroke-width="${TRACO}"/>` +
    `<ellipse cx="${x - r * 0.3}" cy="${y - r * 0.25}" rx="${r * 0.16}" ry="${r * 0.36}" fill="#fff" opacity="${acesa ? 0.55 : 0.3}"/>`
  );
}

const unica = () => {
  let s = withOutline(TRACO, () => raios(1340, 640, '#7B5CE0', '#8E73EA') + P('M-20 940 Q560 900 1100 930 Q1520 950 1940 910 L1940 1100 L-20 1100Z', '#FFFFFF'));
  s += sala.arvore(1330, 1040, 880, { estrela: true });
  s += lampada(1160, 850, 62, lz.CORES.vermelha) + lampada(1330, 640, 54, lz.CORES.amarela) + lampada(1235, 430, 46, lz.CORES.rosa) + lampada(1420, 420, 46, lz.CORES.verde);
  s += lampada(1500, 840, 70, lz.CORES.azul, false);
  s += withOutline(TRACO, () => letreiro('?', 1660, 800, 230, '#FFFFFF', { stroke: 36, rot: 12 }));
  s += withOutline(TRACO, () => G('translate(-150,240) scale(0.94)', tuti(APONTA, { shadow: false, gorro: true })));
  s += withOutline(TRACO, () => letreiro('QUAL', 700, 220, 190, '#FFFFFF', { stroke: 36, rot: -4 }) + letreiro('COR?', 760, 420, 240, '#FFD23F', { stroke: 42, rot: -4 }));
  return s + selo();
};

gravar([['unica', unica]], { outDir: OUT, prefixo: 'v25', escolhida: 'unica' });
