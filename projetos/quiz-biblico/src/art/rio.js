'use strict';
/**
 * Desenhos e cenários do Vídeo 26: o bebê Moisés no cestinho. A beira do rio
 * com os juncos, o cestinho (fechado e aberto), o bebê, o pato e os patinhos,
 * o sapo, a tartaruga, a princesa, a Miriã, o cobertor e os dois cartões do
 * "verdade ou brincadeira". As cenas têm os mesmos nomes e `id` das dos
 * outros vídeos.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, sparkle, shadow } = require('../kit');
const { place, skyCloud, tuft, flowers, TRACO, CORES } = require('./cenario');
const pessoas = require('./pessoas');
const mar = require('./mar');
const { tuti } = require('../tuti');

const AGUA = '#6FC3F2';
const AGUA_ESC = '#4FA9E0';
const PALHA = '#D9A066';
const PALHA_ESC = '#B8804A';
const PELE = '#F2C49B';

// ------------------------------------------------------------ desenhos de card (prancheta 1000 x 1000)
/** O rostinho do bebê, dormindo sorrindo; (cx, cy) é o centro da cabeça. */
const rostoBebe = (cx, cy, r) =>
  Ci(cx, cy, r, PELE) +
  P(`M${cx - r * 0.25} ${cy - r * 0.92} Q${cx} ${cy - r * 1.35} ${cx + r * 0.3} ${cy - r * 0.9} Q${cx + r * 0.05} ${cy - r * 0.75} ${cx - r * 0.25} ${cy - r * 0.92}Z`, '#7A4A2B') +
  L(`M${cx - r * 0.5} ${cy - r * 0.05} Q${cx - r * 0.33} ${cy + r * 0.12} ${cx - r * 0.16} ${cy - r * 0.05} M${cx + r * 0.16} ${cy - r * 0.05} Q${cx + r * 0.33} ${cy + r * 0.12} ${cx + r * 0.5} ${cy - r * 0.05}`, { sw: o(1) }) +
  L(`M${cx - r * 0.2} ${cy + r * 0.38} Q${cx} ${cy + r * 0.58} ${cx + r * 0.2} ${cy + r * 0.38}`, { sw: o(1) }) +
  Ci(cx - r * 0.58, cy + r * 0.3, r * 0.16, '#FF9DB0', { sw: 0, opacity: 0.7 }) + Ci(cx + r * 0.58, cy + r * 0.3, r * 0.16, '#FF9DB0', { sw: 0, opacity: 0.7 });
/** O bebê enroladinho no pano, sozinho (para o card). */
const bebe = () =>
  shadow(500, 880, 280) + P('M300 520 C300 380 700 380 700 520 L680 800 C640 880 360 880 320 800Z', '#FFFFFF') + L('M330 600 Q500 660 670 600 M340 700 Q500 760 660 700', { color: '#CFE6FF', sw: o(1.4) }) + rostoBebe(500, 380, 170);

/** O trançado do cesto. */
const trancado = () => L('M230 620 Q500 680 770 620 M245 700 Q500 760 755 700 M270 780 Q500 830 730 780 M340 560 L360 850 M450 575 L460 870 M550 575 L540 870 M660 560 L640 850', { color: PALHA_ESC, sw: o(1.1) });
/** O corpo do cestinho. */
const cestoCorpo = () => shadow(500, 890, 330) + P('M200 540 L800 540 C800 760 720 880 500 880 C280 880 200 760 200 540Z', PALHA) + trancado() + R(170, 500, 660, 70, 35, '#E8B77E');
/** A tampa do cestinho (fechada, em cima da boca). */
const cestoTampa = () => P('M190 520 C230 330 770 330 810 520Z', '#E8B77E') + L('M300 470 Q500 400 700 470 M260 510 Q500 450 740 510', { color: PALHA_ESC, sw: o(1.1) }) + Ci(500, 370, 30, PALHA_ESC);
/** O bebê dentro do cestinho (aparece por cima da borda). */
const bebeNoCesto = () => P('M330 560 C330 440 670 440 670 560Z', '#FFFFFF') + rostoBebe(500, 420, 130);
/** Cestinho fechado, com a tampa. */
const cestoFechado = () => cestoCorpo() + cestoTampa();
/** Cestinho aberto, com o bebê. */
const cestoComBebe = () => bebeNoCesto() + cestoCorpo();
/** O painel do "o que falta": o bebê no cestinho, sem o cobertor. */
const cestoSemCobertor = () => R(90, 90, 820, 820, 60, '#CFE6FF', { sw: 0 }) + cestoComBebe();
/** O cobertor que cai no cestinho na resposta (mesmas coordenadas do painel). */
const cobertorCai = () => P('M300 520 C380 470 620 470 700 520 L700 600 C620 650 380 650 300 600Z', '#FF8FB1') + L('M330 545 Q500 500 670 545 M330 585 Q500 540 670 585', { color: '#FFFFFF', sw: o(1.3) });
/** O cobertor dobrado, no card. */
const cobertor = () =>
  shadow(500, 860, 320) + R(200, 380, 600, 440, 60, '#FF8FB1') + L('M200 500 L800 500 M200 620 L800 620 M200 740 L800 740', { color: '#FFFFFF', sw: o(1.8) }) + P('M200 380 L800 380 L800 470 Q500 540 200 470Z', '#FFB3C8');

/** Pato de lado; `cor` é a cor das penas. */
function pato(cor = '#FFD23F', sombraCor = '#F4B824') {
  return (
    shadow(500, 880, 300) +
    P('M250 600 C250 420 470 400 600 470 C700 520 800 470 840 430 C860 620 760 840 500 840 C340 840 250 740 250 600Z', cor) +
    P('M420 600 C480 520 640 540 700 620 C640 720 480 720 420 600Z', sombraCor, { sw: o(0.8) }) +
    Ci(330, 400, 150, cor) +
    P('M200 400 L90 430 Q80 460 110 470 L210 460Z', '#FF8A3D') +
    Ci(300, 370, 22, '#3D2C4E', { sw: 0 }) + Ci(292, 362, 7, '#FFFFFF', { sw: 0 }) +
    Ci(370, 450, 26, '#FF9DB0', { sw: 0, opacity: 0.6 })
  );
}
const patinho = () => pato();
const pata = () => pato('#FFFFFF', '#E3DDF2');

/** Sapo de frente. */
const sapo = () =>
  shadow(500, 880, 300) +
  E(260, 800, 130, 60, '#3F9E60') + E(740, 800, 130, 60, '#3F9E60') +
  E(500, 640, 300, 230, '#5DBB7A') +
  E(500, 720, 190, 120, '#CFF1C8', { sw: o(0.8) }) +
  Ci(360, 400, 100, '#5DBB7A') + Ci(640, 400, 100, '#5DBB7A') +
  Ci(360, 395, 56, '#FFFFFF') + Ci(640, 395, 56, '#FFFFFF') + Ci(368, 400, 26, '#3D2C4E', { sw: 0 }) + Ci(648, 400, 26, '#3D2C4E', { sw: 0 }) +
  L('M360 580 Q500 680 640 580', { sw: o(1.2) }) +
  Ci(300, 600, 30, '#FF9DB0', { sw: 0, opacity: 0.6 }) + Ci(700, 600, 30, '#FF9DB0', { sw: 0, opacity: 0.6 });

/** Tartaruga de lado. */
const tartaruga = () =>
  shadow(500, 880, 320) +
  R(300, 760, 90, 110, 36, '#7CC96B') + R(600, 760, 90, 110, 36, '#7CC96B') +
  P('M730 640 C830 600 880 520 860 450 C820 400 740 430 720 520Z', '#7CC96B') +
  Ci(820, 480, 14, '#3D2C4E', { sw: 0 }) + L('M800 540 Q830 560 856 540', { sw: o(0.8) }) +
  P('M200 760 C200 480 360 380 500 380 C640 380 780 480 780 760Z', '#3F9E60') +
  L('M330 760 L400 560 L600 560 L670 760 M400 560 L440 420 M600 560 L560 420 M200 760 L780 760', { color: '#2F8F5A', sw: o(1.2) }) +
  P('M180 740 L200 700 L160 690Z', '#7CC96B');

/** Borboleta. */
const borboleta = () =>
  P('M500 500 C380 260 140 260 170 470 C190 600 380 600 500 500Z', '#FF8FB1') + P('M500 500 C620 260 860 260 830 470 C810 600 620 600 500 500Z', '#FF8FB1') +
  P('M500 520 C400 620 260 660 270 770 C300 860 440 800 500 560Z', '#FFD23F') + P('M500 520 C600 620 740 660 730 770 C700 860 560 800 500 560Z', '#FFD23F') +
  Ci(300, 430, 40, '#FFFFFF', { sw: o(0.7) }) + Ci(700, 430, 40, '#FFFFFF', { sw: o(0.7) }) +
  R(470, 380, 60, 320, 30, '#7A4A2B') + L('M490 380 Q450 300 410 290 M510 380 Q550 300 590 290', { sw: o(0.9) });

/** A coroinha da princesa (coordenadas da cabeça das pessoas). */
const coroinha = P('M-86 -150 L-86 -236 L-44 -196 L0 -250 L44 -196 L86 -236 L86 -150Z', '#FFD23F') + Ci(0, -182, 14, '#E25A52', { sw: o(0.5) });
/** A princesa: vestido rosa, cachos escuros e coroa. */
const princesa = () =>
  pessoas.marta({ robe: '#FF8FB1', robeDark: '#E86F95', sash: '#FFD23F', hat: coroinha });
/** A Miriã, irmã do bebê: vestido verde-água e cachos. */
const miria = () => pessoas.marta({ skin: '#EDB98C', skinShade: '#D99D6E', robe: '#3CC6B4', robeDark: '#27A896', sash: '#FFD23F', hat: '' });

/** "Verdade": o joinha verde. */
const verdade = () =>
  Ci(500, 500, 360, '#5DBB7A') +
  P('M330 500 L420 500 L420 720 L330 720Z', '#FFFFFF') +
  P('M440 500 C500 440 520 360 520 300 C560 280 620 300 620 370 L610 440 L720 440 C760 440 770 500 740 520 C770 540 760 590 730 600 C750 630 730 670 700 675 C710 710 690 730 650 730 L440 730Z', '#FFFFFF');
/** "Brincadeira": a carinha rindo. */
const brincadeira = () =>
  Ci(500, 500, 360, '#FFD23F') +
  L('M300 420 Q360 350 420 420 M580 420 Q640 350 700 420', { sw: o(1.8) }) +
  P('M300 540 Q500 580 700 540 C690 700 590 780 500 780 C410 780 310 700 300 540Z', '#3D2C4E') +
  P('M400 700 Q500 660 600 700 C570 760 530 780 500 780 C470 780 430 760 400 700Z', '#FF7A8A', { sw: 0 }) +
  P('M250 470 Q230 520 260 540 Q285 520 250 470Z', '#6FC3F2', { sw: o(0.7) }) + P('M750 470 Q770 520 740 540 Q715 520 750 470Z', '#6FC3F2', { sw: o(0.7) });

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
/** Um tufo de juncos; (cx, base) é o pé e `s` a escala. */
const juncos = (cx, base, s = 1) =>
  G(
    `translate(${cx},${base}) scale(${s})`,
    withOutline(o(1 / s), () =>
      [[-150, -300, -10], [-90, -400, -4], [-30, -340, 3], [40, -430, 6], [100, -330, 10], [160, -380, 14]]
        .map(([x, h, r]) => `<g transform="rotate(${r} ${x} 0)">${R(x - 12, h, 24, -h, 12, '#3F9E60')}${R(x - 22, h - 96, 44, 110, 22, '#8F5A2E')}</g>`)
        .join('') +
      P('M-200 0 Q-180 -160 -130 -230 Q-150 -100 -120 0Z', '#5DBB7A') + P('M210 0 Q200 -150 150 -210 Q160 -90 130 0Z', '#5DBB7A')
    )
  );

const RIO_TOPO = 700;
const RIO_BASE = 930;
/** A beira do rio: o céu, a outra margem, a água e o gramado da frente. */
function rioCru() {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  s += skyCloud(150, 150, 0.8) + skyCloud(1790, 176, 0.86);
  s += P(`M-20 ${RIO_TOPO - 60} Q480 ${RIO_TOPO - 120} 960 ${RIO_TOPO - 80} Q1480 ${RIO_TOPO - 40} 1940 ${RIO_TOPO - 100} L1940 ${RIO_TOPO + 30} L-20 ${RIO_TOPO + 30}Z`, CORES.GRASS_FAR);
  s += R(-20, RIO_TOPO, 1960, RIO_BASE - RIO_TOPO + 40, 0, AGUA);
  s += L(`M200 ${RIO_TOPO + 60} q40 -16 80 0 M700 ${RIO_TOPO + 40} q40 -16 80 0 M1250 ${RIO_TOPO + 70} q40 -16 80 0 M1650 ${RIO_TOPO + 44} q40 -16 80 0 M460 ${RIO_TOPO + 150} q40 -16 80 0 M1500 ${RIO_TOPO + 160} q40 -16 80 0`, { color: '#FFFFFF', sw: o(1.2), opacity: 0.8 });
  return s;
}
function margem() {
  let s = P(`M-20 ${RIO_BASE + 6} Q480 ${RIO_BASE - 46} 960 ${RIO_BASE - 12} Q1480 ${RIO_BASE + 22} 1940 ${RIO_BASE - 28} L1940 1100 L-20 1100Z`, CORES.GRASS);
  s += tuft(600, 970) + tuft(1480, 978) + tuft(820, 1000);
  s += P('M-20 1040 Q520 1000 1040 1036 Q1500 1066 1940 1026 L1940 1100 L-20 1100Z', CORES.GRASS_NEAR);
  s += flowers([[560, 1022, 1.1], [1420, 1016, 1.2], [900, 1046, 1]]);
  return s;
}
/** Fundo das cenas de cards: o rio, sem nada na frente dos cards. */
const fundoNeve = () => withOutline(TRACO, () => rioCru() + margem()) + juncos(1810, 970, 0.52) + '<g id="neveF"></g>';
const flocos = () => '';

/** Desafio 1 — quem está no cestinho? O cestinho grande na água: corpo (`cestoC`), tampa (`cestoT`) e bebê (`cestoB`). */
const CESTO = { x: 1120, base: 1010, s: 0.62 };
function cenaCesto() {
  const c = CESTO;
  let s = withOutline(TRACO, () => rioCru());
  s += juncos(560, 800, 0.9) + juncos(1720, 790, 1);
  s += `<g id="cesto">` +
    `<g id="cestoB">${withOutline(TRACO, () => sobre(bebeNoCesto, c.x, c.base, c.s))}</g>` +
    `<g id="cestoC">${withOutline(TRACO, () => sobre(cestoCorpo, c.x, c.base, c.s))}</g>` +
    `<g id="cestoT">${withOutline(TRACO, () => sobre(cestoTampa, c.x, c.base, c.s))}</g></g>`;
  s += withOutline(TRACO, () => R(-20, RIO_BASE - 6, 1960, 30, 0, AGUA_ESC, { sw: 0, opacity: 0.55 }) + margem());
  return s;
}

/** Desafio 12 — Achar: a Miriã (`oculta`) espia de trás dos juncos (`arvoreEsc`). */
const ESCONDERIJO = { x: 1480, dx: 150, chao: 1010, s: 0.42, arvore: { x: 1480, y: 1020 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => rioCru());
  s += withOutline(TRACO, () => sobre(cestoFechado, 620, 900, 0.22)) + withOutline(TRACO, () => margem());
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(miria, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${juncos(E_.arvore.x, E_.arvore.y, 1.25)}</g>`;
  return s;
}

/** Desafio 6 — Contar: seis patinhos nadando em fila (`p1` a `p6`), atrás do cestinho. */
const RENAS_X = [700, 860, 1020, 1180, 1340, 1500];
const PATO_Y = 900;
function cenaRenas() {
  let s = withOutline(TRACO, () => rioCru());
  s += withOutline(TRACO, () => sobre(cestoFechado, 1720, PATO_Y + 4, 0.2));
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => G(`translate(${x + 80},${PATO_Y - 144 + (i % 2 ? 14 : 0)}) scale(-0.16,0.16)`, patinho()))}</g>`;
  });
  s += withOutline(TRACO, () => R(-20, RIO_BASE - 6, 1960, 30, 0, AGUA_ESC, { sw: 0, opacity: 0.55 }) + margem());
  return s;
}

/** Desafio 2 — Comparar: debaixo d'água, o peixinho (`ov`, à esquerda) e o peixão (`ca`, à direita). */
const CHAO = 985;
const PEQUENO = { x: 900, s: 0.28 };
const GRANDE = { x: 1420, s: 0.66 };
function cenaComparar() {
  return withOutline(TRACO, () => {
    let s = R(0, 0, 1920, 1080, 0, '#4FA9E0', { sw: 0 }) + E(960, 0, 1400, 480, '#8FD3F7', { sw: 0, opacity: 0.7 });
    s += [[300, 300, 18], [360, 220, 12], [1700, 260, 16], [1660, 180, 10], [1100, 150, 12]].map(([x, y, r]) => Ci(x, y, r, '#E4F4FF', { sw: o(0.6), opacity: 0.9 })).join('');
    s += tube('M160 980 Q130 860 170 760 Q200 680 160 600', 26, '#3F9E60') + tube('M1820 990 Q1850 880 1810 780 Q1780 700 1820 620', 26, '#3F9E60');
    s += P(`M-20 ${CHAO - 30} Q500 ${CHAO - 60} 1000 ${CHAO - 30} Q1500 ${CHAO} 1940 ${CHAO - 40} L1940 1100 L-20 1100Z`, '#F3DFA8');
    s += `<g id="ov">${sobre(() => mar.peixinho('#FF8A3A'), PEQUENO.x, CHAO, PEQUENO.s)}</g>`;
    s += `<g id="ca">${sobre(() => mar.peixinho('#FF8A3A'), GRANDE.x, CHAO, GRANDE.s)}</g>`;
    return s;
  });
}

/**
 * Fundo dos reganchos: a viagem do cestinho pelo rio. `passo` vai de 0
 * (escondido nos juncos) a 3 (chegando perto da princesa, que acena na margem).
 */
const VIAGEM = [250, 440, 1450, 1560];
const fundoViagem = (passo) => () => {
  let s = withOutline(TRACO, () => rioCru());
  if (passo === 0) s += juncos(150, 830, 0.75);
  s += withOutline(TRACO, () => sobre(cestoFechado, VIAGEM[passo], 905, 0.22));
  if (passo === 0) s += juncos(350, 850, 0.8);
  s += withOutline(TRACO, () => R(-20, RIO_BASE - 6, 1960, 30, 0, AGUA_ESC, { sw: 0, opacity: 0.55 }) + margem());
  if (passo === 3) s += withOutline(TRACO, () => sobre(princesa, 1790, 1030, 0.36));
  return s;
};

/** Encerramento: a princesa com o cestinho do bebê e a Miriã (`o1`), e os patinhos no rio (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => rioCru());
  s += `<g id="o2">${withOutline(TRACO, () => G(`translate(800,${PATO_Y - 150}) scale(-0.17,0.17)`, pata()) + G(`translate(930,${PATO_Y - 120}) scale(-0.11,0.11)`, patinho()) + G(`translate(1030,${PATO_Y - 126}) scale(-0.11,0.11)`, patinho()))}</g>`;
  s += withOutline(TRACO, () => R(-20, RIO_BASE - 6, 1960, 30, 0, AGUA_ESC, { sw: 0, opacity: 0.55 }) + margem());
  s += juncos(1800, 960, 0.8);
  s += `<g id="o1">${withOutline(TRACO, () => sobre(princesa, 1280, 1030, 0.52) + sobre(cestoComBebe, 1470, 1030, 0.24) + sobre(miria, 1630, 1030, 0.4))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  bebe, cestoCorpo, cestoTampa, bebeNoCesto, cestoFechado, cestoComBebe, cestoSemCobertor, cobertorCai, cobertor, pato, patinho, pata, sapo, tartaruga, borboleta, princesa, miria, verdade, brincadeira, juncos,
  fundoNeve, flocos, fundoViagem, cenaCesto, CESTO, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaEncerramento, ESCONDERIJO, RENAS_X, CHAO, GRANDE, PEQUENO, RIO_TOPO, RIO_BASE,
};
