'use strict';
/**
 * Desenhos e cenários do Vídeo 32: Zaqueu na árvore. A ruazinha da cidade, a
 * figueira, o Zaqueu (espiando, de braços para cima, emburrado e feliz), o
 * homem alto, Jesus, a menina, a vovó, o cachorro, o gato, a galinha, o figo,
 * a folha, a moeda, o pão, a jarra, a uva, o chinelo e os três cartões das
 * moedas. As cenas têm os mesmos nomes e `id` das dos outros vídeos.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, cloud, shadow } = require('../kit');
const { place, skyCloud, TRACO, CORES } = require('./cenario');
const pessoas = require('./pessoas');
const { tuti } = require('../tuti');

const AREIA = '#F3DFA8';
const AREIA_ESC = '#E3C680';
const CASA = '#FBEBC8';
const CASA_ESC = '#EBCF9A';
const TRONCO = '#A66A34';
const FOLHA = '#5DBB7A';
const FOLHA_ESC = '#3F9E60';
const OURO = '#FFD23F';
const OURO_ESC = '#E0A93F';
const ROXO = '#8B4FB0';

// ------------------------------------------------------------ pessoas
const ZAQ = { skin: '#F2C49B', skinShade: '#DFA57A', robe: '#B455C8', robeDark: '#9440A8', sash: OURO, hem: 800, hair: 'curto', hairColor: '#4A2E1F', hairShade: '#6A4632', beard: 'curta' };
/** Zaqueu: baixinho, de roupa roxa com faixa dourada, cabelo e barba escuros. */
const zaqueu = (over = {}) => pessoas.person(Object.assign({}, ZAQ, { mouth: 'aberta' }, over));
/** Zaqueu de braços esticados para cima. */
const zaqueuBracos = () => zaqueu({ armL: [300, 330], armR: [700, 330] });
/** Zaqueu olhando para baixo, de dentro da árvore. */
const zaqueuEspia = () => zaqueu({ mouth: 'sorriso', gaze: [-0.6, 0.5] });
/** Zaqueu acenando. */
const zaqueuAcena = () => zaqueu({ armR: [740, 430] });
/** Zaqueu emburrado (só existe na brincadeira do último desafio): sobrancelha brava, boca para baixo e braços cruzados. */
const zaqueuBravo = () =>
  zaqueu({
    mouth: 'sorriso',
    brow: 'seria',
    armL: [560, 660],
    armR: [440, 660],
    hat: E(0, 92, 44, 24, ZAQ.skin, { sw: 0 }) + L('M-26 102 Q0 78 26 102', { sw: o(0.9) }),
  });
/** Zaqueu oferecendo uma moeda. */
const zaqueuDa = () => zaqueu({ armR: [760, 560] });

/** O homem alto da multidão. */
const homemAlto = (over = {}) =>
  pessoas.person(Object.assign({ robe: '#4DA3FF', robeDark: '#2E86E6', sash: '#C98A4B', hair: 'veu', veil: '#FFF3D6', veilDark: '#EAD7A8', band: '#E25A52', beard: 'media', hairColor: '#5A3A28', hairShade: '#7A5540' }, over));
/** Jesus: túnica clara, faixa vermelha, cabelo comprido e barba castanhos. */
const CABELO_J = '#7A4A2B';
const jesus = (over = {}) =>
  pessoas.person(
    Object.assign(
      {
        robe: '#FFFFFF',
        robeDark: '#E3DDF2',
        sash: '#E25A52',
        hair: 'curto',
        hairColor: CABELO_J,
        hairShade: '#5E3820',
        beard: 'media',
        back: P('M330 300 C300 420 320 520 380 560 L620 560 C680 520 700 420 670 300Z', CABELO_J),
        armR: [700, 600],
        armL: [300, 600],
      },
      over
    )
  );
/** Jesus olhando para cima e chamando com a mão. */
const jesusChama = () => jesus({ armR: [740, 400], gaze: [0.5, -0.9], mouth: 'aberta' });
/** A menina: cachos e vestido amarelo. */
const menina = () => pessoas.marta({ robe: '#FFC83D', robeDark: '#F0A81E', sash: '#FF8FB1', hat: '' });
/** A vovó: véu lilás e sobrancelhas brancas. */
const vovo = () => pessoas.person({ robe: '#3CC6B4', robeDark: '#27A896', sash: '#FFFFFF', hair: 'veu', veil: '#D9C8F7', veilDark: '#BBA4EB', brow: 'branca', happy: true });
/** Gente de costas, para a multidão: só a roupa e o véu. */
const deCostas = (cor, corEsc, veu) => () =>
  shadow(500, 900, 230) + P('M330 480 C330 420 670 420 670 480 L720 880 L280 880Z', cor) + L('M420 600 L400 870 M580 600 L600 870', { color: corEsc, sw: o(0.8) }) + P('M320 330 C310 120 690 120 680 330 C700 430 660 500 620 520 L380 520 C340 500 300 430 320 330Z', veu);

// ------------------------------------------------------------ bichos
/** Cachorrinho sentado, de frente: orelhas caídas e rabinho. */
const cachorro = () =>
  shadow(500, 890, 290) +
  tube('M690 760 Q820 700 800 560', 44, '#C98A4B') +
  P('M320 880 C300 640 360 520 500 520 C640 520 700 640 680 880Z', '#D9A066') +
  E(500, 760, 110, 130, '#FBEBC8', { sw: o(0.8) }) +
  R(350, 800, 90, 90, 40, '#D9A066') + R(560, 800, 90, 90, 40, '#D9A066') +
  Ci(500, 380, 200, '#D9A066') +
  P('M320 280 C220 280 190 420 230 520 C290 520 330 440 340 340Z', '#A66A34') + P('M680 280 C780 280 810 420 770 520 C710 520 670 440 660 340Z', '#A66A34') +
  E(500, 450, 110, 86, '#FBEBC8', { sw: o(0.8) }) +
  E(500, 410, 36, 26, '#3D2C4E', { sw: 0 }) +
  L('M500 436 L500 470 M450 480 Q500 520 550 480', { sw: o(1.1) }) +
  Ci(420, 340, 24, '#3D2C4E', { sw: 0 }) + Ci(580, 340, 24, '#3D2C4E', { sw: 0 }) + Ci(412, 332, 8, '#FFFFFF', { sw: 0 }) + Ci(572, 332, 8, '#FFFFFF', { sw: 0 }) +
  P('M470 490 Q500 560 530 490Z', '#FF7A8A', { sw: o(0.7) });

/** Gato sentado, de frente: orelhas de ponta e o rabo comprido em pé. */
const gato = () =>
  shadow(500, 890, 280) +
  tube('M660 800 C840 780 860 560 780 420 C760 380 800 330 830 350', 46, '#8E8AA6') +
  P('M340 880 C320 660 380 540 500 540 C620 540 680 660 660 880Z', '#A9A5BF') +
  E(500, 780, 90, 110, '#FFFFFF', { sw: o(0.8) }) +
  R(370, 810, 80, 80, 36, '#A9A5BF') + R(550, 810, 80, 80, 36, '#A9A5BF') +
  P('M330 330 L300 130 L450 230Z', '#A9A5BF') + P('M670 330 L700 130 L550 230Z', '#A9A5BF') +
  P('M345 270 L330 180 L400 228Z', '#FF9DB0', { sw: 0 }) + P('M655 270 L670 180 L600 228Z', '#FF9DB0', { sw: 0 }) +
  E(500, 390, 210, 180, '#A9A5BF') +
  E(410, 380, 30, 40, '#7ED07D', { sw: o(0.7) }) + E(590, 380, 30, 40, '#7ED07D', { sw: o(0.7) }) + E(410, 380, 10, 30, '#3D2C4E', { sw: 0 }) + E(590, 380, 10, 30, '#3D2C4E', { sw: 0 }) +
  P('M480 440 L520 440 L500 464Z', '#FF7A8A', { sw: o(0.6) }) +
  L('M500 464 Q470 500 440 480 M500 464 Q530 500 560 480 M330 440 L220 420 M330 470 L220 490 M670 440 L780 420 M670 470 L780 490', { sw: o(0.9) });

/** Galinha de lado: redondinha, de crista e bico. */
const galinha = () =>
  shadow(500, 890, 290) +
  L('M440 820 L440 890 M400 890 L480 890 M560 820 L560 890 M520 890 L600 890', { color: '#F08C1E', sw: o(2.2) }) +
  P('M700 520 C800 440 860 460 880 540 C820 540 800 600 760 640Z', '#FFFFFF') +
  E(500, 620, 260, 220, '#FFFFFF') +
  P('M430 600 C520 540 640 580 660 680 C580 740 470 720 430 600Z', '#F1E8D8', { sw: o(0.8) }) +
  Ci(300, 400, 130, '#FFFFFF') +
  P('M250 290 C230 220 290 200 310 250 C320 190 390 200 380 270 C430 250 440 310 390 320Z', '#E25A52') +
  P('M180 400 L90 430 L190 470Z', '#FFB23A') +
  P('M230 480 C220 540 270 560 280 500Z', '#E25A52') +
  Ci(270, 380, 20, '#3D2C4E', { sw: 0 }) + Ci(264, 372, 7, '#FFFFFF', { sw: 0 });

// ------------------------------------------------------------ objetos
/** Figo roxo, com o cabinho verde. */
const figo = () =>
  shadow(500, 900, 240) +
  R(474, 130, 52, 150, 24, FOLHA_ESC) +
  P('M500 230 C640 360 780 500 780 660 C780 810 650 890 500 890 C350 890 220 810 220 660 C220 500 360 360 500 230Z', ROXO) +
  P('M360 600 C360 500 420 420 480 380', 'none', { sw: 0 }) +
  L('M350 640 C350 540 400 460 460 410', { color: '#B98AD6', sw: o(2) });
/** Folha verde. */
const folha = () =>
  shadow(500, 900, 240) +
  P('M500 150 C760 280 840 560 500 860 C160 560 240 280 500 150Z', FOLHA) +
  L('M500 220 L500 900 M500 400 L390 330 M500 400 L610 330 M500 540 L360 460 M500 540 L640 460 M500 680 L400 620 M500 680 L600 620', { color: FOLHA_ESC, sw: o(1.4) });
/** Moeda dourada. */
const moeda = () =>
  shadow(500, 900, 280) + Ci(500, 520, 340, OURO) + Ci(500, 520, 260, '#FFE27A', { sw: o(0.9) }) +
  P('M500 350 L548 462 L670 474 L578 554 L606 674 L500 610 L394 674 L422 554 L330 474 L452 462Z', OURO_ESC, { sw: o(0.8) });
/** Pão redondo, com os cortes em cima. */
const pao = () =>
  shadow(500, 880, 340) +
  P('M150 640 C150 420 320 330 500 330 C680 330 850 420 850 640 C850 780 720 840 500 840 C280 840 150 780 150 640Z', '#E0A458') +
  P('M150 660 C240 760 760 760 850 660 C850 780 720 840 500 840 C280 840 150 780 150 660Z', '#C98A4B', { sw: 0 }) +
  L('M330 470 Q380 540 360 610 M480 440 Q530 520 510 600 M630 460 Q690 530 670 610', { color: '#FBEBC8', sw: o(2.2) });
/** Jarra de barro. */
const jarra = () =>
  shadow(500, 900, 260) +
  L('M700 420 C860 420 860 640 720 660', { color: '#3D2C4E', sw: o(4.6) }) + L('M700 420 C860 420 860 640 720 660', { color: '#C2703E', sw: o(2.6) }) +
  P('M400 250 L600 250 L590 360 C740 440 760 600 740 720 C720 840 620 890 500 890 C380 890 280 840 260 720 C240 600 260 440 410 360Z', '#D9844A') +
  R(370, 200, 260, 70, 30, '#C2703E') +
  L('M300 560 Q500 620 700 560 M290 660 Q500 720 710 660', { color: '#FBEBC8', sw: o(1.5) });
/** Cacho de uvas. */
const uva = () =>
  shadow(500, 900, 240) +
  L('M500 300 L500 180', { color: '#3D2C4E', sw: o(4.2) }) + L('M500 300 L500 180', { color: TRONCO, sw: o(2.2) }) +
  P('M500 250 C600 130 760 170 760 290 C680 330 580 320 500 250Z', FOLHA) +
  [[360, 400], [500, 390], [640, 400], [430, 520], [570, 520], [360, 520], [640, 520], [500, 640], [420, 650], [580, 650], [500, 770]].map(([x, y]) => Ci(x, y, 78, ROXO) + Ci(x - 24, y - 26, 18, '#B98AD6', { sw: 0 })).join('');
/** Chinelo de dedo. */
const chinelo = () =>
  shadow(500, 900, 220) +
  P('M500 120 C680 120 740 300 700 480 C670 620 720 760 640 860 C580 920 420 920 360 860 C280 760 330 620 300 480 C260 300 320 120 500 120Z', '#FF8A3D') +
  P('M500 170 C640 170 690 310 655 470 C630 610 670 740 610 820 C560 870 440 870 390 820 C330 740 370 610 345 470 C310 310 360 170 500 170Z', '#FFB23A', { sw: o(0.8) }) +
  tube('M500 330 C420 420 360 500 340 600', 40, '#2E8BFF') + tube('M500 330 C580 420 640 500 660 600', 40, '#2E8BFF') + Ci(500, 320, 30, '#2E8BFF');

/** O baú, peça do cartão "escondeu". */
const bau = () =>
  shadow(500, 880, 340) +
  R(180, 480, 640, 380, 40, '#A66A34') +
  P('M180 500 C180 300 820 300 820 500Z', '#C98A4B') +
  L('M180 500 L820 500 M320 330 L320 860 M680 330 L680 860', { color: '#7A4A2B', sw: o(1.6) }) +
  R(440, 450, 120, 130, 26, OURO) + Ci(500, 500, 22, '#3D2C4E', { sw: 0 }) + R(490, 500, 20, 50, 8, '#3D2C4E', { sw: 0 });
/** "Escondeu": o baú fechado, com um "psiu". */
const escondeu = () => bau() + G('translate(640,40) scale(0.3)', withOutline(o(1 / 0.3), moeda)) + L('M250 250 L300 300 M200 330 L270 350 M330 190 L350 260', { sw: o(1.6) });
/** "Dividiu": o Zaqueu dá uma moeda para a menina. */
const dividiu = () =>
  G('translate(-60,150) scale(0.78)', withOutline(o(1 / 0.78), zaqueuDa)) + G('translate(430,300) scale(0.62)', withOutline(o(1 / 0.62), menina)) +
  G('translate(470,470) scale(0.17)', withOutline(o(1 / 0.17), moeda)) +
  P('M500 250 C500 200 440 190 440 240 C440 290 500 320 500 340 C500 320 560 290 560 240 C560 190 500 200 500 250Z', '#FF7A8A');
/** "Jogou no rio": as moedas caindo na água. */
const jogouRio = () =>
  R(60, 560, 880, 360, 60, '#6FC3F2') +
  L('M160 680 q50 -24 100 0 M420 760 q50 -24 100 0 M700 690 q50 -24 100 0 M250 840 q50 -24 100 0 M640 850 q50 -24 100 0', { color: '#FFFFFF', sw: o(1.6) }) +
  G('translate(300,120) scale(0.26)', withOutline(o(1 / 0.26), moeda)) + G('translate(520,250) scale(0.26)', withOutline(o(1 / 0.26), moeda)) + G('translate(180,330) scale(0.22)', withOutline(o(1 / 0.22), moeda)) +
  P('M360 600 Q380 520 430 560 Q400 590 400 620Z', '#CFE6FF') + P('M700 620 Q720 530 760 580 Q740 600 740 640Z', '#CFE6FF') + E(600, 610, 110, 26, '#CFE6FF', { sw: o(0.8) });

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const HORIZ = 720;

/** Uma casinha de cidade antiga: (x, base) é o canto de baixo à esquerda. */
function casa(x, base, w, h, { porta = true, cor = CASA } = {}) {
  let s = R(x, base - h, w, h, 14, cor) + R(x - 14, base - h - 22, w + 28, 40, 14, CASA_ESC);
  if (porta) s += P(`M${x + w * 0.38} ${base} L${x + w * 0.38} ${base - h * 0.42} Q${x + w * 0.5} ${base - h * 0.6} ${x + w * 0.62} ${base - h * 0.42} L${x + w * 0.62} ${base}Z`, '#A66A34');
  s += R(x + w * 0.12, base - h * 0.74, w * 0.16, h * 0.2, 10, '#7A5540') + R(x + w * 0.72, base - h * 0.74, w * 0.16, h * 0.2, 10, '#7A5540');
  return s;
}
/** A rua: o céu, as casinhas ao fundo e o chão de areia. */
function ruaCru({ casas = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  s += `<g id="nv1">${skyCloud(170, 250, 0.8)}</g><g id="nv2">${skyCloud(1780, 260, 0.86)}</g>`;
  if (casas) s += casa(40, HORIZ + 10, 300, 300) + casa(380, HORIZ + 10, 240, 220, { cor: '#F6DDB0' }) + casa(1500, HORIZ + 10, 260, 250, { cor: '#F6DDB0' }) + casa(1790, HORIZ + 10, 200, 330);
  s += P(`M-20 ${HORIZ} Q480 ${HORIZ - 26} 960 ${HORIZ - 6} Q1480 ${HORIZ + 14} 1940 ${HORIZ - 16} L1940 1100 L-20 1100Z`, AREIA);
  s += P('M-20 1010 Q520 970 1040 1006 Q1500 1036 1940 996 L1940 1100 L-20 1100Z', AREIA_ESC);
  s += [[640, 900], [1130, 960], [1700, 890], [900, 800]].map(([x, y]) => E(x, y, 26, 10, AREIA_ESC, { sw: o(0.6) })).join('');
  return s;
}
/** Tronco da figueira, do chão até a copa. */
const tronco = (x, base, topo, larg = 70) => tube(`M${x} ${base} L${x} ${topo}`, larg, TRONCO) + tube(`M${x} ${topo + 120} Q${x + 90} ${topo + 60} ${x + 150} ${topo - 20}`, larg * 0.5, TRONCO) + tube(`M${x} ${topo + 160} Q${x - 80} ${topo + 90} ${x - 140} ${topo + 10}`, larg * 0.5, TRONCO);
/** Copa: bolas de folhas em volta de (cx, cy), com raio horizontal `rx` e vertical `ry`. */
function copa(cx, cy, rx, ry, cor = FOLHA, corEsc = FOLHA_ESC) {
  const bolas = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    bolas.push([cx + Math.cos(a) * rx * 0.62, cy + Math.sin(a) * ry * 0.55, Math.min(rx, ry) * 0.52]);
  }
  bolas.push([cx, cy, Math.min(rx, ry) * 0.75], [cx - rx * 0.3, cy - ry * 0.1, ry * 0.6], [cx + rx * 0.3, cy + ry * 0.05, ry * 0.6]);
  return cloud(bolas, { fill: cor, shade: corEsc, sx: -8, sy: -12 });
}
/** Tufos da frente da copa, que escondem quem está no galho; ocupam de `y` para baixo. */
const tufos = (cx, y, larg) => cloud([[cx - larg * 0.42, y + 70, 80], [cx - larg * 0.2, y + 60, 74], [cx, y + 76, 86], [cx + larg * 0.22, y + 58, 72], [cx + larg * 0.42, y + 72, 80], [cx - larg * 0.1, y + 130, 80], [cx + larg * 0.14, y + 130, 80]], { fill: '#6CC787', shade: FOLHA, sx: -6, sy: -10 });

/** Fundo das cenas de cards: a rua vazia, com as casinhas ao longe. */
const fundoNeve = () => withOutline(TRACO, () => ruaCru()) + '<g id="neveF"></g>';
const flocos = () => '';

/** Desafio 1 — Achar: o Zaqueu (`oculta`) espia do meio das folhas da figueira (`arvoreEsc` são os tufos da frente; `arvoreT`, o resto). */
const ESCONDERIJO = { x: 1400, dx: 0, chao: 630, s: 0.3, arvore: { x: 1400, y: 610 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => ruaCru());
  s += `<g id="arvoreT">${withOutline(TRACO, () => tronco(E_.x, 1010, 560) + copa(E_.x, 440, 350, 230))}</g>`;
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(zaqueuEspia, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${withOutline(TRACO, () => tufos(E_.x, 478, 520))}</g>`;
  return s;
}

/** Desafio 4 — Contar: sete figos na figueira (`p1` a `p7`). */
const FIGOS = [[900, 540], [1020, 410], [1140, 580], [1260, 390], [1380, 570], [1500, 420], [1610, 540]];
const RENAS_X = FIGOS.map(([x]) => x);
function cenaRenas() {
  let s = withOutline(TRACO, () => ruaCru({ casas: false }));
  s += withOutline(TRACO, () => tronco(1260, 1010, 700, 90) + copa(1255, 480, 470, 280));
  FIGOS.forEach(([x, y], i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(figo, x, y + 50, 0.11))}</g>`;
  });
  return s;
}

/** Desafio 2 — Comparar: o Zaqueu (`ov`, à esquerda) e o homem alto (`ca`, à direita). */
const CHAO = 985;
const PEQUENO = { x: 900, s: 0.36 };
const GRANDE = { x: 1400, s: 0.64 };
function cenaComparar() {
  let s = withOutline(TRACO, () => ruaCru());
  s += `<g id="ov">${withOutline(TRACO, () => sobre(zaqueu, PEQUENO.x, CHAO, PEQUENO.s))}</g>`;
  s += `<g id="ca">${withOutline(TRACO, () => sobre(homemAlto, GRANDE.x, CHAO, GRANDE.s))}</g>`;
  return s;
}

/** Desafio 7 — Com o corpo: a figueira à direita e o Zaqueu (`sobe`) ao pé dela, pronto para subir. */
const SUBIDA = { x: 1440, chao: 1000, s: 0.36, altura: 330, arvore: 1500 };
function cenaSubir() {
  const S = SUBIDA;
  let s = withOutline(TRACO, () => ruaCru({ casas: false }));
  s += withOutline(TRACO, () => tronco(S.arvore, 1010, 520, 90) + copa(S.arvore, 400, 330, 210));
  s += `<g id="sobe">${withOutline(TRACO, () => sobre(zaqueuBracos, S.x, S.chao, S.s))}</g>`;
  return s;
}

/** Desafio 12 — Verdade ou brincadeira: a rua com a casa do Zaqueu. */
function cenaCasa() {
  return withOutline(TRACO, () => ruaCru({ casas: false }) + casa(1560, 940, 380, 420, { cor: '#F6DDB0' }));
}

/**
 * Fundo dos reganchos: a história anda. 0: o Zaqueu espia da árvore; 1: ele na
 * ponta dos pés atrás da multidão; 2: Jesus para embaixo da árvore e olha para
 * cima; 3: os dois vão juntos para a casa.
 */
const fundoViagem = (passo) => () => {
  let s = withOutline(TRACO, () => ruaCru({ casas: passo !== 3 }));
  const arvore = (x) => withOutline(TRACO, () => tronco(x, 1000, 620, 60) + copa(x, 500, 250, 170));
  if (passo === 0) {
    s += arvore(1640) + withOutline(TRACO, () => sobre(zaqueuEspia, 1640, 640, 0.24)) + withOutline(TRACO, () => tufos(1640, 520, 380));
  } else if (passo === 1) {
    s += withOutline(TRACO, () => sobre(zaqueuBracos, 1370, 1010, 0.28));
    s += withOutline(TRACO, () => sobre(deCostas('#4DA3FF', '#2E86E6', '#FFF3D6'), 1560, 1040, 0.5) + sobre(deCostas('#5DBB7A', '#3F9E60', '#F5E6C4'), 1740, 1050, 0.56) + sobre(deCostas('#E25A52', '#C2443D', '#D9C8F7'), 240, 1050, 0.54) + sobre(deCostas('#FFB23A', '#F08C1E', '#FFF3D6'), 420, 1040, 0.48));
  } else if (passo === 2) {
    s += arvore(1640) + withOutline(TRACO, () => sobre(zaqueuAcena, 1640, 640, 0.24)) + withOutline(TRACO, () => tufos(1640, 520, 380));
    s += withOutline(TRACO, () => sobre(jesusChama, 1440, 1020, 0.42));
  } else {
    s += withOutline(TRACO, () => casa(1560, 900, 340, 380, { cor: '#F6DDB0' }));
    s += withOutline(TRACO, () => sobre(jesus, 320, 1030, 0.46) + sobre(zaqueuAcena, 140, 1030, 0.3));
  }
  return s;
};

/** A mesa posta: toalha, pão, jarra e uva. */
function mesaPosta(x, y) {
  let s = R(x - 300, y, 600, 40, 16, '#C98A4B') + R(x - 260, y + 40, 40, 150, 10, '#A66A34') + R(x + 220, y + 40, 40, 150, 10, '#A66A34');
  s += P(`M${x - 310} ${y - 6} L${x + 310} ${y - 6} L${x + 290} ${y + 70} Q${x} ${y + 100} ${x - 290} ${y + 70}Z`, '#FFFFFF');
  return s;
}
/** Encerramento: Jesus e o Zaqueu à mesa (`o1`), a menina com o cachorro e o gato (`o2`), na frente da casa. */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => ruaCru({ casas: false }) + casa(1420, 800, 440, 470, { cor: '#F6DDB0' }));
  s += `<g id="o1">${withOutline(TRACO, () => sobre(jesus, 900, 1000, 0.5) + sobre(zaqueuAcena, 1510, 1030, 0.36))}</g>`;
  s += withOutline(TRACO, () => mesaPosta(1130, 850));
  s += withOutline(TRACO, () => sobre(pao, 1040, 868, 0.13) + sobre(jarra, 1140, 866, 0.16) + sobre(uva, 1235, 868, 0.12));
  s += `<g id="o2">${withOutline(TRACO, () => sobre(menina, 1670, 1030, 0.32) + sobre(cachorro, 1810, 1040, 0.18) + sobre(gato, 760, 1040, 0.18))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  zaqueu, zaqueuBracos, zaqueuEspia, zaqueuAcena, zaqueuBravo, zaqueuDa, homemAlto, jesus, jesusChama, menina, vovo, cachorro, gato, galinha,
  figo, folha, moeda, pao, jarra, uva, chinelo, bau, escondeu, dividiu, jogouRio, copa, tufos, tronco, casa,
  fundoNeve, flocos, fundoViagem, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaSubir, cenaCasa, cenaEncerramento,
  ESCONDERIJO, RENAS_X, FIGOS, CHAO, GRANDE, PEQUENO, SUBIDA,
};
