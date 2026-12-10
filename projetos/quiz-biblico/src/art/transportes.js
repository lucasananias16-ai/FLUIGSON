'use strict';
/**
 * Desenhos e cenários do Vídeo 39: os meios de transporte. Os transportes
 * (carro, ônibus, caminhão, avião, helicóptero, balão, trem, vagões, navio e
 * bote) e os três lugares do vídeo: a rua da cidade, o céu e o mar com o
 * trilho. As cenas têm os mesmos nomes e `id` das dos outros vídeos.
 *
 * `fundos[lugar]` é o fundo das cenas de cards de cada lugar ('rua', 'ceu' ou
 * 'mar'), e `flocos(tG, lugar)` desenha, a cada quadro, o que passa ao fundo:
 * um carrinho na rua, uma nuvem no céu, um barquinho no mar.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, cloud, shadow } = require('../kit');
const { place, skyCloud, sun, TRACO, CORES } = require('./cenario');
const tp = require('./tempestade');
const { tuti } = require('../tuti');

const LINE = '#3D2C4E';
const VIDRO = '#BDE5FF';
const PNEU = '#3D2C4E';
const ARO = '#C9C3D6';
const f = (v) => Math.round(v * 10) / 10;

// ------------------------------------------------------------ transportes (prancheta 1000 x 1000, de lado, indo para a direita)
const roda = (x, y, r) => Ci(x, y, r, PNEU) + Ci(x, y, r * 0.5, ARO) + Ci(x, y, r * 0.16, PNEU, { sw: 0 });
/** Carro; `cor` é a lataria. */
const carroCor = (cor, corEsc) => () =>
  shadow(500, 880, 380) +
  P('M110 760 L110 600 C110 560 150 540 200 530 L300 360 C320 320 360 300 400 300 L620 300 C670 300 700 320 730 360 L820 520 C880 530 900 570 900 620 L900 760Z', cor) +
  P('M340 370 L280 520 L480 520 L480 370Z', VIDRO) + P('M530 370 L530 520 L760 520 L690 380 C680 372 670 370 660 370Z', VIDRO) +
  L('M110 660 L900 660', { color: corEsc, sw: o(1.4) }) + R(830, 580, 70, 50, 18, '#FFE27A') + R(110, 590, 40, 50, 14, '#FF8A8A') +
  roda(300, 770, 100) + roda(720, 770, 100);
const carro = carroCor('#E25A52', '#C2443D');
const carrinhoAzul = carroCor('#4DA3FF', '#2E86E6');
/** Ônibus amarelo. */
const onibus = () =>
  shadow(500, 880, 420) + R(70, 280, 860, 500, 60, '#FFD23F') + R(70, 640, 860, 60, 0, '#F4B824', { sw: 0 }) +
  [130, 300, 470, 640].map((x) => R(x, 350, 140, 170, 20, VIDRO)).join('') + R(810, 350, 90, 330, 20, VIDRO) + R(880, 620, 50, 50, 14, '#FFE27A') +
  roda(260, 790, 90) + roda(740, 790, 90) + R(70, 280, 860, 500, 60, 'none', {});
/** O caminhão comprido, sem as rodas (para o contar). As rodas ficam em RODAS. */
const RODAS = [[170, 800], [310, 800], [560, 800], [700, 800], [840, 800]];
const caminhaoCorpo = () =>
  shadow(500, 880, 460) + R(60, 330, 640, 420, 30, '#5DBB7A') + L('M220 350 L220 730 M380 350 L380 730 M540 350 L540 730', { color: '#3F9E60', sw: o(1.2) }) +
  P('M700 750 L700 430 L850 430 C900 430 930 470 950 540 L950 750Z', '#4DA3FF') + P('M740 470 L740 580 L920 580 C900 510 880 470 850 470Z', VIDRO) + R(900, 640, 50, 44, 14, '#FFE27A') + R(40, 730, 920, 40, 16, '#8A93A8');
const caminhao = () => caminhaoCorpo() + RODAS.map(([x, y]) => roda(x, y, 66)).join('');
const bicicleta = tp.bicicleta;
/** Avião, de lado. */
const aviao = () =>
  P('M210 380 L120 180 L230 180 L360 400Z', '#E25A52') +
  P('M100 480 C100 420 160 400 240 400 L720 400 C840 400 920 450 920 520 C920 580 860 620 760 620 L240 620 C160 620 100 560 100 480Z', '#FFFFFF') +
  P('M100 520 L920 520 C920 580 860 620 760 620 L240 620 C160 620 100 580 100 520Z', '#4DA3FF', { sw: 0 }) +
  P('M760 420 C820 430 860 460 880 500 L740 500 L740 420Z', VIDRO) + [300, 400, 500, 600].map((x) => Ci(x, 470, 28, VIDRO)).join('') +
  P('M400 560 L250 800 L400 800 L620 560Z', '#E25A52') + P('M100 480 C100 420 160 400 240 400 L720 400 C840 400 920 450 920 520 C920 580 860 620 760 620 L240 620 C160 620 100 560 100 480Z', 'none', {});
/** Helicóptero, de lado. */
const helicoptero = () =>
  L('M150 250 L850 250', { color: LINE, sw: o(4.6) }) + L('M150 250 L850 250', { color: '#8A93A8', sw: o(2.6) }) + R(480, 250, 40, 110, 10, '#8A93A8') +
  tube('M330 540 L110 480', 40, '#FFB23A') + P('M70 400 L150 400 L150 560 L70 560Z', '#FFB23A') +
  P('M300 520 C300 400 400 340 540 340 C700 340 800 420 800 540 C800 640 720 700 560 700 L400 700 C340 700 300 620 300 520Z', '#FFB23A') +
  P('M560 380 C680 390 750 450 760 540 L560 540Z', VIDRO) + L('M400 700 L360 800 M620 700 L660 800 M260 800 L760 800', { color: LINE, sw: o(3.6) }) + L('M260 800 L760 800', { color: '#8A93A8', sw: o(1.8) });
/** Balão de ar quente, com a cestinha. */
const balaoCesta = () => R(430, 760, 140, 110, 20, '#C98A4B') + L('M450 800 L550 800 M430 760 L390 640 M570 760 L610 640', { sw: o(1.2) });
const balaoBola = () =>
  P('M500 100 C720 100 860 260 860 420 C860 560 700 640 610 660 L390 660 C300 640 140 560 140 420 C140 260 280 100 500 100Z', '#E25A52') +
  P('M500 100 C590 100 660 260 660 420 C660 560 620 640 590 660 L410 660 C380 640 340 560 340 420 C340 260 410 100 500 100Z', '#FFD23F', { sw: o(0.8) }) +
  P('M500 100 C530 100 550 260 550 420 C550 560 540 640 530 660 L470 660 C460 640 450 560 450 420 C450 260 470 100 500 100Z', '#4DA3FF', { sw: o(0.8) });
const balao = () => balaoCesta() + balaoBola();
/** A locomotiva do trem. */
const trem = () =>
  shadow(500, 880, 420) + R(120, 200, 300, 560, 30, '#E25A52') + R(170, 260, 200, 180, 20, VIDRO) + R(90, 160, 360, 60, 24, '#C2443D') +
  P('M420 760 L420 420 L800 420 C860 420 900 460 900 520 L900 760Z', '#4DA3FF') + R(660, 260, 90, 170, 20, '#3D2C4E') + R(630, 220, 150, 60, 24, '#8A93A8') +
  cloud([[760, 150, 46], [830, 100, 56], [900, 60, 40]]) + P('M900 760 L980 760 L900 640Z', '#FFD23F') + R(80, 740, 840, 44, 18, '#8A93A8') +
  roda(230, 800, 84) + roda(480, 800, 84) + roda(730, 800, 84);
/** Um vagão do trem; `cor` é a cor dele. */
const vagaoCor = (cor, corEsc) => () =>
  shadow(500, 880, 400) + R(110, 300, 780, 440, 40, cor) + R(110, 300, 780, 70, 30, corEsc) + [190, 420, 650].map((x) => R(x, 430, 160, 150, 20, VIDRO)).join('') +
  R(60, 660, 60, 40, 12, '#8A93A8') + R(880, 660, 60, 40, 12, '#8A93A8') + R(90, 730, 820, 44, 18, '#8A93A8') + roda(280, 800, 80) + roda(720, 800, 80);
const vagaoAzul = vagaoCor('#4DA3FF', '#2E86E6');
const vagaoVermelho = vagaoCor('#E25A52', '#C2443D');
const vagaoVerde = vagaoCor('#5DBB7A', '#3F9E60');
/** Navio grande, com chaminés. */
const navio = () =>
  shadow(500, 900, 420) + R(560, 200, 90, 200, 16, '#E25A52') + R(400, 240, 90, 160, 16, '#E25A52') + R(560, 200, 90, 50, 10, '#3D2C4E') + R(400, 240, 90, 50, 10, '#3D2C4E') +
  R(280, 380, 480, 180, 20, '#FFFFFF') + [330, 440, 550, 660].map((x) => Ci(x, 470, 30, VIDRO)).join('') +
  P('M80 540 L920 540 L840 800 C830 830 800 850 760 850 L240 850 C200 850 170 830 160 800Z', '#4DA3FF') + L('M110 640 L890 640', { color: '#FFFFFF', sw: o(2) });
/** Bote a remo, pequeno. */
const bote = () =>
  shadow(500, 900, 340) + tube('M360 420 L200 800', 26, '#C98A4B') + E(190, 820, 50, 80, '#C98A4B', { rot: 20 }) +
  P('M130 560 L870 560 C860 720 760 820 500 820 C240 820 140 720 130 560Z', '#FFB23A') + R(100, 520, 800, 70, 34, '#F08C1E') + L('M260 680 Q500 740 740 680', { color: '#F08C1E', sw: o(1.6) });
const barco = tp.barco;
/** O semáforo; `aceso` é 'vermelho' ou 'verde'. */
const semaforo = (aceso) => R(470, 560, 60, 330, 20, '#8A93A8') + R(370, 120, 260, 470, 60, '#3D2C4E') + Ci(500, 220, 70, aceso === 'vermelho' ? '#E25A52' : '#6B3B3B') + Ci(500, 400, 70, aceso === 'verde' ? '#5DBB7A' : '#35503F');
/** "Para": o carro parado no sinal vermelho. */
const cardPara = () => G('translate(480,60) scale(0.62)', withOutline(o(1 / 0.62), () => semaforo('vermelho'))) + G('translate(20,330) scale(0.62)', withOutline(o(1 / 0.62), carro));
/** "Corre": o carro com risquinhos de velocidade. */
const cardCorre = () => G('translate(250,230) scale(0.7)', withOutline(o(1 / 0.7), carro)) + L('M60 420 L260 420 M40 540 L230 540 M80 660 L250 660 M120 300 L290 300', { sw: o(2) });
/** "Voa": o carro de asinhas, no ar. */
const cardVoa = () =>
  P('M420 430 C300 250 150 250 110 360 C200 340 260 380 300 460Z', '#8FD3F7') + G('translate(160,170) scale(0.68)', withOutline(o(1 / 0.68), carro)) + P('M560 420 C600 240 740 200 820 280 C740 290 690 340 660 420Z', '#8FD3F7') +
  G('translate(120,760) scale(0.4)', cloud([[0, 0, 110], [150, -30, 130], [300, 10, 100]])) + G('translate(600,800) scale(0.34)', cloud([[0, 0, 110], [150, -30, 130], [300, 10, 100]]));
/** Quadrinhos de lugar para o desafio 11: a água, o trilho e o céu. */
const quadro = (ceuCor, dentro) => R(90, 90, 820, 820, 70, ceuCor) + dentro;
const cardAgua = () => quadro(CORES.SKY, P('M90 520 Q200 460 310 520 T530 520 T750 520 T910 500 L910 840 C910 880 880 910 840 910 L160 910 C120 910 90 880 90 840Z', '#4FA9E0') + L('M200 660 q50 -24 100 0 M520 740 q50 -24 100 0 M680 620 q50 -24 100 0', { color: '#FFFFFF', sw: o(1.8) }));
const trilho = (x0, x1, y, alt = 40) => {
  let s = '';
  for (let x = x0 + 20; x < x1; x += 70) s += R(x, y - alt * 0.5, 30, alt * 1.6, 6, '#A66A34');
  return s + R(x0, y, x1 - x0, 14, 6, '#8A93A8') + R(x0, y + alt * 0.6, x1 - x0, 14, 6, '#8A93A8');
};
const cardTrilho = () => quadro(CORES.SKY, P('M90 600 L910 600 L910 840 C910 880 880 910 840 910 L160 910 C120 910 90 880 90 840Z', CORES.GRASS) + trilho(90, 910, 700, 60));
const cardCeu = () => quadro('#8FD3F7', G('translate(170,330) scale(0.6)', cloud([[0, 0, 110], [150, -40, 140], [320, 10, 110]])) + G('translate(520,640) scale(0.5)', cloud([[0, 0, 110], [150, -40, 140], [320, 10, 110]])) + sun(720, 260, 80));

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const HORIZ = 700;
/** Um prédio; (x, base) é o canto de baixo à esquerda. */
function predio(x, base, w, h, cor) {
  let s = R(x, base - h, w, h, 10, cor);
  for (let yy = base - h + 30; yy < base - 60; yy += 80) for (let xx = x + 24; xx < x + w - 50; xx += 70) s += R(xx, yy, 40, 50, 8, VIDRO, { sw: o(0.6) });
  return s;
}
/** A rua da cidade: céu, prédios, calçada e o asfalto com a faixa. */
function ruaCru({ predios = true, sol = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  if (sol) s += `<g id="sol">${sun(300, 300, 66)}</g>`;
  s += `<g id="nv1">${skyCloud(760, 260, 0.7)}</g><g id="nv2">${skyCloud(1450, 240, 0.75)}</g>`;
  if (predios) s += predio(560, HORIZ, 200, 330, '#FFD9A8') + predio(780, HORIZ, 160, 240, '#CFE6FF') + predio(1300, HORIZ, 220, 380, '#E4DAFB') + predio(1540, HORIZ, 170, 260, '#FFD9E4') + predio(1730, HORIZ, 210, 340, '#CFF1E0');
  s += R(-20, HORIZ, 1960, 60, 0, '#D9D3E6');
  s += R(-20, HORIZ + 60, 1960, 340, 0, '#8E8AA6');
  for (let x = 40; x < 1920; x += 220) s += R(x, HORIZ + 210, 120, 22, 8, '#FFD23F', { sw: 0 });
  return s;
}
/** O céu: quase tudo azul, com nuvens, e um morrinho de grama embaixo para a Tuti pisar. */
function ceuCru({ sol = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, '#9FDCFF', { sw: 0 });
  if (sol) s += `<g id="sol">${sun(1700, 310, 70)}</g>`;
  s += `<g id="nv1">${skyCloud(300, 300, 0.9)}${skyCloud(1250, 560, 0.7)}</g><g id="nv2">${skyCloud(900, 260, 0.75)}${skyCloud(560, 620, 0.6)}</g>`;
  s += P('M-20 960 Q480 900 960 940 Q1440 980 1940 930 L1940 1100 L-20 1100Z', CORES.GRASS);
  return s;
}
/** O mar com o trilho na frente: céu, água verde-água, a beira de grama e o trilho do trem. */
function marCru({ sol = true, comTrilho = true } = {}) {
  let s = R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 });
  if (sol) s += `<g id="sol">${sun(1650, 300, 66)}</g>`;
  s += `<g id="nv1">${skyCloud(300, 260, 0.75)}</g><g id="nv2">${skyCloud(1050, 240, 0.7)}</g>`;
  s += R(-20, HORIZ - 40, 1960, 260, 0, '#5CC9C0') + L(`M260 ${HORIZ + 20} q40 -16 80 0 M800 ${HORIZ + 60} q40 -16 80 0 M1300 ${HORIZ + 10} q40 -16 80 0 M1680 ${HORIZ + 70} q40 -16 80 0`, { color: '#FFFFFF', sw: o(1.2), opacity: 0.85 });
  s += P(`M-20 ${HORIZ + 190} Q480 ${HORIZ + 150} 960 ${HORIZ + 180} Q1480 ${HORIZ + 210} 1940 ${HORIZ + 170} L1940 1100 L-20 1100Z`, CORES.GRASS);
  if (comTrilho) s += trilho(-20, 1940, 1000, 36);
  return s;
}
const CRU = { rua: ruaCru, ceu: ceuCru, mar: marCru };
/** Fundos das cenas de cards, um por lugar; o que se mexe vem de `flocos`. */
const fundos = {
  rua: () => withOutline(TRACO, () => ruaCru({ predios: false, sol: false })) + '<g id="neveF"></g>',
  ceu: () => withOutline(TRACO, () => ceuCru({ sol: false })) + '<g id="neveF"></g>',
  mar: () => withOutline(TRACO, () => marCru({ sol: false })) + '<g id="neveF"></g>',
};
const fundoNeve = fundos.rua;
// os desenhos que passam ao fundo são feitos uma vez só e depois só mudam de lugar
const pronto = {};
const mini = (nome, fn, s) => (pronto[nome] = pronto[nome] || withOutline(TRACO / s, fn));
/** O que passa ao fundo a cada quadro: um carrinho na rua, uma nuvem no céu, um barquinho no mar. */
function flocos(tG, lugar = 'rua') {
  const vai = (vel, larg) => ((tG * vel) % (1920 + larg * 2)) - larg; // atravessa a tela da esquerda para a direita e recomeça
  if (lugar === 'ceu') return `<g transform="translate(${f(vai(60, 300))},${f(820 + 6 * Math.sin(tG))}) scale(0.5)" opacity="0.9">${mini('nuvem', () => cloud([[0, 0, 90], [130, -30, 110], [270, 10, 90]]), 0.5)}</g>`;
  if (lugar === 'mar') return `<g transform="translate(${f(vai(70, 260))},${f(HORIZ - 130 + 8 * Math.sin(tG * 1.7))}) scale(0.24)">${mini('bote', bote, 0.24)}</g>`;
  return `<g transform="translate(${f(vai(260, 300))},${HORIZ - 70}) scale(0.26)">${mini('carrinho', carrinhoAzul, 0.26)}</g>`;
}

/** Desafio 2 — Comparar: o caminhão (`ca`, à esquerda) e o carrinho (`ov`, à direita). */
const CHAO = 985;
const GRANDE = { x: 900, s: 0.62 };
const PEQUENO = { x: 1500, s: 0.3 };
function cenaComparar() {
  let s = withOutline(TRACO, () => ruaCru());
  s += `<g id="ca">${withOutline(TRACO, () => sobre(caminhao, GRANDE.x, CHAO, GRANDE.s))}</g>`;
  s += `<g id="ov">${withOutline(TRACO, () => sobre(carrinhoAzul, PEQUENO.x, CHAO, PEQUENO.s))}</g>`;
  return s;
}

/** Desafio 4 — Contar: o caminhão grande, com as cinco rodas em grupos (`p1` a `p5`). */
const CAMINHAO = { x: 1120, base: 830, s: 0.9 };
const RENAS_X = RODAS.map(([x]) => CAMINHAO.x + (x - 500) * CAMINHAO.s);
const RODA_Y = CAMINHAO.base - (900 - 800) * CAMINHAO.s;
function cenaRenas() {
  const c = CAMINHAO;
  let s = withOutline(TRACO, () => ruaCru({ predios: false }));
  s += withOutline(TRACO, () => sobre(caminhaoCorpo, c.x, c.base, c.s));
  RODAS.forEach(([x, y], i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(() => roda(x, y, 66), c.x, c.base, c.s))}</g>`;
  });
  return s;
}

/** Desafio 6 — Voar: o avião grande no céu (`sobe`), que as cenas inclinam para um lado e para o outro. */
const AVIAO = { x: 1200, y: 560, s: 0.7 };
function cenaVoo() {
  const a = AVIAO;
  let s = withOutline(TRACO, () => ceuCru());
  s += `<g id="sobe">${withOutline(TRACO, () => place(aviao, a.x - 500 * a.s, a.y - 500 * a.s, a.s))}</g>`;
  return s;
}

/** Desafio 8 — Achar: o balão (`oculta`) com a cestinha aparecendo embaixo da nuvem grande (`arvoreEsc`). */
const ESCONDERIJO = { x: 1400, dx: 0, chao: 850, s: 0.44, arvore: { x: 1400, y: 640 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => ceuCru());
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(balao, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${withOutline(TRACO, () => G(`translate(${E_.arvore.x},${E_.arvore.y - 110})`, cloud([[-250, 20, 130], [-110, -70, 170], [80, -60, 180], [250, 20, 140], [0, 60, 170], [-140, 70, 130], [150, 80, 130]])))}</g>`;
  return s;
}

/**
 * Fundo dos reganchos. 0: a rua, com o ônibus e o carro; 1: o céu, com o
 * avião e o balão; 2: o céu, com o helicóptero (metade); 3: o mar, com o
 * navio, e o trem no trilho; 4: a rua, com a largada da corrida.
 */
const fundoViagem = (passo) => () => {
  if (passo === 0) return withOutline(TRACO, () => ruaCru()) + withOutline(TRACO, () => sobre(onibus, 1560, 1040, 0.36) + sobre(carro, 300, 1040, 0.28));
  if (passo === 1) return withOutline(TRACO, () => ceuCru()) + withOutline(TRACO, () => place(aviao, 1380, 420, 0.4) + sobre(balao, 280, 760, 0.3));
  if (passo === 2) return withOutline(TRACO, () => ceuCru()) + withOutline(TRACO, () => place(helicoptero, 1420, 420, 0.38) + place(aviao, 120, 480, 0.3));
  if (passo === 3) return withOutline(TRACO, () => marCru()) + withOutline(TRACO, () => sobre(navio, 1560, HORIZ + 40, 0.3) + sobre(trem, 300, 1030, 0.3));
  return withOutline(TRACO, () => ruaCru()) + withOutline(TRACO, () => sobre(bicicleta, 220, 1040, 0.2) + sobre(carro, 420, 1050, 0.24) + sobre(onibus, 1620, 1040, 0.34));
};

/** Encerramento: a rua com todos os transportes. Os da rua (`o1`) e os do céu (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => ruaCru());
  s += `<g id="o2">${withOutline(TRACO, () => place(aviao, 900, 150, 0.3) + sobre(balao, 1640, 420, 0.24))}</g>`;
  s += `<g id="o1">${withOutline(TRACO, () => sobre(onibus, 1500, 1010, 0.4) + sobre(carro, 1000, 1040, 0.3) + sobre(bicicleta, 720, 1050, 0.2))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  carro, carrinhoAzul, onibus, caminhao, caminhaoCorpo, roda, RODAS, bicicleta, aviao, helicoptero, balao, trem, vagaoAzul, vagaoVermelho, vagaoVerde, navio, bote, barco, semaforo, cardPara, cardCorre, cardVoa, cardAgua, cardTrilho, cardCeu, trilho,
  ruaCru, ceuCru, marCru, CRU, fundos, fundoNeve, flocos, fundoViagem, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaVoo, AVIAO, cenaEncerramento,
  ESCONDERIJO, RENAS_X, RODA_Y, CHAO, GRANDE, PEQUENO, CAMINHAO,
};
