'use strict';
/**
 * Desenhos e cenários do Vídeo 25: as Luzes de Natal. A sala à noite com a
 * árvore grande, as lâmpadas (acesas e apagadas), os enfeites em forma de
 * círculo, triângulo e quadrado, o presente com e sem laço, a roda e a asa.
 * As cenas têm os mesmos nomes e `id` das dos outros vídeos de Natal.
 */
const { o, withOutline, P, E, Ci, R, L, G, sparkle, shadow } = require('../kit');
const { place, TRACO } = require('./cenario');
const objetos = require('./objetos');
const sala = require('./sala');
const vp = require('./vespera');
const { tuti } = require('../tuti');

const CORES = { vermelha: '#E25A52', azul: '#4DA3FF', amarela: '#FFD23F', verde: '#3CA567', rosa: '#FF8FB1', laranja: '#FF8A3D', roxa: '#9B7EDE' };
const APAGADA = '#B9B4C6';

// ------------------------------------------------------------ desenhos de card (prancheta 1000 x 1000)
/** Lâmpada de Natal; `acesa: false` deixa cinza e sem brilho. */
function lampada(cor = CORES.amarela, { acesa = true } = {}) {
  return (
    shadow(500, 900, 200) +
    R(430, 130, 140, 150, 30, '#3F9E60') +
    L('M430 190 L570 190 M430 240 L570 240', { color: '#2F8F5A', sw: o(0.8) }) +
    P('M500 270 C320 380 290 650 500 870 C710 650 680 380 500 270Z', acesa ? cor : APAGADA) +
    E(425, 480, 38, 96, '#FFFFFF', { sw: 0, opacity: acesa ? 0.5 : 0.25, rot: 14 }) +
    (acesa ? sparkle(190, 300, 36, 0, '#FFD23F') + sparkle(830, 600, 30, 12, '#FFD23F') + sparkle(800, 240, 22, 0, '#FFFFFF') : '')
  );
}
const lampadaDe = (cor, opts) => () => lampada(cor, opts);

/** O ganchinho dourado de todo enfeite. */
const gancho = () => R(450, 120, 100, 80, 18, '#FFD23F') + L('M500 120 C500 60 560 60 560 100', { sw: o(1) });
/** Enfeite redondo (círculo). */
const enfeiteCirculo = (cor = CORES.vermelha) => () =>
  shadow(500, 900, 240) + gancho() + Ci(500, 530, 320, cor) + E(380, 400, 60, 100, '#FFFFFF', { sw: 0, opacity: 0.4, rot: 25 }) + L('M200 600 Q500 700 800 600', { color: '#FFFFFF', sw: o(1.4), opacity: 0.7 });
/** Enfeite quadrado. */
const enfeiteQuadrado = (cor = CORES.vermelha) => () =>
  shadow(500, 900, 250) + gancho() + R(200, 220, 600, 600, 60, cor) + R(270, 290, 110, 190, 40, '#FFFFFF', { sw: 0, opacity: 0.4 }) + L('M200 620 L800 620', { color: '#FFFFFF', sw: o(1.4), opacity: 0.7 });
/** O pinheirinho: um enfeite em forma de triângulo. */
const pinheirinho = () =>
  shadow(500, 900, 250) + gancho() + R(455, 760, 90, 110, 16, '#8F5A2E') + P('M500 190 L820 780 Q830 800 800 800 L200 800 Q170 800 180 780Z', '#3CA567') +
  [[500, 430, '#FFD23F'], [400, 620, '#E25A52'], [600, 640, '#4DA3FF']].map(([x, y, c]) => Ci(x, y, 34, c, { sw: o(0.7) })).join('');

/** Caixa de presente; `laco` põe o laço em cima. */
const LACO_COR = '#FFD23F';
const lacoEm = () =>
  P('M500 330 C400 180 240 170 230 300 C230 420 400 410 500 330Z', LACO_COR) + P('M500 330 C600 180 760 170 770 300 C770 420 600 410 500 330Z', LACO_COR) + R(450, 280, 100, 100, 34, '#F4B824');
function caixaPresente({ laco = true } = {}) {
  return (
    shadow(500, 900, 330) +
    R(220, 470, 560, 410, 30, '#E25A52') +
    R(190, 360, 620, 130, 30, '#F0716A') +
    R(450, 360, 100, 520, 0, LACO_COR) +
    (laco ? lacoEm() : '')
  );
}
/** O painel do "o que falta": o presente sem o laço. */
const presenteSemLaco = () => R(90, 90, 820, 820, 60, '#DCEFE4', { sw: 0 }) + caixaPresente({ laco: false });
/** O laço que cai no presente na resposta (mesmas coordenadas do painel). */
const lacoCai = () => lacoEm();
/** O laço sozinho, no card. */
const lacoCard = () => shadow(500, 860, 260) + G('translate(-250,120) scale(1.5)', lacoEm());
/** Uma roda de carrinho. */
const roda = () =>
  shadow(500, 900, 260) + Ci(500, 530, 330, '#3B3548') + Ci(500, 530, 210, '#D9D4E6') + Ci(500, 530, 60, '#8F8AA0') +
  L('M500 320 L500 740 M290 530 L710 530 M352 382 L648 678 M648 382 L352 678', { color: '#8F8AA0', sw: o(1.6) });
/** Uma asa de passarinho. */
const asa = () =>
  shadow(500, 880, 280) +
  P('M190 330 C420 190 760 230 850 420 C760 440 700 480 690 540 C620 540 570 580 560 640 C490 630 440 670 430 730 C300 700 190 560 190 330Z', '#FFFFFF') +
  L('M330 400 Q470 430 560 640 M440 360 Q600 400 690 540', { color: '#CFE6FF', sw: o(1.2) });
/** A árvore de Natal no card (para a sombra). */
const arvoreCard = () => shadow(500, 900, 300) + sala.arvore(500, 880, 700, { bolas: 5, estrela: true });

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
/** Fundo das cenas de cards: a sala, sem a janela. */
const fundoNeve = vp.fundoNeve;
const flocos = () => '';

/** A janela da noite (só onde não fica atrás de card nem de relógio). */
const janela = (x, y) =>
  withOutline(TRACO, () =>
    R(x, y, 280, 250, 26, '#27386E') + E(x + 140, y + 220, 140, 40, '#E4EFFB', { sw: 0 }) + [[60, 70], [190, 50], [130, 140], [230, 150]].map(([dx, dy]) => Ci(x + dx, y + dy, 7, '#FFFFFF', { sw: 0 })).join('') +
    R(x, y, 280, 250, 26, 'none') + L(`M${x + 140} ${y} L${x + 140} ${y + 250} M${x} ${y + 125} L${x + 280} ${y + 125}`, { sw: o(1.1) }));

/** Desafio 1 — a árvore grande, sem luzes (a cena desenha as lâmpadas por cima). */
const ARVORE = { x: 1200, base: 1000, alt: 760 };
const cenaCor = () => fundoNeve() + janela(1570, 230) + sala.arvore(ARVORE.x, ARVORE.base, ARVORE.alt, { estrela: true });
/** As lâmpadas da árvore do desafio 1: as duas grandes são as da pergunta. */
const LAMPADAS = [
  { id: 'vermelha', x: 1055, y: 815, r: 54, cor: CORES.vermelha },
  { id: 'azul', x: 1350, y: 800, r: 54, cor: CORES.azul },
  { x: 1200, y: 900, r: 28, cor: CORES.amarela },
  { x: 1110, y: 655, r: 28, cor: CORES.rosa },
  { x: 1285, y: 650, r: 28, cor: CORES.verde },
  { x: 1200, y: 500, r: 26, cor: CORES.laranja },
  { x: 1200, y: 740, r: 24, cor: CORES.roxa },
];

/** Desafio 2 — Contar: sete lâmpadas num fio (`p1` a `p7`). */
const RENAS_X = [640, 800, 960, 1120, 1280, 1440, 1600];
const FIO_Y = 420;
function cenaRenas() {
  const cores = [CORES.vermelha, CORES.amarela, CORES.azul, CORES.verde, CORES.rosa, CORES.laranja, CORES.roxa];
  let s = fundoNeve();
  s += withOutline(TRACO, () => L(`M560 ${FIO_Y - 30} Q1120 ${FIO_Y + 40} 1680 ${FIO_Y - 30}`, { color: '#3B3548', sw: o(1.2) }));
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => place(lampadaDe(cores[i]), x - 100, FIO_Y - 16 + (i % 2 ? 14 : 0) - Math.abs(i - 3) * 6, 0.2))}</g>`;
  });
  return s;
}

/** Desafio 11 — Comparar: a estrela grande (`ca`, à esquerda) e a pequena (`ov`, à direita). */
const CHAO = 990;
const GRANDE = { x: 900, s: 0.6 };
const PEQUENO = { x: 1450, s: 0.26 };
function cenaComparar() {
  return fundoNeve() + withOutline(TRACO, () => `<g id="ov">${sobre(objetos.estrela, PEQUENO.x, CHAO, PEQUENO.s)}</g><g id="ca">${sobre(objetos.estrela, GRANDE.x, CHAO, GRANDE.s)}</g>`);
}

/** Encerramento: a árvore toda acesa, com a estrela no topo (`o1`), e os presentes (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = fundoNeve() + janela(1580, 250);
  s += `<g id="o1">${sala.arvore(1080, 1000, 720, { bolas: 5, luzes: true, estrela: true })}</g>`;
  s += `<g id="o2">${withOutline(TRACO, () => sobre(() => caixaPresente(), 1460, 1010, 0.26) + sobre(() => caixaPresente(), 760, 1020, 0.2))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau', { gorro: true }));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  CORES, APAGADA, lampada, lampadaDe, enfeiteCirculo, enfeiteQuadrado, pinheirinho, caixaPresente, presenteSemLaco, lacoCai, lacoCard, roda, asa, arvoreCard,
  fundoNeve, flocos, cenaCor, LAMPADAS, ARVORE, cenaAbertura, cenaRenas, cenaComparar, cenaEncerramento, RENAS_X, CHAO, GRANDE, PEQUENO,
};
