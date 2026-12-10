'use strict';
/**
 * Desenhos e cenários do Vídeo 38: a rainha Ester. É o primeiro vídeo dentro
 * de casa: o salão do palácio (colunas, janelas em arco, tapete), a cortina,
 * a rainha Ester (de frente, corajosa e, só na brincadeira, com medo), a
 * coroa com quatro joias, as taças, o colar, o anel, o trono, o banquinho e
 * o bolo. As cenas têm os mesmos nomes e `id` das dos outros vídeos.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, shadow } = require('../kit');
const { place, TRACO } = require('./cenario');
const pessoas = require('./pessoas');
const pasto = require('./pasto');
const dn = require('./daniel');
const z = require('./zaqueu');
const { tuti } = require('../tuti');

const LINE = '#3D2C4E';
const OURO = '#FFD23F';
const OURO_ESC = '#E0A93F';
const PAREDE = '#E9DDF7';
const PAREDE_ESC = '#D4C3EE';
const COLUNA = '#FFFFFF';
const CHAO_COR = '#C9B8E8';
const TAPETE = '#E25A52';
const CORTINA = '#D8433B';
const CORTINA_ESC = '#B5302A';
const JOIAS = ['#E25A52', '#4DA3FF', '#5DBB7A', '#B455C8']; // vermelha, azul, verde e roxa

// ------------------------------------------------------------ pessoas
/** A coroinha da rainha (nas coordenadas da cabeça). */
const coroinha = P('M-96 -150 L-96 -244 L-48 -200 L0 -262 L48 -200 L96 -244 L96 -150Z', OURO) + Ci(0, -190, 15, '#E25A52', { sw: o(0.5) }) + Ci(-58, -176, 10, '#4DA3FF', { sw: o(0.5) }) + Ci(58, -176, 10, '#5DBB7A', { sw: o(0.5) });
const ESTER = { skin: '#EDB98C', skinShade: '#D99D6E', robe: '#FF6FA5', robeDark: '#E8508A', sash: OURO, hair: 'cachos', hairColor: '#4A2E1F', hairShade: '#6A4632', hat: coroinha };
/** A rainha Ester: cachos escuros, coroa e vestido rosa. */
const ester = (over = {}) => pessoas.person(Object.assign({}, ESTER, over));
const esterAcena = () => ester({ armR: [740, 430], mouth: 'aberta' });
/** A Ester corajosa: os dois punhos para cima. */
const esterCoragem = () => ester({ armL: [290, 400], armR: [710, 400], mouth: 'aberta' });
/** A Ester com medo, correndo (só existe na brincadeira do último desafio): braços para cima, boca aberta e gotinhas. */
const esterMedo = () =>
  ester({ armL: [270, 330], armR: [730, 330], mouth: 'aberta', hat: coroinha + P('M-150 -60 Q-166 -24 -150 -6 Q-134 -24 -150 -60Z', '#6FC3F2', { sw: o(0.5) }) + P('M150 -60 Q166 -24 150 -6 Q134 -24 150 -60Z', '#6FC3F2', { sw: o(0.5) }) }) +
  L('M120 560 L220 560 M100 660 L210 660 M140 760 L230 760', { sw: o(1.6) });
const rei = dn.rei;

// ------------------------------------------------------------ objetos (prancheta 1000 x 1000)
/** O corpo da coroa grande, sem as joias. */
const coroaCorpo = () => shadow(500, 880, 340) + P('M180 820 L140 360 L320 540 L400 260 L500 500 L600 260 L680 540 L860 360 L820 820Z', OURO) + R(170, 740, 660, 100, 24, OURO_ESC) + L('M220 790 L780 790', { color: '#FFE680', sw: o(1.4) });
/** Onde fica cada uma das quatro joias da coroa. */
const JOIA_XY = [[250, 640], [410, 620], [590, 620], [750, 640]];
const joia = (i) => Ci(JOIA_XY[i][0], JOIA_XY[i][1], 52, JOIAS[i]) + Ci(JOIA_XY[i][0] - 16, JOIA_XY[i][1] - 18, 14, '#FFFFFF', { sw: 0, opacity: 0.8 });
const coroa = () => coroaCorpo() + [0, 1, 2, 3].map(joia).join('');
/** Taça: `cor` é a cor do copo. */
const taca = (cor, corEsc) => () =>
  shadow(500, 900, 240) + R(470, 560, 60, 260, 20, cor) + E(500, 840, 190, 46, corEsc) + P('M260 200 L740 200 C740 420 640 580 500 580 C360 580 260 420 260 200Z', cor) + E(500, 200, 240, 50, corEsc) + L('M330 300 C340 400 380 470 430 500', { color: '#FFFFFF', sw: o(2), opacity: 0.7 });
const tacaOuro = taca(OURO, OURO_ESC);
const tacaVermelha = taca('#E25A52', '#C2443D');
/** Colar de contas. */
const colar = () =>
  shadow(500, 900, 280) + L('M200 220 C200 620 360 780 500 780 C640 780 800 620 800 220', { color: OURO_ESC, sw: o(2) }) +
  [[205, 300], [225, 400], [265, 500], [320, 590], [395, 660], [605, 660], [680, 590], [735, 500], [775, 400], [795, 300]].map(([x, y], i) => Ci(x, y, 40, i % 2 ? '#4DA3FF' : '#FF6FA5')).join('') + P('M500 700 L590 800 L500 900 L410 800Z', '#5DBB7A');
/** Anel com pedra. */
const anel = () => shadow(500, 900, 240) + Ci(500, 620, 250, OURO) + Ci(500, 620, 160, '#CFE6FF') + Ci(500, 620, 160, 'none', {}) + P('M500 200 L620 320 L500 440 L380 320Z', '#4DA3FF') + L('M440 300 L500 250 L560 300', { color: '#FFFFFF', sw: o(1.4) });
/** O trono do rei: encosto alto, almofada e enfeites dourados. */
const trono = () =>
  shadow(500, 900, 320) + P('M260 880 L260 260 C260 120 740 120 740 260 L740 880Z', '#8B5FD0') + P('M300 620 L300 280 C300 190 700 190 700 280 L700 620Z', '#B58CE8', { sw: o(0.8) }) +
  Ci(260, 250, 46, OURO) + Ci(740, 250, 46, OURO) + Ci(500, 150, 40, OURO) + R(200, 600, 600, 110, 40, '#E25A52') + R(180, 560, 90, 330, 30, OURO_ESC) + R(730, 560, 90, 330, 30, OURO_ESC) + R(230, 700, 540, 190, 20, '#6F45B5');
/** Banquinho de madeira. */
const banquinho = () => shadow(500, 900, 300) + R(300, 620, 60, 270, 20, '#A66A34') + R(640, 620, 60, 270, 20, '#A66A34') + R(240, 540, 520, 110, 40, '#C98A4B') + L('M320 780 L680 780', { color: '#8F5A2E', sw: o(2.4) });
/** Bolo de festa, com cobertura e cereja. */
const bolo = () =>
  shadow(500, 900, 340) + R(180, 560, 640, 300, 40, '#F2C49B') + P('M180 600 C180 520 820 520 820 600 C820 660 760 700 720 650 C690 720 620 720 600 660 C570 730 490 730 470 660 C440 720 370 720 350 660 C320 710 240 700 220 650 C190 660 180 630 180 600Z', '#FF8FB1') +
  R(280, 380, 440, 190, 36, '#F2C49B') + P('M280 420 C280 350 720 350 720 420 C720 470 670 490 640 450 C610 500 550 500 520 450 C490 500 420 500 400 450 C370 490 320 480 300 450 C284 450 280 440 280 420Z', '#FFFFFF') + Ci(500, 330, 46, '#E25A52') + L('M500 290 Q520 240 560 230', { sw: o(1.2) });
/** O palácio, de card: torres, portão e bandeiras. */
const palacio = () =>
  shadow(500, 900, 380) + R(200, 420, 600, 470, 14, '#FBEBC8') + R(120, 300, 170, 590, 14, '#F6DDB0') + R(710, 300, 170, 590, 14, '#F6DDB0') +
  P('M100 310 L205 150 L310 310Z', '#8B5FD0') + P('M690 310 L795 150 L900 310Z', '#8B5FD0') + P('M360 420 L500 250 L640 420Z', '#B455C8') +
  P('M420 890 L420 660 Q500 560 580 660 L580 890Z', '#8F5A2E') + R(170, 420, 70, 100, 30, '#6FC3F2') + R(760, 420, 70, 100, 30, '#6FC3F2') + R(300, 520, 70, 100, 30, '#6FC3F2') + R(630, 520, 70, 100, 30, '#6FC3F2') +
  L('M205 150 L205 80 M795 150 L795 80', { sw: o(1.2) }) + P('M205 80 L270 100 L205 124Z', '#E25A52') + P('M795 80 L860 100 L795 124Z', '#E25A52');
/** "Cuidar do povo": a Ester com três pessoinhas e um coração. */
const cuidarPovo = () =>
  G('translate(190,60) scale(0.62)', withOutline(o(1 / 0.62), ester)) +
  [[200, '#4DA3FF'], [500, '#5DBB7A'], [800, '#FFB23A']].map(([x, cor]) => P(`M${x - 90} 900 C${x - 90} 760 ${x + 90} 760 ${x + 90} 900Z`, cor) + Ci(x, 720, 70, '#EDB98C') + P(`M${x - 70} 706 C${x - 70} 620 ${x + 70} 620 ${x + 70} 706 C${x + 30} 670 ${x - 30} 670 ${x - 70} 706Z`, '#5A3A28')).join('') +
  P('M800 300 C720 240 690 190 705 150 C720 110 775 105 800 150 C825 105 880 110 895 150 C910 190 880 240 800 300Z', '#E25A52');

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const PISO = 760; // onde a parede encontra o chão
/** Uma coluna branca de x, do teto ao piso. */
const coluna = (x) => R(x - 50, 150, 100, PISO - 150, 10, COLUNA) + R(x - 74, 120, 148, 44, 14, '#F4EEFB') + R(x - 74, PISO - 40, 148, 46, 14, '#F4EEFB') + L(`M${x - 20} 180 L${x - 20} ${PISO - 50} M${x + 20} 180 L${x + 20} ${PISO - 50}`, { color: PAREDE_ESC, sw: o(0.9) });
/** Uma janela em arco, com o céu lá fora. */
const janela = (x, y, w, h) => P(`M${x - w / 2} ${y + h} L${x - w / 2} ${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y + w / 2} L${x + w / 2} ${y + h}Z`, '#BDE5FF') + L(`M${x} ${y} L${x} ${y + h} M${x - w / 2} ${y + h * 0.55} L${x + w / 2} ${y + h * 0.55}`, { sw: o(1) });
/** O salão do palácio: parede lilás, colunas nas pontas, janelas e o chão com o tapete vermelho. */
function salaoCru({ janelas = true, tapete = true, colunas = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, PAREDE, { sw: 0 }) + R(0, 0, 1920, 130, 0, PAREDE_ESC, { sw: 0 });
  if (janelas) s += janela(760, 230, 200, 360) + janela(1160, 230, 200, 360);
  s += R(-20, PISO, 1960, 340, 0, CHAO_COR) + L(`M-20 ${PISO + 110} L1940 ${PISO + 110} M-20 ${PISO + 230} L1940 ${PISO + 230}`, { color: '#B5A2DC', sw: o(1) });
  if (tapete) s += P(`M700 ${PISO} L1220 ${PISO} L1520 1100 L400 1100Z`, TAPETE) + L(`M740 ${PISO} L470 1100 M1180 ${PISO} L1450 1100`, { color: OURO, sw: o(1.6) });
  if (colunas) s += coluna(120) + coluna(1800);
  return s;
}
/** Fundo das cenas de cards: o salão, sem janelas nem tapete atrás dos cards. */
const fundoNeve = () => withOutline(TRACO, () => salaoCru({ janelas: false, tapete: false, colunas: false })) + '<g id="neveF"></g>';
const fundoCalmo = fundoNeve;
const flocos = () => '';

/** A cortina fechada, com as pregas; ocupa de (x0, y0) a (x1, y1). */
function cortinaFechada(x0, y0, x1, y1) {
  let s = R(x0, y0, x1 - x0, y1 - y0, 10, CORTINA);
  for (let x = x0 + 70; x < x1; x += 70) s += L(`M${x} ${y0 + 40} Q${x + 12} ${(y0 + y1) / 2} ${x} ${y1 - 20}`, { color: CORTINA_ESC, sw: o(1.4) });
  s += R(x0 - 30, y0 - 30, x1 - x0 + 60, 70, 30, OURO) + [0.2, 0.4, 0.6, 0.8].map((k) => Ci(x0 + (x1 - x0) * k, y0 + 5, 16, OURO_ESC, { sw: o(0.6) })).join('');
  s += R(x0, y1 - 36, x1 - x0, 36, 6, OURO, { sw: o(0.8) });
  return s;
}
/**
 * Desafio 1 — quem está atrás da cortina? O fundo escuro do palco, a rainha
 * (`cestoB`), a cortina fechada (`cestoT`) e, por cima da cortina, a sombra
 * dela (`rabo`), que mexe até a cortina subir.
 */
const CESTO = { x: 1130, base: 1000, s: 0.62 };
const PALCO = { x0: 820, y0: 300, x1: 1440, y1: 1010 };
const PORTA = { h: PALCO.y1 - PALCO.y0 };
function cenaCesto() {
  const c = CESTO;
  const p = PALCO;
  let s = withOutline(TRACO, () => salaoCru({ janelas: false, tapete: false }));
  s += withOutline(TRACO, () => R(p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0, 10, '#4A3870') + E((p.x0 + p.x1) / 2, p.y1 - 20, 250, 40, '#6A54A0', { sw: 0 }));
  s += `<g id="cestoB">${withOutline(TRACO, () => sobre(esterAcena, c.x, c.base, c.s))}</g>`;
  s += `<g id="cestoT">${withOutline(TRACO, () => cortinaFechada(p.x0, p.y0, p.x1, p.y1))}</g>`;
  s += `<g id="rabo" opacity="0.55">${pasto.sombra(withOutline(TRACO, () => sobre(() => pessoas.person(Object.assign({}, ESTER, { shadow: false })), c.x, c.base, c.s)), 'silCortina')}</g>`;
  return s;
}

/** Desafio 2 — Contar: a coroa grande, com as quatro joias em grupos (`p1` a `p4`). */
const COROA = { x: 1150, base: 1000, s: 0.78 };
const RENAS_X = JOIA_XY.map(([x]) => COROA.x + (x - 500) * COROA.s);
const ESTRELA_Y = JOIA_XY.map(([, y]) => COROA.base - (900 - y) * COROA.s);
function cenaRenas() {
  const c = COROA;
  let s = withOutline(TRACO, () => salaoCru({ janelas: false, tapete: false }));
  s += withOutline(TRACO, () => sobre(coroaCorpo, c.x, c.base, c.s));
  for (let i = 0; i < 4; i++) s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(() => joia(i), c.x, c.base, c.s))}</g>`;
  return s;
}

/** Desafio 6 — Reverência: a rainha (`sobe`), que as cenas abaixam e levantam, e o rei ao lado. */
const REVERENCIA = { x: 1180, base: 1010, s: 0.54 };
function cenaReverencia() {
  const r = REVERENCIA;
  let s = withOutline(TRACO, () => salaoCru());
  s += withOutline(TRACO, () => sobre(trono, 1620, 1000, 0.46) + sobre(rei, 1480, 1010, 0.46));
  s += `<g id="sobe">${withOutline(TRACO, () => sobre(ester, r.x, r.base, r.s))}</g>`;
  return s;
}

/** Desafio 7 — Achar: o gatinho (`oculta`) com o rabo aparecendo atrás do trono (`arvoreEsc`). */
const ESCONDERIJO = { x: 1420, dx: 195, chao: 1010, s: 0.26, arvore: { x: 1420, y: 1020 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => salaoCru());
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(z.gato, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${withOutline(TRACO, () => sobre(trono, E_.arvore.x, E_.arvore.y, 0.62))}</g>`;
  return s;
}

/** Desafio 8 — Comparar: o trono (`ca`, à esquerda) e o banquinho (`ov`, à direita). */
const CHAO = 985;
const GRANDE = { x: 900, s: 0.66 };
const PEQUENO = { x: 1480, s: 0.3 };
function cenaComparar() {
  let s = withOutline(TRACO, () => salaoCru({ tapete: false, janelas: false }));
  s += `<g id="ca">${withOutline(TRACO, () => sobre(trono, GRANDE.x, CHAO, GRANDE.s))}</g>`;
  s += `<g id="ov">${withOutline(TRACO, () => sobre(banquinho, PEQUENO.x, CHAO, PEQUENO.s))}</g>`;
  return s;
}

/** Desafio 12 — Verdade ou brincadeira: o salão. */
const cenaCasa = () => withOutline(TRACO, () => salaoCru({ janelas: false }));

/** Bandeirinhas de festa, de x0 a x1, penduradas em y. */
const bandeirinhas = (x0, x1, y) => {
  let s = L(`M${x0} ${y} Q${(x0 + x1) / 2} ${y + 70} ${x1} ${y}`, { sw: o(1) });
  const cores = ['#E25A52', OURO, '#4DA3FF', '#5DBB7A', '#FF6FA5'];
  for (let i = 0; i < 9; i++) {
    const k = (i + 0.5) / 9;
    const x = x0 + (x1 - x0) * k;
    const yy = y + 70 * 4 * k * (1 - k) * 0.5 + 4;
    s += P(`M${x - 34} ${yy} L${x + 34} ${yy} L${x} ${yy + 70}Z`, cores[i % cores.length]);
  }
  return s;
};
/**
 * Fundo dos reganchos. 0: a rainha no salão; 1: a rainha preocupada, olhando
 * pela janela; 2: a rainha diante do rei no trono; 3: a mesa do jantar.
 */
const mesa = (x, y) => R(x - 280, y, 560, 40, 16, '#C98A4B') + R(x - 240, y + 40, 40, 150, 10, '#A66A34') + R(x + 200, y + 40, 40, 150, 10, '#A66A34') + P(`M${x - 290} ${y - 6} L${x + 290} ${y - 6} L${x + 270} ${y + 70} Q${x} ${y + 100} ${x - 270} ${y + 70}Z`, '#FFFFFF');
const fundoViagem = (passo) => () => {
  let s = withOutline(TRACO, () => salaoCru({ janelas: passo !== 2 }));
  if (passo === 0) s += withOutline(TRACO, () => sobre(esterAcena, 1560, 1030, 0.44));
  else if (passo === 1) s += withOutline(TRACO, () => sobre(() => ester({ gaze: [-0.8, -0.3], armR: [600, 560], armRFront: true }), 1560, 1030, 0.44));
  else if (passo === 2) s += withOutline(TRACO, () => sobre(trono, 1640, 1020, 0.5) + sobre(rei, 1640, 990, 0.4) + sobre(esterCoragem, 300, 1030, 0.42));
  else s += withOutline(TRACO, () => mesa(1560, 850) + sobre(bolo, 1560, 870, 0.16) + sobre(tacaOuro, 1420, 868, 0.1) + sobre(tacaOuro, 1700, 868, 0.1) + sobre(esterAcena, 300, 1030, 0.42));
  return s;
};

/** Encerramento: a festa no palácio. A rainha e o rei (`o1`), a mesa com o bolo e o gatinho (`o2`), e as bandeirinhas. */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => salaoCru());
  s += withOutline(TRACO, () => bandeirinhas(240, 1700, 170));
  s += `<g id="o2">${withOutline(TRACO, () => mesa(1560, 850) + sobre(bolo, 1560, 870, 0.18) + sobre(tacaOuro, 1400, 868, 0.1) + sobre(tacaOuro, 1720, 868, 0.1) + sobre(z.gato, 760, 1040, 0.18))}</g>`;
  s += `<g id="o1">${withOutline(TRACO, () => sobre(esterCoragem, 1000, 1010, 0.46) + sobre(rei, 1220, 1010, 0.46))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  ester, esterAcena, esterCoragem, esterMedo, rei, coroa, coroaCorpo, joia, tacaOuro, tacaVermelha, colar, anel, trono, banquinho, bolo, palacio, cuidarPovo, cortinaFechada, salaoCru, bandeirinhas, JOIAS,
  fundoNeve, fundoCalmo, flocos, fundoViagem, cenaCesto, CESTO, PORTA, PALCO, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaReverencia, REVERENCIA, cenaCasa, cenaEncerramento,
  ESCONDERIJO, RENAS_X, ESTRELA_Y, CHAO, GRANDE, PEQUENO,
};
