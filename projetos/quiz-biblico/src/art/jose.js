'use strict';
/**
 * Desenhos e cenários do Vídeo 36: José e a túnica colorida. A túnica (branca,
 * com as cinco faixas que se pintam, colorida e marrom), o José menino e
 * adulto, o papai Jacó, os irmãos, o trigo, o saco de trigo, o burrinho, a
 * casa com as tendas e o Egito com as pirâmides. As cenas têm os mesmos nomes
 * e `id` das dos outros vídeos; `fundoNeve` é a casa do José e `fundoCalmo`,
 * o Egito.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, clipD, shadow } = require('../kit');
const { place, skyCloud, sun, tuft, flowers, TRACO, CORES } = require('./cenario');
const pessoas = require('./pessoas');
const reis = require('./reis');
const animais = require('./animais');
const { tuti } = require('../tuti');

const LINE = '#3D2C4E';
const CORES_TUNICA = ['#E25A52', '#FFD23F', '#5DBB7A', '#4DA3FF', '#9B7EDE']; // vermelha, amarela, verde, azul e roxa
const AREIA = '#F3DFA8';
const AREIA_ESC = '#E3C680';
const TRIGO = '#F2C24A';
const TRIGO_ESC = '#D9A02E';
const SACO = '#D9B98A';
const SACO_ESC = '#B8935E';

// ------------------------------------------------------------ a túnica (prancheta 1000 x 1000)
const TUNICA_D = 'M370 130 Q500 210 630 130 L910 400 L800 500 L690 400 L770 880 Q500 930 230 880 L310 400 L200 500 L90 400Z'; // comprida, de mangas largas
const FAIXA_Y = [120, 290, 440, 590, 740, 940]; // os limites das cinco faixas
/** Uma faixa da túnica (0 a 4), já recortada no formato dela. */
const faixa = (i, cor) => clipD(TUNICA_D, R(60, FAIXA_Y[i], 880, FAIXA_Y[i + 1] - FAIXA_Y[i] + 2, 0, cor, { sw: 0 }));
/** O contorno e a gola, por cima das faixas. */
const tunicaTraco = () => L(TUNICA_D, { sw: o(1) }) + L('M420 162 Q500 250 580 162', { sw: o(0.9) });
/** A túnica com as faixas das cores dadas (`null` deixa a faixa branca). */
const tunica = (cores) => shadow(500, 900, 300) + P(TUNICA_D, '#FFFFFF') + cores.map((c, i) => (c ? faixa(i, c) : '')).join('') + tunicaTraco();
const tunicaColorida = () => tunica(CORES_TUNICA);
const tunicaBranca = () => tunica([null, null, null, null, null]);
/** A túnica simples dos irmãos, marrom. */
const tunicaMarrom = () => shadow(500, 900, 300) + P(TUNICA_D, '#C98A4B') + clipD(TUNICA_D, R(60, 790, 880, 160, 0, '#A66A34', { sw: 0 })) + tunicaTraco();

// ------------------------------------------------------------ pessoas
const ROUPA_D = 'M408 476 Q500 452 592 476 L668 848 Q500 884 332 848Z'; // a roupa do boneco (ver pessoas.person)
/** As cinco faixas coloridas por cima da roupa do boneco. */
const faixasRoupa = () => clipD(ROUPA_D, CORES_TUNICA.map((c, i) => R(300, 470 + i * 84, 400, 86, 0, c, { sw: 0 })).join('')) + L(ROUPA_D);
const JOSE = { skin: '#EDB98C', skinShade: '#D99D6E', robe: '#E25A52', robeDark: '#C2443D', sash: null, hair: 'cachos', hairColor: '#5A3A28', hairShade: '#7A5540' };
/** José menino, de túnica colorida. */
const jose = (over = {}) => pessoas.person(Object.assign({}, JOSE, { mouth: 'aberta', behind: faixasRoupa() }, over));
const joseAcena = () => jose({ armR: [740, 430] });
const joseBracos = () => jose({ armL: [300, 330], armR: [700, 330] });
/** O papai Jacó: velhinho de barba branca e roupa verde. */
const papai = (over = {}) => pessoas.person(Object.assign({ robe: '#7FA35B', robeDark: '#648A43', sash: '#C98A4B', hair: 'lados', beard: 'longa', brow: 'branca', happy: true }, over));
const papaiAbraca = () => papai({ armL: [300, 520], armR: [700, 520] });
/** Um irmão do José: túnica marrom e barba curta. */
const irmao = (over = {}) => pessoas.person(Object.assign({ robe: '#C98A4B', robeDark: '#A66A34', sash: '#5A3A28', hair: 'curto', hairColor: '#4A2E1F', hairShade: '#6A4632', beard: 'curta' }, over));
const irmao2 = () => irmao({ robe: '#8AA5C9', robeDark: '#6E89AE', hairColor: '#7A4A2B', beard: null });

// ------------------------------------------------------------ objetos e bichos
/** Feixe de trigo amarrado. */
const trigo = () =>
  shadow(500, 900, 240) +
  [-150, -75, 0, 75, 150].map((dx, i) => {
    const x = 500 + dx;
    const topo = 190 + Math.abs(dx) * 0.5;
    let s = tube(`M${500 + dx * 0.35} 860 Q${x} 600 ${x} ${topo + 150}`, 22, TRIGO_ESC);
    for (let k = 0; k < 4; k++) s += E(x - 28, topo + 20 + k * 44, 30, 20, TRIGO, { rot: -35 }) + E(x + 28, topo + 20 + k * 44, 30, 20, TRIGO, { rot: 35 });
    return s + E(x, topo - 14, 22, 32, TRIGO) + (i === 2 ? '' : '');
  }).join('') +
  R(400, 640, 200, 60, 26, '#E25A52');
/** Saco de trigo, amarrado em cima, com uns grãos aparecendo. */
const saco = () =>
  shadow(500, 900, 320) +
  P('M400 250 C430 300 570 300 600 250 C660 250 640 330 600 350 C760 470 800 700 720 840 C680 900 320 900 280 840 C200 700 240 470 400 350 C360 330 340 250 400 250Z', SACO) +
  P('M280 760 C380 860 620 860 720 760 C720 800 700 840 680 860 C600 900 400 900 320 860 C300 840 280 800 280 760Z', SACO_ESC, { sw: 0 }) +
  R(380, 318, 240, 50, 22, '#E25A52') +
  [[440, 560], [500, 520], [560, 560], [470, 620], [530, 620]].map(([x, y]) => E(x, y, 22, 34, TRIGO, { sw: o(0.7) })).join('');
/** Burrinho cinza, de lado, olhando para a direita. */
const burrinho = () =>
  shadow(500, 900, 320) +
  tube('M230 540 C180 580 180 680 200 740', 24, '#8E8AA6') + Ci(200, 760, 26, LINE) +
  R(270, 650, 70, 240, 30, '#A9A5BF') + R(360, 650, 70, 240, 30, '#8E8AA6') + R(560, 650, 70, 240, 30, '#8E8AA6') + R(650, 650, 70, 240, 30, '#A9A5BF') +
  [270, 360, 560, 650].map((x) => R(x - 4, 850, 78, 46, 14, LINE)).join('') +
  E(490, 580, 280, 150, '#A9A5BF') + E(490, 650, 200, 70, '#E3DDF2', { sw: 0 }) +
  P('M690 250 L660 90 L740 200Z', '#A9A5BF') + P('M790 250 L830 90 L750 200Z', '#A9A5BF') + P('M700 220 L684 140 L724 196Z', '#FF9DB0', { sw: 0 }) + P('M780 220 L808 140 L764 196Z', '#FF9DB0', { sw: 0 }) +
  P('M650 520 C640 380 680 260 760 240 C840 240 880 320 880 400 C880 480 840 520 800 520 C780 560 720 580 650 520Z', '#A9A5BF') +
  E(830, 440, 70, 60, '#E3DDF2') + E(810, 440, 9, 14, LINE, { sw: 0 }) + E(850, 440, 9, 14, LINE, { sw: 0 }) +
  Ci(740, 340, 22, LINE, { sw: 0 }) + Ci(734, 332, 7, '#FFFFFF', { sw: 0 }) + L('M790 490 Q830 510 866 488', { sw: o(1) });
/** Pincel com tinta na ponta (para a miniatura). */
const pincel = (cor) => R(450, 120, 100, 420, 40, '#C98A4B') + R(430, 500, 140, 90, 16, '#B8B5C6') + P('M430 590 L570 590 C580 700 540 800 500 860 C460 800 420 700 430 590Z', cor);

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const HORIZ = 700;
/** Uma tenda listrada; (cx, base) é o meio do pé. */
const tenda = (cx, base, s, cor) =>
  G(`translate(${cx},${base}) scale(${s})`, withOutline(o(1 / s), () => P('M-260 0 L0 -330 L260 0Z', cor) + P('M-60 0 L0 -200 L60 0Z', '#5A3A28') + L('M-130 0 L-40 -280 M130 0 L40 -280', { color: '#FFFFFF', sw: o(1.6), opacity: 0.8 }) + R(-8, -380, 16, 60, 6, '#8F5A2E') + P('M8 -380 L70 -360 L8 -340Z', '#E25A52')));
/** A casa do José: céu, morros verdes, tendas ao longe e gramado. */
function casaCru({ sol = true, tendas = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  if (sol) s += `<g id="sol">${sun(1680, 320, 70)}</g>`;
  s += `<g id="nv1">${skyCloud(220, 270, 0.8)}</g><g id="nv2">${skyCloud(1180, 250, 0.7)}</g>`;
  s += P(`M-20 ${HORIZ} Q260 ${HORIZ - 200} 640 ${HORIZ - 50} Q1000 ${HORIZ - 220} 1400 ${HORIZ - 60} Q1700 ${HORIZ - 160} 1940 ${HORIZ - 40} L1940 ${HORIZ + 40} L-20 ${HORIZ + 40}Z`, '#A9D9A0');
  if (tendas) s += tenda(1560, HORIZ + 20, 0.6, '#FFB23A') + tenda(1800, HORIZ + 30, 0.5, '#4DA3FF') + tenda(700, HORIZ + 10, 0.42, '#FF8FB1');
  s += P(`M-20 ${HORIZ} Q480 ${HORIZ - 40} 960 ${HORIZ - 10} Q1480 ${HORIZ + 20} 1940 ${HORIZ - 20} L1940 1100 L-20 1100Z`, CORES.GRASS);
  s += tuft(640, 920) + tuft(1500, 900) + tuft(1020, 1000);
  s += P('M-20 1030 Q520 990 1040 1026 Q1500 1056 1940 1016 L1940 1100 L-20 1100Z', CORES.GRASS_NEAR);
  s += flowers([[620, 1010, 1.1], [1700, 1000, 1.2], [1200, 1040, 1]]);
  return s;
}
/** Uma pirâmide; (cx, base) é o meio do pé. */
const piramide = (cx, base, larg) => P(`M${cx - larg / 2} ${base} L${cx} ${base - larg * 0.72} L${cx + larg / 2} ${base}Z`, '#EBCB7A') + P(`M${cx} ${base - larg * 0.72} L${cx + larg / 2} ${base} L${cx + larg * 0.12} ${base}Z`, '#D9B25A', { sw: 0 }) + L(`M${cx - larg / 2} ${base} L${cx} ${base - larg * 0.72} L${cx + larg / 2} ${base}`);
/** O Egito: céu quente, pirâmides ao longe e areia. */
function egitoCru({ sol = true, piramides = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, '#FFE9B8', { sw: 0 });
  if (sol) s += `<g id="sol">${sun(300, 320, 80)}</g>`;
  s += `<g id="nv1">${skyCloud(900, 260, 0.6)}</g><g id="nv2">${skyCloud(1500, 290, 0.7)}</g>`;
  if (piramides) s += piramide(1500, HORIZ + 10, 520) + piramide(1150, HORIZ + 10, 300) + piramide(1800, HORIZ + 10, 260);
  s += P(`M-20 ${HORIZ} Q480 ${HORIZ - 30} 960 ${HORIZ - 6} Q1480 ${HORIZ + 20} 1940 ${HORIZ - 20} L1940 1100 L-20 1100Z`, AREIA);
  s += P('M-20 1010 Q520 970 1040 1006 Q1500 1036 1940 996 L1940 1100 L-20 1100Z', AREIA_ESC);
  s += [[660, 900], [1160, 960], [1700, 900], [920, 820]].map(([x, y]) => E(x, y, 26, 10, AREIA_ESC, { sw: o(0.6) })).join('');
  return s;
}
/** Fundo das cenas de cards na casa do José. */
const fundoNeve = () => withOutline(TRACO, () => casaCru({ sol: false, tendas: false })) + '<g id="neveF"></g>';
/** Fundo das cenas de cards no Egito. */
const fundoCalmo = () => withOutline(TRACO, () => egitoCru({ sol: false })) + '<g id="neveF"></g>';
const flocos = () => '';

/**
 * Desafio 1 — Contar as cores: a túnica grande, branca, com cada faixa num
 * grupo (`p1` a `p5`) que as cenas pintam quando a faixa é contada.
 */
const TUNICA = { x: 1130, base: 1010, s: 0.74 };
const FAIXAS_Y = [0, 1, 2, 3, 4].map((i) => TUNICA.base - (900 - (FAIXA_Y[i] + FAIXA_Y[i + 1]) / 2) * TUNICA.s); // o meio de cada faixa, na tela
function cenaTunica() {
  const t = TUNICA;
  let s = withOutline(TRACO, () => casaCru({ tendas: false }));
  s += withOutline(TRACO, () => sobre(() => shadow(500, 900, 300) + P(TUNICA_D, '#FFFFFF'), t.x, t.base, t.s));
  CORES_TUNICA.forEach((c, i) => {
    s += `<g id="p${i + 1}" style="opacity:0">${sobre(() => faixa(i, c), t.x, t.base, t.s)}</g>`;
  });
  s += withOutline(TRACO, () => sobre(tunicaTraco, t.x, t.base, t.s));
  return s;
}

/** Desafio 5 — Achar: o José (`oculta`) espia de trás da palmeira (`arvoreEsc`), no Egito. */
const ESCONDERIJO = { x: 1440, dx: 80, chao: 1010, s: 0.34, arvore: { x: 1440, y: 1030 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => egitoCru());
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(jose, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${reis.palmeira(E_.arvore.x, E_.arvore.y, 1.15)}${withOutline(TRACO, () => E(E_.arvore.x + 80, E_.arvore.y - 90, 170, 110, '#3F9E60') + E(E_.arvore.x - 40, E_.arvore.y - 40, 170, 60, '#5DBB7A'))}</g>`;
  return s;
}

/** Desafio 7 — Levantar: o José adulto e o saco de trigo (`sobe`), que as cenas levantam. */
const LEVANTA = { x: 1240, chao: 1000, s: 0.3, altura: 130 };
function cenaLevantar() {
  const v = LEVANTA;
  let s = withOutline(TRACO, () => egitoCru());
  s += withOutline(TRACO, () => sobre(saco, 1560, 1010, 0.24) + sobre(saco, 1700, 1020, 0.28) + sobre(saco, 1630, 900, 0.22));
  s += withOutline(TRACO, () => sobre(joseBracos, v.x, v.chao, 0.4));
  s += `<g id="sobe">${withOutline(TRACO, () => sobre(saco, v.x, v.chao - 300, v.s))}</g>`;
  return s;
}

/** Desafio 10 — Comparar: o saco grande (`ca`, à esquerda) e o saquinho (`ov`, à direita). */
const CHAO = 985;
const GRANDE = { x: 900, s: 0.56 };
const PEQUENO = { x: 1460, s: 0.26 };
function cenaComparar() {
  let s = withOutline(TRACO, () => egitoCru());
  s += `<g id="ca">${withOutline(TRACO, () => sobre(saco, GRANDE.x, CHAO, GRANDE.s))}</g>`;
  s += `<g id="ov">${withOutline(TRACO, () => sobre(saco, PEQUENO.x, CHAO, PEQUENO.s))}</g>`;
  return s;
}

/**
 * Fundo dos reganchos. 0: o José de túnica nova, em casa, com o papai; 1: a
 * viagem (o camelo indo para as pirâmides); 2: o José no Egito, com os sacos
 * de trigo; 3: os irmãos chegando.
 */
const fundoViagem = (passo) => () => {
  if (passo === 0) return withOutline(TRACO, () => casaCru()) + withOutline(TRACO, () => sobre(joseAcena, 1500, 1030, 0.4) + sobre(papai, 300, 1030, 0.44));
  let s = withOutline(TRACO, () => egitoCru());
  if (passo === 1) s += withOutline(TRACO, () => sobre(animais.camelo, 1560, 1040, 0.36) + sobre(jose, 300, 1030, 0.34));
  else if (passo === 2) s += withOutline(TRACO, () => sobre(saco, 240, 1030, 0.26) + sobre(saco, 400, 1040, 0.3) + sobre(saco, 1540, 1030, 0.28) + sobre(saco, 1700, 1040, 0.24));
  else s += withOutline(TRACO, () => sobre(irmao, 250, 1030, 0.36) + sobre(irmao2, 410, 1040, 0.34) + sobre(burrinho, 1580, 1040, 0.34));
  return s;
};

/** Encerramento: o José abraça o papai (`o1`), com os irmãos e os sacos de trigo (`o2`), no Egito. */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => egitoCru());
  s += `<g id="o2">${withOutline(TRACO, () => sobre(irmao, 1560, 1020, 0.38) + sobre(irmao2, 1720, 1030, 0.36) + sobre(saco, 700, 1040, 0.22))}</g>`;
  s += `<g id="o1">${withOutline(TRACO, () => sobre(papaiAbraca, 1000, 1010, 0.46) + sobre(joseAcena, 1220, 1010, 0.42))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  CORES_TUNICA, tunica, tunicaColorida, tunicaBranca, tunicaMarrom, jose, joseAcena, joseBracos, papai, papaiAbraca, irmao, irmao2, trigo, saco, burrinho, pincel, tenda, piramide, casaCru, egitoCru,
  fundoNeve, fundoCalmo, flocos, fundoViagem, cenaTunica, TUNICA, FAIXAS_Y, cenaAbertura, cenaAchar, cenaLevantar, cenaComparar, cenaEncerramento, ESCONDERIJO, CHAO, GRANDE, PEQUENO, LEVANTA,
};
