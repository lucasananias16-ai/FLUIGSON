'use strict';
/**
 * Desenhos e cenários do Vídeo 37: o Bom Samaritano. A estrada de terra em
 * curva, a pousada de tardinha, o moço do dodói (machucado e de curativo), o
 * homem do burrinho, o homem de chapéu e o de capa, o curativo, a garrafa, o
 * coração e a oliveira. As cenas têm os mesmos nomes e `id` das dos outros
 * vídeos; `fundoNeve` é a estrada, de dia, e `fundoCalmo`, a pousada, de
 * tardinha.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, cloud, shadow } = require('../kit');
const { place, skyCloud, sun, TRACO } = require('./cenario');
const pessoas = require('./pessoas');
const objetos = require('./objetos');
const dn = require('./daniel');
const js = require('./jose');
const { tuti } = require('../tuti');

const LINE = '#3D2C4E';
const PELE = '#EDB98C';
const CEU_DIA = '#CDEBFF';
const CEU_TARDE = '#FFC98A';
const MORRO = '#D9C98A';
const MORRO_ESC = '#C4B06A';
const TERRA = '#E8D29C';
const CAMINHO = '#C9A46A';
const CAMINHO_ESC = '#B08A52';
const OLIVA = '#7FA35B';
const OLIVA_ESC = '#648A43';
const VERMELHO = '#E25A52';

// ------------------------------------------------------------ pessoas
const MOCO = { skin: PELE, skinShade: '#D99D6E', robe: '#4DA3FF', robeDark: '#2E86E6', sash: '#FFD23F', hem: 700, hair: 'curto', hairColor: '#5A3A28', hairShade: '#7A5540' };
/** Boquinha de choro por cima do sorriso (nas coordenadas da cabeça) e duas lágrimas. */
const choro = E(0, 92, 44, 24, PELE, { sw: 0 }) + L('M-24 102 Q0 80 24 102', { sw: o(0.9) }) + P('M-96 40 Q-110 74 -96 90 Q-82 74 -96 40Z', '#6FC3F2', { sw: o(0.5) }) + P('M96 40 Q110 74 96 90 Q82 74 96 40Z', '#6FC3F2', { sw: o(0.5) });
/** Onde fica o joelho machucado, nas coordenadas do boneco (prancheta 1000 x 1000). */
const JOELHO = { x: 449, y: 792 };
/** O curativo no joelho (nas coordenadas do boneco). */
const curativoJoelho = () => G(`translate(${JOELHO.x},${JOELHO.y}) rotate(-18)`, R(-58, -24, 116, 48, 22, '#F2C49B') + R(-20, -24, 40, 48, 6, '#FBE3C8') + L('M-40 -8 L-40 8 M40 -8 L40 8', { color: '#D99D6E', sw: o(0.7) }));
/** O moço machucado: chorando, com a mão no joelho. */
const mocoTriste = () => pessoas.person(Object.assign({}, MOCO, { hat: choro, armL: [330, 640], armR: [560, 700] }));
/** O moço já cuidado: sorrindo, de curativo no joelho. */
const mocoFeliz = () => pessoas.person(Object.assign({}, MOCO, { mouth: 'aberta', armR: [740, 430], front: curativoJoelho() }));
/** O homem do burrinho (o bom samaritano): véu listrado, túnica laranja. */
const samaritano = (over = {}) => pessoas.person(Object.assign({ robe: '#FF9F45', robeDark: '#E8822A', sash: '#3CC6B4', hair: 'veu', veil: '#FFF3D6', veilDark: '#EAD7A8', band: '#3CC6B4', beard: 'curta', hairColor: '#5A3A28', hairShade: '#7A5540', mouth: 'aberta' }, over));
const samaritanoAjuda = () => samaritano({ armR: [760, 600], armL: [300, 600] });
/** O homem de chapéu, que passa sem parar. */
const chapeuAlto = E(0, -120, 230, 50, '#8B5FD0') + P('M-120 -126 C-120 -300 120 -300 120 -126 Q0 -100 -120 -126Z', '#8B5FD0') + P('M-120 -150 Q0 -124 120 -150 L120 -126 Q0 -100 -120 -126Z', '#FFD23F', { sw: o(0.6) });
const homemChapeu = () => pessoas.person({ robe: '#8B5FD0', robeDark: '#6F45B5', sash: '#FFD23F', hair: 'curto', hairColor: '#3D2C4E', hairShade: '#5A4670', beard: 'media', hat: chapeuAlto, gaze: [0.8, -0.3] });
/** O homem de capa, que também passa sem parar. */
const homemCapa = () =>
  pessoas.person({ robe: '#5DBB7A', robeDark: '#3F9E60', sash: '#C98A4B', hair: 'curto', hairColor: '#7A4A2B', hairShade: '#5E3820', back: P('M398 484 C290 620 266 760 276 868 L724 868 C734 760 710 620 602 484Z', VERMELHO) + L('M330 700 L322 850 M670 700 L678 850', { color: '#C2443D', sw: o(0.7) }), gaze: [0.8, -0.3] });

// ------------------------------------------------------------ objetos
/** Curativo, de card. */
const curativo = () =>
  shadow(500, 860, 320) + G('rotate(-24 500 500)', R(120, 380, 760, 240, 110, '#F2C49B') + R(380, 380, 240, 240, 20, '#FBE3C8') + [[440, 450], [500, 450], [560, 450], [440, 550], [500, 550], [560, 550], [470, 500], [530, 500]].map(([x, y]) => Ci(x, y, 12, '#E8C8A4', { sw: 0 })).join('') + [[210, 450], [270, 550], [730, 450], [790, 550], [240, 500], [760, 500]].map(([x, y]) => Ci(x, y, 10, '#D99D6E', { sw: 0 })).join(''));
/** Garrafa de água, de barro, com rolha. */
const garrafa = () =>
  shadow(500, 900, 240) + R(450, 110, 100, 90, 24, '#A66A34') + P('M430 190 L570 190 L580 330 C700 420 720 600 700 740 C690 850 600 890 500 890 C400 890 310 850 300 740 C280 600 300 420 420 330Z', '#6FC3F2') +
  L('M330 620 Q500 680 670 620', { color: '#FFFFFF', sw: o(1.6) }) + P('M360 520 C360 460 400 400 440 380', 'none', {}) + L('M350 560 C350 470 390 410 440 380', { color: '#CFEBFF', sw: o(2) });
/** Coração vermelho. */
const coracao = () => shadow(500, 900, 260) + P('M500 860 C200 640 110 460 150 320 C190 180 380 150 500 300 C620 150 810 180 850 320 C890 460 800 640 500 860Z', VERMELHO) + L('M250 360 C260 290 310 250 370 250', { color: '#FF9D96', sw: o(2.4) });
/** "Ajudar": o homem do burrinho dá a mão para o moço, com um coraçãozinho. */
const ajudar = () =>
  G('translate(-40,170) scale(0.72)', withOutline(o(1 / 0.72), samaritanoAjuda)) + G('translate(380,230) scale(0.66)', withOutline(o(1 / 0.66), mocoFeliz)) +
  G('translate(400,60) scale(0.2)', withOutline(o(1 / 0.2), () => P('M500 860 C200 640 110 460 150 320 C190 180 380 150 500 300 C620 150 810 180 850 320 C890 460 800 640 500 860Z', VERMELHO)));
/** Oliveira: tronco torto e copa em três bolas; (cx, base) é o pé. */
const oliveira = (cx, base, s = 1) =>
  G(`translate(${cx},${base}) scale(${s})`, withOutline(o(1 / s), () => tube('M0 0 C-30 -90 40 -150 0 -260', 70, '#8F6A45') + tube('M0 -200 C60 -240 90 -280 110 -330', 34, '#8F6A45') + cloud([[-150, -330, 110], [0, -400, 140], [150, -330, 110], [-60, -280, 110], [80, -270, 100]], { fill: OLIVA, shade: OLIVA_ESC, sx: -7, sy: -10 })));
/** As duas pedras do "qual é a maior?" e a estrela do contar vêm de outros vídeos. */
const pedra = dn.pedra;
const estrela = objetos.estrela;
const burrinho = js.burrinho;

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const HORIZ = 700;
/** Os morros secos e o chão, comuns à estrada e à pousada. */
const morros = () =>
  P(`M-20 ${HORIZ} Q260 ${HORIZ - 210} 640 ${HORIZ - 50} Q1000 ${HORIZ - 230} 1400 ${HORIZ - 60} Q1700 ${HORIZ - 170} 1940 ${HORIZ - 40} L1940 ${HORIZ + 40} L-20 ${HORIZ + 40}Z`, MORRO) +
  P(`M-20 ${HORIZ} Q480 ${HORIZ - 40} 960 ${HORIZ - 10} Q1480 ${HORIZ + 20} 1940 ${HORIZ - 20} L1940 1100 L-20 1100Z`, TERRA);
/** O caminho de terra, em curva, que vem do fundo até a frente. */
const caminho = () =>
  P(`M1500 ${HORIZ - 6} C1300 ${HORIZ + 60} 700 ${HORIZ + 80} 620 ${HORIZ + 170} C540 ${HORIZ + 260} 1500 ${HORIZ + 240} 1700 1100 L560 1100 C700 ${HORIZ + 330} 260 ${HORIZ + 280} 380 ${HORIZ + 150} C460 ${HORIZ + 60} 1200 ${HORIZ + 40} 1420 ${HORIZ - 8}Z`, CAMINHO) +
  [[900, 880], [1250, 990], [700, 1020]].map(([x, y]) => E(x, y, 22, 9, CAMINHO_ESC, { sw: o(0.6) })).join('');
/** A estrada, de dia. */
function estradaCru({ sol = true, arvores = true, comCaminho = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CEU_DIA, { sw: 0 });
  if (sol) s += `<g id="sol">${sun(1680, 320, 70)}</g>`;
  s += `<g id="nv1">${skyCloud(230, 270, 0.8)}</g><g id="nv2">${skyCloud(1150, 250, 0.7)}</g>`;
  s += morros();
  if (comCaminho) s += caminho();
  if (arvores) s += oliveira(1760, HORIZ + 40, 0.6) + oliveira(700, HORIZ - 10, 0.36); // nada atrás da Tuti, que fica à esquerda
  return s;
}
/** A pousada; (cx, base) é o meio do pé. As janelas ficam acesas. */
const pousada = (cx, base, s = 1) =>
  G(`translate(${cx},${base}) scale(${s})`, withOutline(o(1 / s), () =>
    R(-260, -330, 520, 330, 14, '#FBEBC8') + P('M-300 -320 L0 -470 L300 -320Z', '#C2703E') + R(-300, -340, 600, 34, 12, '#A65A2E') +
    P('M-60 0 L-60 -150 Q0 -210 60 -150 L60 0Z', '#8F5A2E') + R(-200, -250, 90, 100, 14, '#FFE27A') + R(110, -250, 90, 100, 14, '#FFE27A') + L('M-155 -250 L-155 -150 M-200 -200 L-110 -200 M155 -250 L155 -150 M110 -200 L200 -200', { sw: o(0.8) })
  ));
/** A pousada, de tardinha: céu alaranjado e o sol baixo. */
function tardeCru({ casa = true, sol = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CEU_TARDE, { sw: 0 }) + R(0, 0, 1920, 330, 0, '#F9A8A0', { sw: 0, opacity: 0.55 });
  if (sol) s += `<g id="sol">${sun(760, HORIZ - 150, 90)}</g>`;
  s += `<g id="nv1">${skyCloud(900, 280, 0.6)}</g><g id="nv2">${skyCloud(1560, 300, 0.7)}</g>`;
  s += morros();
  if (casa) s += pousada(1560, HORIZ + 60, 0.8) + oliveira(1180, HORIZ + 40, 0.5);
  return s;
}
/** Fundo das cenas de cards na estrada. */
const fundoNeve = () => withOutline(TRACO, () => estradaCru({ sol: false, arvores: false, comCaminho: false })) + '<g id="neveF"></g>';
/** Fundo das cenas de cards na pousada, de tardinha. */
const fundoCalmo = () => withOutline(TRACO, () => tardeCru({ casa: false, sol: false })) + '<g id="neveF"></g>';
const flocos = () => '';

/**
 * Desafio 1 — o que falta? O moço machucado, grande, no meio da estrada. O
 * dodói (`dodoi`) pisca no joelho; na resposta as cenas mostram o curativo
 * (`cestoB`) e trocam o moço triste (`mocoT`) pelo feliz (`mocoF`).
 */
const CESTO = { x: 1130, base: 1010, s: 0.62 };
const JOELHO_TELA = { x: CESTO.x + (JOELHO.x - 500) * CESTO.s, y: CESTO.base - (900 - JOELHO.y) * CESTO.s };
const dodoiSvg = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${VERMELHO}" opacity="0.85"/><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="none" stroke="${VERMELHO}" stroke-width="${r * 0.3}" opacity="0.5"/>` +
  [0, 72, 144, 216, 288].map((a) => `<path d="M${x + Math.cos((a * Math.PI) / 180) * r * 2.2} ${y + Math.sin((a * Math.PI) / 180) * r * 2.2} l${Math.cos((a * Math.PI) / 180) * r * 0.9} ${Math.sin((a * Math.PI) / 180) * r * 0.9}" stroke="${VERMELHO}" stroke-width="${r * 0.3}" stroke-linecap="round"/>`).join('');
function cenaCesto() {
  const c = CESTO;
  let s = withOutline(TRACO, () => estradaCru());
  s += withOutline(TRACO, () => sobre(pedra, 820, 1010, 0.24));
  s += `<g id="mocoT">${withOutline(TRACO, () => sobre(mocoTriste, c.x, c.base, c.s))}</g>`;
  s += `<g id="mocoF" style="opacity:0">${withOutline(TRACO, () => sobre(() => pessoas.person(Object.assign({}, MOCO, { mouth: 'aberta', armR: [740, 430] })), c.x, c.base, c.s))}</g>`;
  s += `<g id="dodoi">${dodoiSvg(JOELHO_TELA.x, JOELHO_TELA.y, 26)}</g>`;
  s += `<g id="cestoB" style="opacity:0">${withOutline(TRACO, () => G(`translate(${c.x - 500 * c.s},${c.base - 900 * c.s}) scale(${c.s})`, withOutline(TRACO / c.s, curativoJoelho)))}</g>`;
  return s;
}

/** Desafio 2 — Comparar: a pedrinha (`ov`, à esquerda) e a pedrona (`ca`, à direita). */
const CHAO = 985;
const PEQUENO = { x: 860, s: 0.4 };
const GRANDE = { x: 1400, s: 1.0 };
function cenaComparar() {
  let s = withOutline(TRACO, () => estradaCru({ arvores: false }));
  s += `<g id="ov">${withOutline(TRACO, () => sobre(pedra, PEQUENO.x, CHAO + 30 * PEQUENO.s, PEQUENO.s))}</g>`;
  s += `<g id="ca">${withOutline(TRACO, () => sobre(pedra, GRANDE.x, CHAO + 30 * GRANDE.s, GRANDE.s))}</g>`;
  return s;
}

/** Desafio 7 — Assoprar: o moço com o dodói (`dodoi`), que as cenas vão apagando a cada sopro, e o homem do burrinho. */
const SOPRO = { x: 1150, base: 1010, s: 0.56 };
const JOELHO_SOPRO = { x: SOPRO.x + (JOELHO.x - 500) * SOPRO.s, y: SOPRO.base - (900 - JOELHO.y) * SOPRO.s };
function cenaSopro() {
  const c = SOPRO;
  let s = withOutline(TRACO, () => estradaCru());
  s += withOutline(TRACO, () => sobre(burrinho, 1700, 1010, 0.3) + sobre(samaritano, 1470, 1010, 0.5));
  s += withOutline(TRACO, () => sobre(() => pessoas.person(Object.assign({}, MOCO, { armL: [330, 640], armR: [640, 690] })), c.x, c.base, c.s));
  s += `<g id="dodoi">${dodoiSvg(JOELHO_SOPRO.x, JOELHO_SOPRO.y, 24)}</g>`;
  return s;
}

/** Desafio 8 — Achar: o burrinho (`oculta`) com as orelhas aparecendo atrás da oliveira (`arvoreEsc`). */
const ESCONDERIJO = { x: 1440, dx: 50, chao: 1010, s: 0.3, arvore: { x: 1440, y: 1030 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => estradaCru({ arvores: false }));
  s += oliveira(720, HORIZ - 10, 0.36);
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(burrinho, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  // a árvore e, na frente dela, uma moita que cobre o corpo do burrinho: só as orelhas ficam de fora
  s += `<g id="arvoreEsc">${oliveira(E_.arvore.x - 120, E_.arvore.y, 1.15)}${withOutline(TRACO, () => cloud([[E_.x - 170, 960, 90], [E_.x - 40, 930, 110], [E_.x + 110, 940, 100], [E_.x + 230, 970, 80], [E_.x + 30, 990, 90]], { fill: OLIVA, shade: OLIVA_ESC, sx: -7, sy: -10 }))}</g>`;
  return s;
}

/** Desafio 10 — Contar: seis estrelas no céu da pousada (`p1` a `p6`). */
const RENAS_X = [640, 830, 1020, 1210, 1400, 1590];
const ESTRELA_Y = [330, 250, 340, 260, 330, 250];
function cenaRenas() {
  let s = R(0, 0, 1920, 1080, 0, '#5C5A9E', { sw: 0 }) + R(0, 480, 1920, 300, 0, '#F9A8A0', { sw: 0, opacity: 0.35 });
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(estrela, x, ESTRELA_Y[i] + 60, 0.14))}</g>`;
  });
  s += withOutline(TRACO, () => P(`M-20 ${HORIZ} Q260 ${HORIZ - 210} 640 ${HORIZ - 50} Q1000 ${HORIZ - 230} 1400 ${HORIZ - 60} Q1700 ${HORIZ - 170} 1940 ${HORIZ - 40} L1940 ${HORIZ + 40} L-20 ${HORIZ + 40}Z`, '#8E86B8') + P(`M-20 ${HORIZ} Q480 ${HORIZ - 40} 960 ${HORIZ - 10} Q1480 ${HORIZ + 20} 1940 ${HORIZ - 20} L1940 1100 L-20 1100Z`, '#B9A888'));
  s += pousada(1560, 1000, 0.9);
  s += withOutline(TRACO, () => sobre(burrinho, 1150, 1020, 0.26));
  return s;
}

/**
 * Fundo dos reganchos. 0: o moço machucado, sozinho na estrada; 1: o homem do
 * burrinho chega e cuida; 2: o moço em cima do burrinho, a caminho; 3: a
 * pousada, de tardinha.
 */
const fundoViagem = (passo) => () => {
  if (passo === 3) return withOutline(TRACO, () => tardeCru()) + withOutline(TRACO, () => sobre(mocoFeliz, 300, 1030, 0.4));
  let s = withOutline(TRACO, () => estradaCru());
  if (passo === 0) s += withOutline(TRACO, () => sobre(mocoTriste, 1520, 1030, 0.42));
  else if (passo === 1) s += withOutline(TRACO, () => sobre(mocoTriste, 1480, 1030, 0.4) + sobre(samaritanoAjuda, 1680, 1030, 0.44) + sobre(burrinho, 290, 1030, 0.34));
  else s += withOutline(TRACO, () => sobre(mocoFeliz, 1500, 900, 0.3) + sobre(burrinho, 1520, 1040, 0.44) + sobre(samaritano, 300, 1030, 0.44));
  return s;
};

/** Encerramento: na pousada, de tardinha, o moço de curativo e o homem do burrinho (`o1`) e o burrinho (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => tardeCru());
  s += `<g id="o2">${withOutline(TRACO, () => sobre(burrinho, 780, 1030, 0.34))}</g>`;
  s += `<g id="o1">${withOutline(TRACO, () => sobre(mocoFeliz, 1040, 1010, 0.44) + sobre(samaritano, 1270, 1010, 0.48))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  mocoTriste, mocoFeliz, samaritano, samaritanoAjuda, homemChapeu, homemCapa, curativo, curativoJoelho, garrafa, coracao, ajudar, oliveira, pedra, estrela, burrinho, pousada, estradaCru, tardeCru, dodoiSvg,
  fundoNeve, fundoCalmo, flocos, fundoViagem, cenaCesto, CESTO, JOELHO_TELA, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaSopro, SOPRO, JOELHO_SOPRO, cenaEncerramento,
  ESCONDERIJO, RENAS_X, ESTRELA_Y, CHAO, GRANDE, PEQUENO,
};
