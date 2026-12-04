'use strict';
/**
 * Desenhos e cenários do Vídeo 27: os Presentes de Natal. As caixas de
 * presente de várias cores (com e sem laço), o embrulho em formato de bola, o
 * rolo de papel colorido, o carrinho sem a roda e a sala com a árvore e os
 * presentes. As cenas têm os mesmos nomes e `id` das dos outros vídeos de Natal.
 */
const { o, withOutline, P, E, Ci, R, L, G, shadow } = require('../kit');
const { place, TRACO } = require('./cenario');
const sala = require('./sala');
const vp = require('./vespera');
const of = require('./oficina');
const { tuti } = require('../tuti');

const CORES = { vermelho: ['#E25A52', '#F0716A', '#FFD23F'], azul: ['#4DA3FF', '#74B9FF', '#FFFFFF'], verde: ['#3CA567', '#5DBB7A', '#E25A52'], roxo: ['#9B7EDE', '#B49CEB', '#FFD23F'], amarelo: ['#FFD23F', '#FFE680', '#E25A52'], rosa: ['#FF8FB1', '#FFB3C8', '#9B7EDE'] };

// ------------------------------------------------------------ desenhos de card (prancheta 1000 x 1000)
/** O laço que fica em cima da caixa; `cor` é a da fita. */
const lacoEm = (cor) =>
  P('M500 330 C400 180 240 170 230 300 C230 420 400 410 500 330Z', cor) + P('M500 330 C600 180 760 170 770 300 C770 420 600 410 500 330Z', cor) + R(450, 280, 100, 100, 34, cor) + Ci(500, 330, 16, '#3D2C4E', { sw: 0, opacity: 0.18 });
/** Caixa de presente; `qual` é uma das CORES e `laco: false` tira o laço. */
function caixa(qual = 'vermelho', { laco = true } = {}) {
  const [corpo, tampa, fita] = CORES[qual];
  return () => shadow(500, 900, 330) + R(220, 470, 560, 410, 30, corpo) + R(190, 360, 620, 130, 30, tampa) + R(450, 360, 100, 520, 0, fita) + (laco ? lacoEm(fita) : '');
}
/** O laço sozinho, no card. */
const lacoCard = () => shadow(500, 860, 260) + G('translate(-250,120) scale(1.5)', lacoEm('#FFD23F'));

/** O embrulho em formato de bola: papel vermelho de bolinhas, fita e laço. */
const embrulhoBola = () =>
  shadow(500, 900, 300) +
  Ci(500, 570, 310, '#E25A52') +
  [[330, 450], [420, 640], [300, 640], [640, 440], [700, 620], [600, 760], [400, 790], [560, 560]].map(([x, y]) => Ci(x, y, 26, '#FFFFFF', { sw: 0, opacity: 0.85 })).join('') +
  P('M460 262 L540 262 L540 878 L460 878Z', '#FFD23F') + P('M192 540 Q500 620 808 540 L808 610 Q500 690 192 610Z', '#FFD23F') +
  G('translate(0,-70)', lacoEm('#FFD23F'));
/** Bolinhas e fita de um embrulho; `pontos` são os centros das bolinhas. */
const enfeiteEmbrulho = (pontos) => pontos.map(([x, y]) => Ci(x, y, 24, '#FFFFFF', { sw: 0, opacity: 0.85 })).join('');
/** O embrulho em formato de pião: papel azul. */
const embrulhoPiao = () =>
  shadow(500, 900, 220) +
  P('M250 330 C250 270 750 270 750 330 L750 420 C750 560 600 760 500 880 C400 760 250 560 250 420Z', '#4DA3FF') +
  enfeiteEmbrulho([[340, 380], [660, 380], [400, 540], [600, 540], [500, 720]]) +
  P('M460 290 L540 290 L540 830 L500 880 L460 830Z', '#FFD23F') + G('translate(0,-60)', lacoEm('#FFD23F'));
/** O embrulho em formato de ursinho: papel verde. */
const embrulhoUrsinho = () =>
  shadow(500, 900, 280) +
  Ci(330, 250, 80, '#3CA567') + Ci(670, 250, 80, '#3CA567') + Ci(500, 350, 190, '#3CA567') +
  P('M300 520 C200 540 180 700 250 760 C230 860 330 900 400 860 L600 860 C670 900 770 860 750 760 C820 700 800 540 700 520Z', '#3CA567') +
  enfeiteEmbrulho([[400, 330], [600, 330], [330, 650], [670, 650], [420, 800], [580, 800]]) +
  P('M465 500 L535 500 L535 870 L465 870Z', '#E25A52') + G('translate(0,170) scale(0.9) translate(55,0)', lacoEm('#E25A52'));

/** O papel rasgado que voa quando o embrulho abre. */
const papelRasgado = () =>
  P('M200 300 L420 240 L380 420 L250 460Z', '#E25A52') + P('M600 220 L800 320 L700 460 L560 380Z', '#E25A52') + P('M220 620 L400 560 L440 760 L280 800Z', '#E25A52') + P('M620 600 L800 580 L760 800 L600 760Z', '#E25A52') +
  [[300, 340], [680, 330], [330, 680], [700, 690]].map(([x, y]) => Ci(x, y, 22, '#FFFFFF', { sw: 0, opacity: 0.85 })).join('');

/** O rolo de papel de presente. */
const papelRolo = () =>
  shadow(500, 880, 330) +
  G('rotate(-18 500 520)',
    R(180, 420, 640, 200, 100, '#4DA3FF') +
    [[280, 470], [400, 560], [520, 470], [640, 560], [740, 480]].map(([x, y]) => Ci(x, y, 24, '#FFD23F', { sw: 0 })).join('') +
    E(180 + 100, 520, 60, 100, '#2E86E6') + E(280, 520, 26, 44, '#FFFFFF', { sw: o(0.7) }) +
    P('M700 420 L880 420 L880 700 Q800 660 700 700Z', '#74B9FF') + Ci(790, 520, 22, '#FFD23F', { sw: 0 }) + Ci(820, 620, 22, '#FFD23F', { sw: 0 }));

/** O carrinho de brinquedo; `rodaDeTras: false` tira a roda de trás (o painel do "o que falta"). */
function carrinho({ rodaDeTras = true } = {}) {
  const roda = (x) => Ci(x, 730, 96, '#3B3548') + Ci(x, 730, 42, '#DCE4F2', { sw: o(0.7) });
  return (
    shadow(500, 840, 400) +
    P('M120 700 L120 560 C120 520 150 500 200 496 L330 480 L420 330 C440 300 470 290 510 290 L680 290 C730 290 760 310 790 350 L860 480 C900 490 900 520 900 560 L900 700Z', '#5DBB7A') +
    P('M450 350 L560 350 L560 480 L370 480Z', '#CFE6FF') + P('M600 350 L700 350 C720 350 730 360 740 376 L800 480 L600 480Z', '#CFE6FF') +
    R(100, 660, 820, 60, 24, '#3B3548') + Ci(880, 580, 22, '#FFD23F', { sw: o(0.6) }) + roda(730) + (rodaDeTras ? roda(280) : Ci(280, 730, 30, '#8F8AA0', { sw: o(0.8) }))
  );
}
/** O painel do "o que falta": o carrinho sem a roda de trás. */
const carrinhoSemRoda = () => R(90, 90, 820, 820, 60, '#DCEFE4', { sw: 0 }) + carrinho({ rodaDeTras: false });
/** A roda que cai no carrinho na resposta (mesmas coordenadas do painel). */
const rodaCai = () => Ci(280, 730, 96, '#3B3548') + Ci(280, 730, 42, '#DCE4F2', { sw: o(0.7) });
/** Uma roda sozinha, no card. */
const roda = () =>
  shadow(500, 900, 260) + Ci(500, 530, 330, '#3B3548') + Ci(500, 530, 150, '#DCE4F2') + Ci(500, 530, 50, '#8F8AA0') +
  L('M500 380 L500 680 M350 530 L650 530', { color: '#8F8AA0', sw: o(1.6) });

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
/** Fundo das cenas de cards: a sala, sem a janela. */
const fundoNeve = vp.fundoNeve;
const flocos = () => '';

/** Desafio 1 — o embrulho: só a sala; a cena desenha o presente por cima. */
const cenaEmbrulho = () => fundoNeve() + sala.arvore(1690, 1000, 560, { bolas: 5, luzes: true, estrela: true });

/** Desafio 3 — Contar: cinco presentes embaixo da árvore (`p1` a `p5`). */
const RENAS_X = [640, 800, 960, 1120, 1280];
const ORDEM = ['vermelho', 'azul', 'amarelo', 'verde', 'roxo'];
function cenaRenas() {
  let s = fundoNeve() + sala.arvore(1620, 1000, 640, { bolas: 5, luzes: true, estrela: true });
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(caixa(ORDEM[i]), x, 1000 + (i % 2 ? 14 : 0), 0.17))}</g>`;
  });
  return s;
}

/** Desafio 5 — Comparar: a caixa grande (`ca`, à esquerda) e a pequena (`ov`, à direita). */
const CHAO = 990;
const GRANDE = { x: 900, s: 0.6 };
const PEQUENO = { x: 1450, s: 0.26 };
function cenaComparar() {
  return fundoNeve() + withOutline(TRACO, () => `<g id="ov">${sobre(caixa('azul'), PEQUENO.x, CHAO, PEQUENO.s)}</g><g id="ca">${sobre(caixa('azul'), GRANDE.x, CHAO, GRANDE.s)}</g>`);
}

/** Encerramento: o presente da Tuti aberto, com o ursinho saindo (`o1`), e os outros presentes com a árvore (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = fundoNeve() + sala.arvore(1560, 1000, 680, { bolas: 5, luzes: true, estrela: true });
  s += `<g id="o2">${withOutline(TRACO, () => sobre(caixa('vermelho'), 1250, 1020, 0.2) + sobre(caixa('amarelo'), 1820, 1030, 0.17))}</g>`;
  s += `<g id="o1">${withOutline(TRACO, () => sobre(of.ursinho, 860, 880, 0.3) + sobre(caixa('azul', { laco: false }), 860, 1030, 0.3))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau', { gorro: true }));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  CORES, caixa, lacoCard, embrulhoBola, embrulhoPiao, embrulhoUrsinho, papelRasgado, papelRolo, carrinho, carrinhoSemRoda, rodaCai, roda,
  fundoNeve, flocos, cenaEmbrulho, cenaAbertura, cenaRenas, cenaComparar, cenaEncerramento, RENAS_X, CHAO, GRANDE, PEQUENO,
};
