'use strict';
/**
 * Desenhos e cenários do Vídeo 35: os bichos da fazenda. O celeiro vermelho,
 * a cerca, o feno, o porquinho (e o rabinho dele), o cavalo, a vaca (e a vaca
 * de asinhas, da brincadeira), o pintinho, o ovo, o ninho e a galinha de
 * frente, com as asas soltas para bater. As cenas têm os mesmos nomes e `id`
 * das dos outros vídeos.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, shadow } = require('../kit');
const { place, skyCloud, sun, tuft, flowers, TRACO, CORES } = require('./cenario');
const z = require('./zaqueu');
const rio = require('./rio');
const { tuti } = require('../tuti');

const LINE = '#3D2C4E';
const ROSA = '#FF9DB0';
const ROSA_ESC = '#F27C95';
const MARROM = '#B8733D';
const MARROM_ESC = '#8A4F22';
const CELEIRO = '#E2554B';
const CELEIRO_ESC = '#C2403A';
const PALHA = '#F2D38A';
const PALHA_ESC = '#D9A84E';

// ------------------------------------------------------------ desenhos de card (prancheta 1000 x 1000)
/** O rabinho do porco, com a voltinha no meio; (0,0) é onde ele nasce e ele sai para a direita. */
const rabinho = () => tube('M0 0 C40 0 60 -30 96 -30 C160 -30 160 -116 100 -116 C46 -116 46 -44 104 -44 C146 -44 160 -78 196 -84', 28, ROSA);
/** Porquinho de frente. */
const porco = () =>
  shadow(500, 890, 300) +
  G('translate(730,660) scale(0.8)', rabinho()) +
  R(330, 760, 100, 130, 40, ROSA) + R(570, 760, 100, 130, 40, ROSA) +
  E(500, 640, 270, 220, ROSA) +
  P('M290 300 L250 170 L400 240Z', ROSA) + P('M710 300 L750 170 L600 240Z', ROSA) + P('M300 270 L280 200 L360 236Z', ROSA_ESC, { sw: 0 }) + P('M700 270 L720 200 L640 236Z', ROSA_ESC, { sw: 0 }) +
  Ci(500, 400, 220, ROSA) +
  E(500, 470, 110, 80, ROSA_ESC) + E(460, 470, 20, 30, LINE, { sw: 0 }) + E(540, 470, 20, 30, LINE, { sw: 0 }) +
  Ci(410, 350, 24, LINE, { sw: 0 }) + Ci(590, 350, 24, LINE, { sw: 0 }) + Ci(402, 342, 8, '#FFFFFF', { sw: 0 }) + Ci(582, 342, 8, '#FFFFFF', { sw: 0 }) +
  L('M440 570 Q500 610 560 570', { sw: o(1.2) });
/** Cavalo de lado, olhando para a direita. */
const cavalo = () =>
  shadow(500, 900, 340) +
  tube('M210 520 C120 560 110 700 150 800', 50, MARROM_ESC) +
  R(250, 640, 70, 250, 30, MARROM) + R(350, 640, 70, 250, 30, MARROM_ESC) + R(560, 640, 70, 250, 30, MARROM_ESC) + R(660, 640, 70, 250, 30, MARROM) +
  [250, 350, 560, 660].map((x) => R(x - 4, 850, 78, 46, 14, LINE)).join('') +
  E(480, 560, 290, 150, MARROM) +
  P('M640 520 C640 380 700 260 780 220 C850 210 900 280 900 340 C900 400 860 420 820 410 C780 460 760 560 700 620Z', MARROM) +
  P('M640 520 C630 400 680 280 760 230 C720 240 660 300 640 380 C620 440 620 500 640 520Z', MARROM_ESC) +
  P('M760 230 L750 150 L810 210Z', MARROM) +
  E(866, 350, 44, 54, '#D9A066') + Ci(880, 340, 8, LINE, { sw: 0 }) +
  Ci(800, 290, 18, LINE, { sw: 0 }) + Ci(795, 284, 6, '#FFFFFF', { sw: 0 }) + L('M850 390 Q870 400 890 388', { sw: o(1) });
/** Vaca de lado, branca de manchas pretas, olhando para a direita. */
const vacaCorpo = () =>
  tube('M220 500 C150 540 150 660 170 740', 26, '#FFFFFF') + Ci(170, 760, 30, LINE) +
  R(260, 660, 76, 230, 30, '#FFFFFF') + R(360, 660, 76, 230, 30, '#E8E4F2') + R(570, 660, 76, 230, 30, '#E8E4F2') + R(670, 660, 76, 230, 30, '#FFFFFF') +
  [260, 360, 570, 670].map((x) => R(x - 4, 850, 84, 46, 14, LINE)).join('') +
  E(430, 730, 80, 60, ROSA) +
  E(490, 570, 300, 160, '#FFFFFF') +
  P('M300 480 C360 440 440 470 430 540 C410 600 320 590 290 540Z', LINE, { sw: 0 }) + P('M560 600 C600 560 680 580 680 640 C660 690 580 690 560 640Z', LINE, { sw: 0 }) + E(250, 600, 40, 50, LINE, { sw: 0 }) +
  P('M690 300 L650 220 L740 270Z', '#F2D38A') + P('M870 300 L910 220 L820 270Z', '#F2D38A') +
  E(650, 360, 50, 30, '#FFFFFF') + E(910, 360, 50, 30, '#FFFFFF') +
  P('M660 330 C660 250 900 250 900 330 L880 470 C860 540 700 540 680 470Z', '#FFFFFF') +
  P('M660 330 C660 270 760 260 770 330 C760 400 690 400 670 380Z', LINE, { sw: 0 }) +
  E(780, 470, 110, 70, ROSA) + E(745, 470, 14, 20, LINE, { sw: 0 }) + E(815, 470, 14, 20, LINE, { sw: 0 }) +
  Ci(720, 370, 20, LINE, { sw: 0 }) + Ci(840, 370, 20, LINE, { sw: 0 }) + Ci(846, 364, 7, '#FFFFFF', { sw: 0 }) + Ci(726, 364, 7, '#FFFFFF', { sw: 0 });
const vaca = () => shadow(500, 900, 340) + vacaCorpo();
/** A vaca de asinhas (só existe na brincadeira do último desafio). */
const vacaVoando = () =>
  P('M330 470 C200 250 20 230 -20 380 C80 350 150 400 190 470 C230 450 280 470 330 520Z', '#8FD3F7') + vacaCorpo() + P('M430 470 C420 250 560 150 680 210 C600 240 570 300 560 360 C530 380 500 420 500 500Z', '#8FD3F7');
/** Pintinho amarelo, de frente. */
const pintinho = () =>
  shadow(500, 890, 240) +
  L('M440 820 L440 880 M400 880 L480 880 M560 820 L560 880 M520 880 L600 880', { color: '#F08C1E', sw: o(2.4) }) +
  E(260, 620, 70, 110, '#FFC83D', { rot: 20 }) + E(740, 620, 70, 110, '#FFC83D', { rot: -20 }) +
  E(500, 640, 240, 220, '#FFD23F') + Ci(500, 380, 190, '#FFD23F') +
  P('M470 150 C460 100 500 90 500 140 C510 90 550 100 530 160Z', '#FFD23F') +
  P('M450 410 L550 410 L500 480Z', '#FF8A3D') +
  Ci(420, 350, 26, LINE, { sw: 0 }) + Ci(580, 350, 26, LINE, { sw: 0 }) + Ci(412, 342, 9, '#FFFFFF', { sw: 0 }) + Ci(572, 342, 9, '#FFFFFF', { sw: 0 }) +
  Ci(360, 430, 32, '#FF9DB0', { sw: 0, opacity: 0.7 }) + Ci(640, 430, 32, '#FF9DB0', { sw: 0, opacity: 0.7 });
/** Ovo. */
const ovo = () => shadow(500, 890, 230) + P('M500 150 C660 150 780 420 780 600 C780 780 660 880 500 880 C340 880 220 780 220 600 C220 420 340 150 500 150Z', '#FFF6E6') + L('M330 560 C330 440 380 320 440 260', { color: '#FFFFFF', sw: o(2.4) });
/** O ninho de palha, vazio; (0,0) é o meio da borda de cima. */
const ninho = (larg) => P(`M${-larg / 2} 0 C${-larg / 2} ${larg * 0.34} ${larg / 2} ${larg * 0.34} ${larg / 2} 0Z`, PALHA_ESC) + E(0, 0, larg / 2, larg * 0.09, PALHA) + L(`M${-larg * 0.36} ${larg * 0.1} L${-larg * 0.2} ${larg * 0.2} M${-larg * 0.1} ${larg * 0.12} L${larg * 0.04} ${larg * 0.22} M${larg * 0.18} ${larg * 0.1} L${larg * 0.32} ${larg * 0.18}`, { color: '#B8873A', sw: o(1.2) });
/** O corpo da galinha de frente, sem as asas (as cenas desenham as asas à parte, para bater). */
const galinhaCorpo = () =>
  shadow(500, 900, 300) +
  L('M430 830 L430 890 M380 890 L480 890 M570 830 L570 890 M520 890 L620 890', { color: '#F08C1E', sw: o(2.6) }) +
  E(500, 640, 250, 220, '#FFFFFF') + Ci(500, 360, 170, '#FFFFFF') +
  P('M440 210 C420 140 480 120 490 180 C500 110 570 130 550 200 C600 180 610 240 560 250Z', '#E25A52') +
  P('M450 400 L550 400 L500 470Z', '#FFB23A') + P('M470 470 C460 540 520 560 530 480Z', '#E25A52') +
  Ci(430, 340, 24, LINE, { sw: 0 }) + Ci(570, 340, 24, LINE, { sw: 0 }) + Ci(422, 332, 8, '#FFFFFF', { sw: 0 }) + Ci(562, 332, 8, '#FFFFFF', { sw: 0 });
/** Uma asa da galinha; (0,0) é o ombro e ela abre para a direita. */
const asa = () => P('M0 0 C120 -90 300 -70 340 30 C300 30 280 70 250 100 C210 90 190 130 150 150 C100 130 40 100 0 60Z', '#FFFFFF') + L('M90 20 Q170 30 230 80 M60 60 Q120 80 160 120', { color: '#E3DDF2', sw: o(1.2) });
/** Monte de feno. */
const feno = (cx, base, s = 1) =>
  G(`translate(${cx},${base}) scale(${s})`, withOutline(o(1 / s), () => P('M-300 0 C-320 -180 -180 -330 0 -340 C180 -330 320 -180 300 0Z', PALHA) + L('M-200 -60 L-150 -150 M-60 -40 L-20 -200 M80 -60 L110 -180 M190 -40 L210 -120 M-120 -220 L-80 -290 M40 -240 L60 -300', { color: PALHA_ESC, sw: o(1.6) })));

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const HORIZ = 700;
/** A fazenda ao fundo: céu, sol, morros e gramado. */
function campo({ sol = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  if (sol) s += `<g id="sol">${sun(240, 320, 70)}</g>`;
  s += `<g id="nv1">${skyCloud(620, 270, 0.75)}</g><g id="nv2">${skyCloud(1500, 250, 0.8)}</g>`;
  s += P(`M-20 ${HORIZ} Q300 ${HORIZ - 170} 700 ${HORIZ - 40} Q1100 ${HORIZ - 190} 1500 ${HORIZ - 50} Q1750 ${HORIZ - 130} 1940 ${HORIZ - 40} L1940 ${HORIZ + 40} L-20 ${HORIZ + 40}Z`, '#A9D9A0');
  s += P(`M-20 ${HORIZ} Q480 ${HORIZ - 40} 960 ${HORIZ - 10} Q1480 ${HORIZ + 20} 1940 ${HORIZ - 20} L1940 1100 L-20 1100Z`, CORES.GRASS);
  s += tuft(660, 930) + tuft(1520, 900) + tuft(1040, 1000);
  s += P('M-20 1030 Q520 990 1040 1026 Q1500 1056 1940 1016 L1940 1100 L-20 1100Z', CORES.GRASS_NEAR);
  return s;
}
/** Cerca branca de x0 a x1, com o pé em `base`. */
function cerca(x0, x1, base) {
  let s = R(x0, base - 120, x1 - x0, 24, 10, '#FFFFFF') + R(x0, base - 66, x1 - x0, 24, 10, '#FFFFFF');
  for (let x = x0 + 20; x < x1; x += 110) s += P(`M${x} ${base} L${x} ${base - 150} L${x + 22} ${base - 176} L${x + 44} ${base - 150} L${x + 44} ${base}Z`, '#FFFFFF');
  return s;
}
/** Celeiro pequeno, ao longe; (cx, base) é o meio do pé. */
function celeiro(cx, base, s = 1) {
  return G(
    `translate(${cx},${base}) scale(${s})`,
    withOutline(o(1 / s), () =>
      R(-200, -300, 400, 300, 10, CELEIRO) + P('M-230 -290 L-130 -420 L130 -420 L230 -290Z', CELEIRO_ESC) + P('M-130 -420 L0 -500 L130 -420Z', CELEIRO) + R(-244, -310, 488, 30, 12, '#FFFFFF') +
      R(-80, -190, 160, 190, 8, CELEIRO_ESC) + L('M-80 -190 L80 0 M80 -190 L-80 0', { color: '#FFFFFF', sw: o(1.6) }) + R(-80, -190, 160, 190, 8, 'none', { sw: o(1) }) + Ci(0, -360, 36, '#FFFFFF')
    )
  );
}
/** Fundo das cenas de cards: o campo e a cerca, sem nada atrás dos cards. */
const fundoNeve = () => withOutline(TRACO, () => campo({ sol: false }) + cerca(-20, 1940, HORIZ + 60)) + '<g id="neveF"></g>';
const flocos = () => '';

/**
 * Desafio 1 — de quem é o rabinho? A frente do celeiro, de perto: as portas
 * (`cestoT`) fechadas, o rabinho (`rabo`) para fora da fresta e o porquinho
 * (`cestoB`) lá dentro, que aparece quando a porta sobe.
 */
const CESTO = { x: 1130, base: 1010, s: 0.5 };
const PORTA = { x: 900, y: 500, w: 460, h: 510 };
function cenaCesto() {
  const p = PORTA;
  let s = withOutline(TRACO, () => campo());
  // a frente do celeiro: parede de tábuas, telhado e a moldura branca
  s += withOutline(TRACO, () => {
    let t = R(660, 300, 940, 720, 10, CELEIRO);
    for (let x = 760; x < 1600; x += 110) t += L(`M${x} 310 L${x} 1010`, { color: CELEIRO_ESC, sw: o(1.2) });
    t += P('M600 320 L820 190 L1440 190 L1660 320Z', CELEIRO_ESC) + R(590, 300, 1080, 36, 14, '#FFFFFF');
    t += R(p.x - 24, p.y - 24, p.w + 48, p.h + 34, 12, '#FFFFFF') + R(p.x, p.y, p.w, p.h + 10, 6, '#5A3A28');
    return t;
  });
  s += `<g id="cestoB">${withOutline(TRACO, () => sobre(porco, CESTO.x, CESTO.base, CESTO.s))}</g>`;
  // as duas folhas da porta, com o X branco
  s += `<g id="cestoT">${withOutline(TRACO, () => {
    let t = '';
    for (const x of [p.x, p.x + p.w / 2 + 6]) {
      const w = p.w / 2 - 6;
      t += R(x, p.y, w, p.h, 6, CELEIRO_ESC) + L(`M${x + 14} ${p.y + 14} L${x + w - 14} ${p.y + p.h - 14} M${x + w - 14} ${p.y + 14} L${x + 14} ${p.y + p.h - 14}`, { color: '#FFFFFF', sw: o(2) }) + R(x, p.y, w, p.h, 6, 'none', { sw: o(1) });
    }
    return t;
  })}</g>`;
  s += `<g id="rabo">${withOutline(TRACO, () => G(`translate(${p.x + p.w / 2},${p.y + 330}) scale(1.5)`, withOutline(TRACO / 1.5, rabinho)))}</g>`;
  return s;
}

/** Desafio 2 — Comparar: o cavalo (`ca`, à esquerda) e o pintinho (`ov`, à direita). */
const CHAO = 985;
const GRANDE = { x: 900, s: 0.62 };
const PEQUENO = { x: 1480, s: 0.2 };
function cenaComparar() {
  let s = withOutline(TRACO, () => campo() + cerca(560, 1940, HORIZ + 60));
  s += `<g id="ca">${withOutline(TRACO, () => sobre(cavalo, GRANDE.x, CHAO, GRANDE.s))}</g>`;
  s += `<g id="ov">${withOutline(TRACO, () => sobre(pintinho, PEQUENO.x, CHAO, PEQUENO.s))}</g>`;
  return s;
}

/** Desafio 4 — Contar: quatro ovos no ninho (`p1` a `p4`). */
const RENAS_X = [860, 1040, 1220, 1400];
const OVO_Y = 860;
function cenaRenas() {
  let s = withOutline(TRACO, () => campo({ sol: false }) + cerca(-20, 1940, HORIZ + 60));
  s += feno(1720, 900, 0.6);
  // o fundo do ninho, os ovos e, por cima deles, a frente do ninho
  s += withOutline(TRACO, () => E(1130, OVO_Y, 440, 70, PALHA));
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(ovo, x, OVO_Y + 50 + (i % 2 ? 10 : 0), 0.2))}</g>`;
  });
  s += withOutline(TRACO, () => G(`translate(1130,${OVO_Y})`, P('M-440 0 C-440 230 440 230 440 0 C300 60 -300 60 -440 0Z', PALHA_ESC) + L('M-300 70 L-240 130 M-80 80 L-20 150 M140 80 L200 140 M300 60 L340 100', { color: '#B8873A', sw: o(1.2) })));
  return s;
}

/** Desafio 5 — Bater as asas: a galinha grande, com as asas em grupos separados (`asaE`, `asaD`); `sobe` é a galinha inteira. */
const GALINHA = { x: 1230, base: 1000, s: 0.62 };
function cenaAsas() {
  const g = GALINHA;
  const ombro = { y: g.base - (900 - 600) * g.s };
  let s = withOutline(TRACO, () => campo() + cerca(560, 1940, HORIZ + 60));
  s += feno(1740, 960, 0.5);
  s += `<g id="sobe">` +
    `<g id="asaE">${withOutline(TRACO, () => G(`translate(${g.x - 120},${ombro.y}) scale(${-g.s},${g.s})`, withOutline(TRACO / g.s, asa)))}</g>` +
    `<g id="asaD">${withOutline(TRACO, () => G(`translate(${g.x + 120},${ombro.y}) scale(${g.s})`, withOutline(TRACO / g.s, asa)))}</g>` +
    `${withOutline(TRACO, () => sobre(galinhaCorpo, g.x, g.base, g.s))}</g>`;
  return s;
}

/** Desafio 7 — Achar: o pintinho (`oculta`) com o biquinho aparecendo atrás do monte de feno (`arvoreEsc`). */
const ESCONDERIJO = { x: 1440, dx: 190, chao: 1000, s: 0.2, arvore: { x: 1440, y: 1020 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => campo() + cerca(-20, 1940, HORIZ + 60));
  s += celeiro(760, HORIZ + 80, 0.6);
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(pintinho, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${feno(E_.arvore.x, E_.arvore.y, 0.72)}</g>`;
  return s;
}

/** Desafio 8 — Verdade ou brincadeira: o campo com o celeiro. */
function cenaCasa() {
  return withOutline(TRACO, () => campo() + cerca(-20, 1940, HORIZ + 60)) + celeiro(1680, 960, 0.8);
}

/** Fundo dos reganchos. 0: a fazenda de manhã, com o porquinho e a galinha; 1: a vaca e o cavalo. */
const fundoViagem = (passo) => () => {
  let s = withOutline(TRACO, () => campo() + cerca(-20, 1940, HORIZ + 60));
  s += celeiro(1620, HORIZ + 90, 0.7);
  if (passo === 0) s += withOutline(TRACO, () => sobre(porco, 1500, 1030, 0.26) + sobre(z.galinha, 330, 1030, 0.24));
  else s += withOutline(TRACO, () => sobre(vaca, 1560, 1040, 0.36) + sobre(cavalo, 300, 1040, 0.36));
  return s;
};

/** Encerramento: todos os bichos na frente do celeiro (`o1` pula, `o2` balança). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => campo() + cerca(-20, 1940, HORIZ + 60));
  s += celeiro(1180, HORIZ + 110, 1.0);
  s += `<g id="o2">${withOutline(TRACO, () => sobre(cavalo, 800, 1010, 0.42) + sobre(vaca, 1600, 1010, 0.42))}</g>`;
  s += `<g id="o1">${withOutline(TRACO, () => sobre(porco, 1080, 1040, 0.26) + sobre(z.galinha, 1320, 1040, 0.22) + sobre(pintinho, 1470, 1050, 0.1) + sobre(pintinho, 1560, 1056, 0.1) + sobre(rio.pato, 640, 1056, 0.14))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  porco, rabinho, cavalo, vaca, vacaVoando, pintinho, ovo, ninho, galinhaCorpo, asa, feno, celeiro, cerca, campo,
  fundoNeve, flocos, fundoViagem, cenaCesto, CESTO, PORTA, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaAsas, cenaCasa, cenaEncerramento,
  ESCONDERIJO, RENAS_X, OVO_Y, CHAO, GRANDE, PEQUENO, GALINHA,
};
