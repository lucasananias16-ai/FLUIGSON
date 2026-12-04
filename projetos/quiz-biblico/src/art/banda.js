'use strict';
/**
 * Desenhos e cenários do Vídeo 28: a Bandinha de Natal. O palquinho com a
 * cortina vermelha (que abre), os quatro sinos pendurados, os tambores grande
 * e pequeno e a flauta escondida atrás do tambor. Os instrumentos (sino,
 * tambor, flauta e harpa) já existiam em outros módulos. As cenas têm os
 * mesmos nomes e `id` das dos outros vídeos de Natal.
 */
const { o, withOutline, P, E, Ci, R, L, G, sparkle } = require('../kit');
const { place, TRACO } = require('./cenario');
const objetos = require('./objetos');
const sala = require('./sala');
const vp = require('./vespera');
const { tuti } = require('../tuti');

const VERM = '#D9534F';
const VERM_ESC = '#B93E3A';

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
/** Fundo das cenas de cards: a sala, sem a janela. */
const fundoNeve = vp.fundoNeve;
const flocos = () => '';

/** O palquinho: (x0, x1) são as bordas, `topo` o varão e `chao` o piso. */
const PALCO = { x0: 760, x1: 1500, topo: 250, chao: 930, cx: 1130 };
/** Metade da cortina, da borda `xa` até `xb`, com as pregas. */
function meiaCortina(xa, xb) {
  const { topo, chao } = PALCO;
  let s = P(`M${xa} ${topo} L${xb} ${topo} L${xb} ${chao - 10} Q${(xa + xb) / 2} ${chao + 26} ${xa} ${chao - 10}Z`, VERM);
  const n = 4;
  for (let i = 1; i < n; i++) {
    const x = xa + ((xb - xa) * i) / n;
    s += L(`M${x} ${topo + 16} Q${x + 14} ${(topo + chao) / 2} ${x} ${chao - 24}`, { color: VERM_ESC, sw: o(1.4) });
  }
  return s;
}
/**
 * O palco com a cortina fechada: o fundo (`palcoFundo`), as duas metades da
 * cortina (`cortE` e `cortD`), o varão e as luzinhas. A cena põe o instrumento
 * entre o fundo e a cortina.
 */
function palcoFundo() {
  const { x0, x1, topo, chao } = PALCO;
  return withOutline(TRACO, () =>
    R(x0 - 30, chao - 6, x1 - x0 + 60, 46, 14, '#A66A34') +
    R(x0, topo, x1 - x0, chao - topo, 0, '#34498F') +
    [[x0 + 110, topo + 120], [x1 - 130, topo + 170], [x0 + 260, topo + 300], [x1 - 250, topo + 90], [x0 + 90, topo + 420], [x1 - 100, topo + 440]].map(([x, y], i) => sparkle(x, y, 20 + (i % 3) * 6, i * 15, '#FFF6C8')).join(''));
}
function palcoCortina() {
  const { x0, x1, topo, cx } = PALCO;
  return (
    `<g id="cortE">${withOutline(TRACO, () => meiaCortina(x0, cx))}</g><g id="cortD">${withOutline(TRACO, () => meiaCortina(cx, x1))}</g>` +
    withOutline(TRACO, () =>
      P(`M${x0 - 40} ${topo - 10} L${x1 + 40} ${topo - 10} L${x1 + 40} ${topo + 60} Q${(x0 + x1) / 2} ${topo + 110} ${x0 - 40} ${topo + 60}Z`, VERM_ESC) +
      R(x0 - 60, topo - 34, x1 - x0 + 120, 34, 17, '#FFD23F') +
      [0, 1, 2, 3, 4, 5, 6].map((i) => Ci(x0 + ((x1 - x0) * i) / 6, topo + 78 + (i % 2 ? 10 : 0), 15, ['#FFD23F', '#4DA3FF', '#5DBB7A'][i % 3], { sw: o(0.6) })).join(''))
  );
}
/** Uma notinha de música (para a cena desenhar a cada quadro). */
const notinha = (x, y, s, cor, op) =>
  `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})" opacity="${op.toFixed(3)}">` +
  `<ellipse cx="0" cy="0" rx="26" ry="19" fill="${cor}" stroke="#3D2C4E" stroke-width="7" transform="rotate(-20)"/>` +
  `<path d="M22 -6 L22 -110 Q60 -100 72 -62" fill="none" stroke="#3D2C4E" stroke-width="11" stroke-linecap="round"/></g>`;

/** A cortina fechada num card (prancheta 1000 x 1000), para os Shorts de som. */
const cortinaCard = () => {
  let c = R(150, 200, 700, 640, 0, VERM);
  for (let i = 1; i < 6; i++) c += L(`M${150 + (700 * i) / 6} 230 Q${164 + (700 * i) / 6} 520 ${150 + (700 * i) / 6} 810`, { color: VERM_ESC, sw: o(1.6) });
  c += L('M500 200 L500 840', { sw: o(1.2) }) + R(110, 160, 780, 60, 30, '#FFD23F');
  const nota = (x, y, cor) => E(x, y, 34, 25, cor, { rot: -20 }) + L(`M${x + 28} ${y - 8} L${x + 28} ${y - 130} Q${x + 70} ${y - 118} ${x + 84} ${y - 76}`, { sw: o(1.4) });
  return c + nota(300, 150, '#FFD23F') + nota(620, 120, '#FF8FB1') + nota(800, 330, '#4DA3FF');
};

/** Desafios 1 e 12 — que som é esse? A sala com o fundo do palco (a cena completa com o instrumento e a cortina). */
const cenaSom = () => fundoNeve() + palcoFundo();

/** Desafio 2 — Contar: quatro sinos pendurados numa fita (`p1` a `p4`). */
const RENAS_X = [760, 980, 1200, 1420];
const FITA_Y = 330;
function cenaRenas() {
  let s = fundoNeve();
  s += withOutline(TRACO, () => L(`M620 ${FITA_Y - 20} Q1090 ${FITA_Y + 50} 1560 ${FITA_Y - 20}`, { color: '#E25A52', sw: o(1.6) }));
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => place(sala.sino, x - 125, FITA_Y + 4 - Math.abs(i - 1.5) * 10, 0.25))}</g>`;
  });
  return s;
}

/** Desafio 8 — Comparar: o tambor grande (`ca`, à esquerda) e o pequeno (`ov`, à direita). */
const CHAO = 990;
const GRANDE = { x: 900, s: 0.62 };
const PEQUENO = { x: 1450, s: 0.28 };
function cenaComparar() {
  return fundoNeve() + withOutline(TRACO, () => `<g id="ov">${sobre(objetos.tambor, PEQUENO.x, CHAO, PEQUENO.s)}</g><g id="ca">${sobre(objetos.tambor, GRANDE.x, CHAO, GRANDE.s)}</g>`);
}

/** Desafio 5 — Achar: a flauta (`oculta`) com a pontinha de fora, atrás do tambor grande (`arvoreEsc`). */
const ESCONDERIJO = { x: 1440, dx: 200, chao: 960, s: 0.34, arvore: { x: 1440, y: 990 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = fundoNeve() + sala.arvore(560, 1000, 520, { bolas: 5, luzes: true, estrela: true });
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(objetos.flauta, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${withOutline(TRACO, () => sobre(objetos.tambor, E_.arvore.x, E_.arvore.y, 0.56))}</g>`;
  return s;
}

/** Encerramento: o palco aberto, com o sino e a harpa (`o1`) e o tambor e a flauta (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  const { x0, x1, cx } = PALCO;
  let s = fundoNeve() + palcoFundo();
  // cada instrumento no seu grupo, para a cena mexer cada um na batida: harpa (`i4`), sino (`i1`), tambor (`i2`) e flauta (`i3`)
  s += `<g id="i4">${withOutline(TRACO, () => sobre(objetos.harpa, 985, 930, 0.32))}</g>`;
  s += `<g id="i1">${withOutline(TRACO, () => sobre(sala.sino, 1130, 620, 0.22))}</g>`;
  s += `<g id="i2">${withOutline(TRACO, () => sobre(objetos.tambor, 1160, 940, 0.26))}</g>`;
  s += `<g id="i3">${withOutline(TRACO, () => sobre(objetos.flauta, 1315, 880, 0.26))}</g>`;
  // a cortina aberta: só as pontas, presas dos lados
  s += withOutline(TRACO, () => meiaCortina(x0 - 40, x0 + 90) + meiaCortina(x1 - 90, x1 + 40));
  s += palcoCortina().replace(/<g id="cortE">[\s\S]*?<\/g><g id="cortD">[\s\S]*?<\/g>/, '');
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau', { gorro: true }));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = { cortinaCard, PALCO, palcoFundo, palcoCortina, notinha, cenaSom, fundoNeve, flocos, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaEncerramento, ESCONDERIJO, RENAS_X, CHAO, GRANDE, PEQUENO };
