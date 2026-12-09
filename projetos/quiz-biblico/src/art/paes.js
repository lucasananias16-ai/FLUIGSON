'use strict';
/**
 * Desenhos e cenários do Vídeo 33: os cinco pães e os dois peixinhos. O
 * gramado na beira do lago, o menino, a cestinha com o paninho, os cestos
 * (cheio e vazio), o peixinho, a pedra, a pizza e as mãos que batem palmas.
 * As cenas têm os mesmos nomes e `id` das dos outros vídeos.
 */
const { o, withOutline, P, E, Ci, R, L, G, cloud, shadow } = require('../kit');
const { place, skyCloud, tuft, flowers, sun, TRACO, CORES } = require('./cenario');
const pessoas = require('./pessoas');
const z = require('./zaqueu');
const dn = require('./daniel');
const mar = require('./mar');
const of = require('./oficina');
const { tuti } = require('../tuti');

const PALHA = '#E3B36B';
const PALHA_ESC = '#C08A42';
const LAGO = '#6FC3F2';
const PANO = '#FF7A6B';

// ------------------------------------------------------------ desenhos de card (prancheta 1000 x 1000)
/** O menino: cabelo curto castanho, túnica verde-água curta. */
const menino = (over = {}) =>
  pessoas.person(Object.assign({ skin: '#EDB98C', skinShade: '#D99D6E', robe: '#3CC6B4', robeDark: '#27A896', sash: '#FFD23F', hem: 760, hair: 'curto', hairColor: '#5A3A28', hairShade: '#7A5540', mouth: 'aberta' }, over));
const meninoDa = () => menino({ armR: [760, 560] });
const meninoFeliz = () => menino({ armL: [300, 360], armR: [700, 360], happy: true });
const pao = z.pao;
const bola = of.bola;
const peixinho = () => mar.peixinho('#FF8A3A');
const pedra = dn.pedra;

/** O trançado de um cesto entre x0 e x1. */
const trancado = (x0, x1, y0, y1) => {
  let s = '';
  for (let y = y0; y <= y1; y += 80) s += `M${x0} ${y} Q500 ${y + 50} ${x1} ${y} `;
  for (let x = x0 + 70; x < x1; x += 110) s += `M${x} ${y0 - 30} L${x + (x < 500 ? 14 : -14)} ${y1 + 40} `;
  return L(s, { color: PALHA_ESC, sw: o(1.1) });
};
/** O corpo da cestinha do menino (com alça). */
const cestaCorpo = () =>
  shadow(500, 890, 330) +
  L('M250 560 C250 200 750 200 750 560', { color: '#3D2C4E', sw: o(4.4) }) + L('M250 560 C250 200 750 200 750 560', { color: PALHA_ESC, sw: o(2.4) }) +
  P('M190 540 L810 540 C800 760 720 880 500 880 C280 880 200 760 190 540Z', PALHA) + trancado(230, 770, 620, 800) + R(160, 500, 680, 76, 38, '#F0C98A');
/** Os pães e o rabinho de um peixe aparecendo por cima da borda. */
const cestaDentro = () =>
  E(360, 470, 130, 90, '#E0A458') + E(520, 440, 140, 100, '#E0A458') + E(670, 480, 120, 86, '#E0A458') +
  L('M320 440 q30 30 20 70 M490 400 q34 34 22 80 M650 450 q28 28 18 64', { color: '#FBEBC8', sw: o(1.8) });
/** O paninho que cobre a cestinha. */
const paninho = () =>
  P('M170 520 C220 360 400 330 500 340 C620 330 790 370 830 520 C760 560 700 520 640 560 C580 520 520 570 460 540 C400 570 330 520 280 560 C240 540 200 550 170 520Z', PANO) +
  L('M300 420 L340 500 M460 380 L470 480 M620 390 L610 490 M740 440 L710 510', { color: '#FFFFFF', sw: o(1.6) });
const cestinhaTampada = () => cestaCorpo() + paninho();
const cestinhaAberta = () => cestaDentro() + cestaCorpo();

/** Cesto grande, sem alça: `cheio` mostra os pães por cima. */
const cestoGrande = (cheio) => () =>
  shadow(500, 900, 340) +
  (cheio ? E(340, 400, 140, 96, '#E0A458') + E(520, 350, 150, 110, '#E0A458') + E(680, 410, 130, 92, '#E0A458') + L('M300 370 q30 30 20 70 M490 310 q34 34 22 80 M660 380 q28 28 18 64', { color: '#FBEBC8', sw: o(1.8) }) : '') +
  P('M170 470 L830 470 C820 740 730 890 500 890 C270 890 180 740 170 470Z', PALHA) + trancado(210, 790, 560, 800) + R(140, 420, 720, 84, 42, '#F0C98A') +
  (cheio ? '' : E(500, 462, 300, 30, PALHA_ESC, { sw: o(0.8) }));
const cestoCheio = cestoGrande(true);
const cestoVazio = cestoGrande(false);

/** Pizza inteira, com fatias marcadas. */
const pizza = () =>
  shadow(500, 900, 320) + Ci(500, 520, 370, '#E0A458') + Ci(500, 520, 310, '#FFD23F') +
  L('M500 210 L500 830 M190 520 L810 520 M281 301 L719 739 M719 301 L281 739', { color: '#E0A93F', sw: o(1.4) }) +
  [[400, 360], [620, 400], [380, 620], [600, 660], [520, 520], [690, 560], [320, 480]].map(([x, y]) => Ci(x, y, 44, '#E25A52', { sw: o(0.8) })).join('') +
  [[500, 330], [300, 560], [660, 300], [470, 700]].map(([x, y]) => E(x, y, 30, 16, '#5DBB7A', { sw: o(0.6), rot: 30 })).join('');

/** Uma mão aberta (a esquerda; a direita é espelhada). */
const mao = () =>
  P('M330 880 C250 760 230 600 300 480 L300 250 C300 190 380 190 380 250 L390 200 C390 140 470 140 470 200 L480 220 C480 160 560 160 560 220 L570 280 C570 230 640 230 640 290 L650 560 C720 480 800 500 780 570 C740 700 700 800 640 880Z', '#F2C49B') +
  L('M380 250 L385 440 M470 210 L474 430 M560 230 L562 440', { color: '#DFA57A', sw: o(1.2) });

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const HORIZ = 640;
/** A beira do lago: céu, sol, morros do outro lado, o lago e o gramado. */
function lagoCru({ sol = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  if (sol) s += `<g id="sol">${sun(1700, 300, 70)}</g>`;
  s += `<g id="nv1">${skyCloud(190, 260, 0.8)}</g><g id="nv2">${skyCloud(1340, 250, 0.7)}</g>`;
  s += P(`M-20 ${HORIZ} Q300 ${HORIZ - 150} 620 ${HORIZ - 30} Q900 ${HORIZ - 170} 1250 ${HORIZ - 40} Q1600 ${HORIZ - 150} 1940 ${HORIZ - 20} L1940 ${HORIZ + 30} L-20 ${HORIZ + 30}Z`, '#A9D9A0');
  s += R(-20, HORIZ, 1960, 150, 0, LAGO);
  s += L(`M260 ${HORIZ + 50} q40 -16 80 0 M800 ${HORIZ + 36} q40 -16 80 0 M1300 ${HORIZ + 60} q40 -16 80 0 M1680 ${HORIZ + 40} q40 -16 80 0`, { color: '#FFFFFF', sw: o(1.2), opacity: 0.8 });
  s += P(`M-20 ${HORIZ + 120} Q480 ${HORIZ + 70} 960 ${HORIZ + 104} Q1480 ${HORIZ + 140} 1940 ${HORIZ + 90} L1940 1100 L-20 1100Z`, CORES.GRASS);
  s += tuft(640, 900) + tuft(1500, 880) + tuft(1000, 990);
  s += P('M-20 1030 Q520 990 1040 1026 Q1500 1056 1940 1016 L1940 1100 L-20 1100Z', CORES.GRASS_NEAR);
  s += flowers([[600, 1010, 1.1], [1640, 1000, 1.2], [1180, 1040, 1]]);
  return s;
}
/** Gente sentada ao longe, na beira do lago: só cabecinhas e roupas coloridas. */
function multidao(y = HORIZ + 150, x0 = 560, x1 = 1900) {
  const cores = ['#E25A52', '#4DA3FF', '#FFB23A', '#9B7EDE', '#5DBB7A', '#FF8FB1'];
  let s = '';
  for (let x = x0, i = 0; x < x1; x += 92, i++) {
    const yy = y + (i % 2 ? 14 : 0);
    s += P(`M${x - 34} ${yy + 60} C${x - 34} ${yy} ${x + 34} ${yy} ${x + 34} ${yy + 60}Z`, cores[i % cores.length]) + Ci(x, yy - 12, 24, i % 3 ? '#EDB98C' : '#D99D6E') + P(`M${x - 24} ${yy - 16} C${x - 24} ${yy - 48} ${x + 24} ${yy - 48} ${x + 24} ${yy - 16}Z`, i % 2 ? '#5A3A28' : '#FFF3D6');
  }
  return s;
}

/** Fundo das cenas de cards: o lago e o gramado, sem nada na frente dos cards. */
const fundoNeve = () => withOutline(TRACO, () => lagoCru({ sol: false })) + '<g id="neveF"></g>';
const flocos = () => '';

/** Desafio 1 — o que tem na cestinha? A cestinha grande: corpo (`cestoC`), paninho (`cestoT`) e os pães (`cestoB`). */
const CESTO = { x: 1120, base: 1010, s: 0.62 };
function cenaCesto() {
  const c = CESTO;
  let s = withOutline(TRACO, () => lagoCru());
  s += `<g id="cesto">` +
    `<g id="cestoB">${withOutline(TRACO, () => sobre(cestaDentro, c.x, c.base, c.s))}</g>` +
    `<g id="cestoC">${withOutline(TRACO, () => sobre(cestaCorpo, c.x, c.base, c.s))}</g>` +
    `<g id="cestoT">${withOutline(TRACO, () => sobre(paninho, c.x, c.base, c.s))}</g></g>`;
  return s;
}

/** Desafio 2 — Contar: cinco pães em fila sobre a toalha (`p1` a `p5`). */
const RENAS_X = [760, 940, 1120, 1300, 1480];
const PAO_Y = 930;
function cenaRenas() {
  let s = withOutline(TRACO, () => lagoCru({ sol: false }));
  s += withOutline(TRACO, () => P(`M640 ${PAO_Y - 40} L1600 ${PAO_Y - 40} L1680 ${PAO_Y + 60} L560 ${PAO_Y + 60}Z`, '#FFFFFF') + L(`M700 ${PAO_Y + 10} L1560 ${PAO_Y + 10}`, { color: PANO, sw: o(2), opacity: 0.8 }));
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(pao, x, PAO_Y + 6, 0.16))}</g>`;
  });
  return s;
}

/** Desafio 4 — Achar: o peixinho (`oculta`) com o rabinho aparecendo atrás da pedra (`arvoreEsc`). */
const ESCONDERIJO = { x: 1480, dx: 150, chao: 1010, s: 0.2, arvore: { x: 1470, y: 1030 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => lagoCru());
  s += withOutline(TRACO, () => sobre(cestinhaAberta, 760, 1000, 0.3));
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(peixinho, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${withOutline(TRACO, () => dn.pedraGrande(E_.arvore.x, E_.arvore.y, 0.62))}</g>`;
  return s;
}

/** Desafio 5 — Bater palmas: o menino (`sobe`) e Jesus, com a cestinha entre eles. */
function cenaPalmas() {
  let s = withOutline(TRACO, () => lagoCru());
  s += withOutline(TRACO, () => multidao());
  s += withOutline(TRACO, () => sobre(z.jesus, 1620, 1020, 0.5) + sobre(cestinhaAberta, 1380, 1020, 0.24));
  s += `<g id="sobe">${withOutline(TRACO, () => sobre(meninoFeliz, 1180, 1020, 0.36))}</g>`;
  return s;
}

/** Fundo dos reganchos. 0: o menino chega com a cestinha; 1: todo mundo comendo, com os cestos cheios. */
const fundoViagem = (passo) => () => {
  let s = withOutline(TRACO, () => lagoCru());
  if (passo === 0) {
    s += withOutline(TRACO, () => sobre(meninoDa, 1560, 1020, 0.4) + sobre(cestinhaTampada, 1760, 1020, 0.22));
    s += withOutline(TRACO, () => sobre(z.jesus, 300, 1020, 0.46));
  } else {
    s += withOutline(TRACO, () => multidao(HORIZ + 150, 40, 1900));
    s += withOutline(TRACO, () => sobre(cestoCheio, 250, 1040, 0.2) + sobre(cestoCheio, 440, 1050, 0.2) + sobre(cestoCheio, 1560, 1040, 0.2) + sobre(cestoCheio, 1750, 1050, 0.2));
  }
  return s;
};

/** Encerramento: Jesus e o menino (`o1`), os cestos cheios (`o2`) e a multidão ao fundo. */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => lagoCru());
  s += withOutline(TRACO, () => multidao());
  s += `<g id="o1">${withOutline(TRACO, () => sobre(z.jesus, 1010, 1010, 0.5) + sobre(meninoFeliz, 1290, 1010, 0.36))}</g>`;
  s += `<g id="o2">${withOutline(TRACO, () => sobre(cestoCheio, 1520, 1040, 0.2) + sobre(cestoCheio, 1690, 1050, 0.2) + sobre(cestoCheio, 760, 1050, 0.2))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  menino, meninoDa, meninoFeliz, pao, bola, peixinho, pedra, cestaCorpo, cestaDentro, paninho, cestinhaTampada, cestinhaAberta, cestoCheio, cestoVazio, pizza, mao, multidao, lagoCru,
  fundoNeve, flocos, fundoViagem, cenaCesto, CESTO, cenaAbertura, cenaAchar, cenaRenas, cenaPalmas, cenaEncerramento, ESCONDERIJO, RENAS_X, PAO_Y,
};
