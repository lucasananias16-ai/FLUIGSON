'use strict';
/**
 * Desenhos e cenários do Vídeo 34: Jesus acalma a tempestade. O mar de
 * tempestade (céu escuro, chuva e ondas que se mexem) e o mar calmo, o barco,
 * o raio, a gota, o remo, a bicicleta, o polvo, a baleia, a gaivota, o chapéu,
 * a rede, o balde, a pipa e os cartões do mar bravo, calminho e congelado.
 * As cenas têm os mesmos nomes e `id` das dos outros vídeos.
 *
 * Diferente dos outros cenários, o mar se mexe sem parar: `flocos(tG, calmo)`
 * devolve, a cada quadro, as ondas, o barquinho e a chuva.
 */
const { o, withOutline, P, E, Ci, R, L, G, tube, cloud, shadow } = require('../kit');
const { place, skyCloud, sun, TRACO, CORES } = require('./cenario');
const objetos = require('./objetos');
const mar = require('./mar');
const z = require('./zaqueu');
const dn = require('./daniel');
const { tuti } = require('../tuti');

const LINE = '#3D2C4E';
const CEU_T = '#46548A'; // céu de tempestade
const NUVEM_T = '#7A84AA';
const NUVEM_T_ESC = '#5F6990';
const MAR_T = '#2F6DA8';
const MAR_T2 = '#3C86C4';
const MAR_C = '#6FC3F2';
const MAR_C2 = '#8FD3F7';
const MADEIRA = '#B87338';
const MADEIRA_ESC = '#8F5526';
const VELA = '#FFF3D6';
const AMARELO = '#FFD23F';
const f = (v) => Math.round(v * 10) / 10;

// ------------------------------------------------------------ desenhos de card (prancheta 1000 x 1000)
/** Raio amarelo, gordinho. */
const raio = () => P('M560 110 L280 540 L460 540 L380 900 L740 430 L550 430 L680 110Z', AMARELO) + L('M560 200 L400 470', { color: '#FFE680', sw: o(1.8) });
/** Gota de chuva. */
const gota = () => shadow(500, 900, 220) + P('M500 140 C640 360 760 500 760 640 C760 790 640 880 500 880 C360 880 240 790 240 640 C240 500 360 360 500 140Z', '#4DA3FF') + L('M350 640 C350 740 410 800 480 810', { color: '#BFE1FF', sw: o(2) });
/** Nuvem branca, de card. */
const nuvem = () => G('translate(500,520)', cloud([[-240, 40, 130], [-100, -70, 170], [90, -50, 160], [240, 50, 120], [0, 90, 150]]));
/** Sol, de card. */
const solCard = () => sun(500, 500, 210);
/** O casco do barco; (0,0) é o meio da borda de cima. */
const casco = (larg, alt) => P(`M${-larg / 2} 0 L${larg / 2} 0 C${larg / 2 - 30} ${alt * 0.7} ${larg / 2 - 110} ${alt} ${larg / 2 - 200} ${alt} L${-larg / 2 + 200} ${alt} C${-larg / 2 + 110} ${alt} ${-larg / 2 + 30} ${alt * 0.7} ${-larg / 2} 0Z`, MADEIRA) + L(`M${-larg / 2 + 40} ${alt * 0.38} L${larg / 2 - 40} ${alt * 0.38}`, { color: MADEIRA_ESC, sw: o(1.3) });
/** O mastro e a vela; (0,0) é o pé do mastro. */
const velaMastro = (alt) => R(-14, -alt, 28, alt, 10, MADEIRA_ESC) + P(`M24 ${-alt + 20} C${alt * 0.6} ${-alt * 0.75} ${alt * 0.62} ${-alt * 0.3} 24 -50Z`, VELA) + L(`M60 ${-alt * 0.62} L${alt * 0.36} ${-alt * 0.62}`, { color: '#EAD7A8', sw: o(1.2) }) + P(`M-14 ${-alt} L-120 ${-alt + 36} L-14 ${-alt + 70}Z`, '#E25A52');
/** Cabecinhas dos amigos no barco. */
const amigos = () =>
  [[-190, '#EDB98C', '#5A3A28', '#5DBB7A'], [-40, '#D99D6E', '#3D2C4E', '#FFB23A'], [190, '#EDB98C', '#7A4A2B', '#FFFFFF']]
    .map(([x, pele, cabelo, roupa]) => P(`M${x - 62} 10 C${x - 62} -70 ${x + 62} -70 ${x + 62} 10Z`, roupa) + Ci(x, -100, 56, pele) + P(`M${x - 56} -110 C${x - 56} -180 ${x + 56} -180 ${x + 56} -110 C${x + 20} -140 ${x - 20} -140 ${x - 56} -110Z`, cabelo))
    .join('');
/** O barco inteiro, de card. */
const barco = () => shadow(500, 900, 360) + G('translate(520,610)', velaMastro(470)) + G('translate(500,600)', amigos()) + G('translate(500,620)', casco(760, 250));
/** A vela, sozinha no card. */
const vela = () => shadow(500, 900, 240) + G('translate(430,880) scale(1.5)', velaMastro(500));
/** Remo. */
const remo = () => G('rotate(35 500 500)', R(470, 120, 60, 560, 28, MADEIRA) + P('M400 640 C400 600 600 600 600 640 L620 860 C620 920 380 920 380 860Z', '#D9A066') + L('M500 660 L500 880', { color: MADEIRA_ESC, sw: o(1.2) }));
/** Bicicleta. */
const bicicleta = () =>
  shadow(500, 880, 380) +
  [250, 750].map((x) => Ci(x, 680, 180, '#FFFFFF') + Ci(x, 680, 180, 'none', { sw: o(2.6) }) + Ci(x, 680, 30, '#8A93A8')).join('') +
  tube('M250 680 L420 420 L660 420 L750 680 M420 420 L500 680 L250 680 M500 680 L660 420', 30, '#E25A52') +
  tube('M660 420 L630 300 L740 290', 26, '#3D2C4E') + R(340, 370, 150, 46, 22, '#3D2C4E') + Ci(500, 680, 34, AMARELO);
/** Polvo roxo, de oito bracinhos. */
const polvo = () =>
  shadow(500, 900, 320) +
  [[-300, 30], [-210, 80], [-110, 100], [-30, 110], [50, 110], [130, 100], [220, 80], [300, 30]].map(([dx, k], i) => tube(`M${500 + dx * 0.6} 560 C${500 + dx * 0.9} 680 ${500 + dx * 1.2} ${700 + k} ${500 + dx} ${810 + (i % 2 ? 30 : 0)}`, 54, '#B07AE0')).join('') +
  P('M250 460 C250 200 750 200 750 460 C750 620 650 660 500 660 C350 660 250 620 250 460Z', '#B07AE0') +
  Ci(400, 440, 54, '#FFFFFF') + Ci(600, 440, 54, '#FFFFFF') + Ci(410, 448, 26, LINE, { sw: 0 }) + Ci(610, 448, 26, LINE, { sw: 0 }) +
  L('M440 550 Q500 600 560 550', { sw: o(1.4) }) + Ci(330, 530, 30, '#FF9DB0', { sw: 0, opacity: 0.7 }) + Ci(670, 530, 30, '#FF9DB0', { sw: 0, opacity: 0.7 });
/** Baleia azul, de lado, com o esguicho. */
const baleia = () =>
  shadow(500, 900, 360) +
  P('M780 520 C860 420 900 340 880 280 C840 330 800 350 760 360 C740 300 700 280 660 290 C700 360 700 440 690 500Z', '#4DA3FF') +
  P('M120 600 C120 380 320 300 500 300 C680 300 800 420 790 580 C780 760 600 820 420 820 C240 820 120 760 120 600Z', '#4DA3FF') +
  P('M140 660 C260 760 560 780 760 660 C720 780 580 820 420 820 C280 820 170 770 140 660Z', '#CFE6FF', { sw: o(0.8) }) +
  Ci(290, 540, 26, LINE, { sw: 0 }) + Ci(282, 532, 8, '#FFFFFF', { sw: 0 }) + L('M180 640 Q250 690 330 660', { sw: o(1.4) }) +
  L('M460 300 C460 220 400 180 360 190 M460 300 C470 210 530 170 580 190', { color: '#8FD3F7', sw: o(3) });
/** Gaivota branca, de asas abertas. */
const gaivota = () =>
  P('M500 470 C380 300 200 280 80 400 C220 380 320 440 400 560Z', '#FFFFFF') + P('M500 470 C620 300 800 280 920 400 C780 380 680 440 600 560Z', '#FFFFFF') +
  P('M80 400 C120 380 170 380 200 390 L150 430Z', '#8A93A8', { sw: o(0.7) }) + P('M920 400 C880 380 830 380 800 390 L850 430Z', '#8A93A8', { sw: o(0.7) }) +
  E(500, 580, 150, 110, '#FFFFFF') + Ci(500, 440, 84, '#FFFFFF') + P('M470 470 L530 470 L500 550Z', '#FFB23A') +
  Ci(468, 426, 15, LINE, { sw: 0 }) + Ci(532, 426, 15, LINE, { sw: 0 }) + L('M440 690 L430 760 M560 690 L570 760', { color: '#FFB23A', sw: o(2.2) });
/** Chapéu de palha. */
const chapeu = () => shadow(500, 860, 360) + E(500, 700, 420, 110, '#F2D38A') + P('M290 690 C290 360 710 360 710 690 Q500 760 290 690Z', '#F2D38A') + P('M292 640 Q500 720 708 640 L710 690 Q500 760 290 690Z', '#E25A52', { sw: o(0.8) });
/** Rede de pesca. */
const rede = () =>
  shadow(500, 880, 320) + P('M200 300 L800 300 C780 620 660 860 500 860 C340 860 220 620 200 300Z', '#FBEBC8') +
  L('M260 300 L400 840 M380 300 L470 860 M500 300 L500 860 M620 300 L530 860 M740 300 L600 840 M215 420 Q500 500 785 420 M245 560 Q500 640 755 560 M300 700 Q500 770 700 700', { color: '#C08A42', sw: o(1.2) }) +
  R(170, 250, 660, 70, 35, MADEIRA) + Ci(230, 285, 44, '#E25A52') + Ci(770, 285, 44, '#E25A52');
/** Balde azul. */
const balde = () =>
  shadow(500, 890, 300) + L('M250 400 C250 150 750 150 750 400', { color: LINE, sw: o(4) }) + L('M250 400 C250 150 750 150 750 400', { color: '#8A93A8', sw: o(2.2) }) +
  P('M220 380 L780 380 L710 860 C700 900 300 900 290 860Z', '#4DA3FF') + E(500, 380, 280, 60, '#2E86E6') + L('M250 560 Q500 620 750 560', { color: '#BFE1FF', sw: o(1.6) });
/** Pipa. */
const pipa = () =>
  P('M500 100 L760 420 L500 760 L240 420Z', '#FF8FB1') + P('M500 100 L760 420 L500 420Z', '#FFB23A') + P('M240 420 L500 420 L500 760Z', '#4DA3FF') + L('M500 100 L500 760 M240 420 L760 420', { sw: o(1.2) }) +
  L('M500 760 C560 820 440 860 500 930', { sw: o(1.4) }) + P('M470 820 L530 800 L520 850Z', AMARELO) + P('M450 880 L510 870 L490 920Z', '#5DBB7A');
/** O arco-íris, de card. */
const arcoIris = () => objetos.rainbowArc(500, 720, 400, 44) + G('translate(170,720) scale(0.5)', cloud([[-120, 20, 90], [0, -40, 120], [130, 20, 90]])) + G('translate(830,720) scale(0.5)', cloud([[-120, 20, 90], [0, -40, 120], [130, 20, 90]]));
/** Um quadradinho de mar para os três cartões do desafio 11. */
const quadro = (ceu, agua, dentro) => R(90, 90, 820, 820, 70, ceu) + P('M90 560 L910 560 L910 840 C910 880 880 910 840 910 L160 910 C120 910 90 880 90 840Z', agua) + dentro;
/** "Bravo": céu escuro, ondas grandes e um raio. */
const marBravo = () =>
  quadro(CEU_T, MAR_T, P('M90 560 C200 380 330 400 380 560 C470 360 620 380 660 560 C740 420 860 440 910 560 L910 640 L90 640Z', MAR_T2) + L('M200 470 q40 -40 90 -20 M500 450 q40 -40 90 -20 M780 480 q40 -34 80 -16', { color: '#FFFFFF', sw: o(2) })) +
  G('translate(330,60) scale(0.42)', withOutline(o(1 / 0.42), raio)) + G('translate(500,230) scale(0.62)', cloud([[-220, 30, 110], [-80, -50, 140], [90, -30, 130], [220, 40, 100]], { fill: NUVEM_T, shade: NUVEM_T_ESC }));
/** "Calminho": céu claro, sol e o mar liso, com o barquinho. */
const marCalmo = () =>
  quadro(CORES.SKY, MAR_C, L('M190 680 q50 -22 100 0 M520 760 q50 -22 100 0 M680 660 q50 -22 100 0', { color: '#FFFFFF', sw: o(1.8) })) +
  sun(730, 280, 90) + G('translate(420,560) scale(0.42)', withOutline(o(1 / 0.42), () => G('translate(20,-10)', velaMastro(470)) + casco(760, 250)));
/** "Congelado": o mar virou gelo, com flocos. */
const marGelo = () =>
  quadro('#DDEEFF', '#FFFFFF', P('M90 560 L250 500 L400 570 L560 490 L720 560 L910 510 L910 600 L90 600Z', '#CFE6FF') + L('M240 700 L360 760 M560 690 L700 780 M420 820 L520 780', { color: '#8FD3F7', sw: o(1.6) })) +
  [[260, 250], [520, 200], [740, 300], [400, 380]].map(([x, y]) => L(`M${x - 44} ${y} L${x + 44} ${y} M${x} ${y - 44} L${x} ${y + 44} M${x - 30} ${y - 30} L${x + 30} ${y + 30} M${x - 30} ${y + 30} L${x + 30} ${y - 30}`, { color: '#4DA3FF', sw: o(1.8) })).join('');
/** O painel do "o que falta": o céu limpo depois da chuva, com sol e mar, sem o arco-íris. */
const ceuSemArco = () => R(90, 90, 820, 820, 60, CORES.SKY, { sw: 0 }) + P('M90 700 L910 700 L910 850 C910 880 880 910 850 910 L150 910 C120 910 90 880 90 850Z', MAR_C, { sw: 0 }) + sun(760, 250, 70) + G('translate(250,640) scale(0.42)', cloud([[-120, 20, 90], [0, -40, 120], [130, 20, 90]])) + G('translate(760,650) scale(0.42)', cloud([[-120, 20, 90], [0, -40, 120], [130, 20, 90]]));
/** O arco-íris que aparece no painel, na resposta. */
const arcoCai = () => objetos.rainbowArc(505, 650, 290, 30);

// ------------------------------------------------------------ cenários (1920 x 1080)
const sobre = (fn, cx, base, s) => place(fn, cx - 500 * s, base - 900 * s, s);
const NIVEL = 760; // a linha do mar
const nuvemEscura = (x, y, s) => G(`translate(${x},${y}) scale(${s})`, withOutline(o(1 / s), () => cloud([[-220, 30, 110], [-80, -50, 140], [90, -30, 130], [220, 40, 100], [0, 60, 120]], { fill: NUVEM_T, shade: NUVEM_T_ESC })));
/** O céu: de tempestade (escuro, com nuvens pesadas) ou calmo (claro, com sol). */
function ceu(calmo, comSol = true) {
  if (calmo) return R(0, 0, 1920, 1080, 0, CORES.SKY, { sw: 0 }) + (comSol ? `<g id="sol">${sun(1690, 330, 72)}</g>` : '') + `<g id="nv1">${skyCloud(200, 270, 0.8)}</g><g id="nv2">${skyCloud(1330, 260, 0.7)}</g>`;
  return R(0, 0, 1920, 1080, 0, CEU_T, { sw: 0 }) + `<g id="nv1">${nuvemEscura(260, 300, 0.9)}${nuvemEscura(1100, 270, 0.8)}</g><g id="nv2">${nuvemEscura(700, 250, 0.7)}${nuvemEscura(1640, 320, 0.95)}</g>`;
}
/** Uma faixa de ondas que anda: `fase` desloca, `amp` é a altura. */
function faixa(y, amp, comp, fase, cor, espuma) {
  let d = `M-200 1100 L-200 ${y}`;
  const x0 = -200 - ((fase % comp) + comp) % comp;
  for (let x = x0; x < 2200; x += comp) d += ` Q${f(x + comp / 4)} ${f(y - amp)} ${f(x + comp / 2)} ${f(y)} T${f(x + comp)} ${f(y)}`;
  d += ' L2200 1100Z';
  let s = `<path d="${d}" fill="${cor}" stroke="${LINE}" stroke-width="6.5" stroke-linejoin="round"/>`;
  if (espuma) for (let x = x0 + comp / 4; x < 2100; x += comp) s += `<path d="M${f(x - 46)} ${f(y - amp * 0.42)} q46 -30 92 0" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.9"/>`;
  return s;
}
// o barquinho do fundo é desenhado uma vez só e depois só muda de lugar
let barquinhoPronto = null;
const barquinho = () => (barquinhoPronto = barquinhoPronto || withOutline(TRACO / 0.3, () => G('translate(20,-10)', velaMastro(470)) + G('translate(0,-20)', amigos()) + casco(760, 250)));
/**
 * O que se mexe no mar a cada quadro: duas faixas de ondas, o barquinho
 * entre elas e, na tempestade, a chuva. `tG` é o tempo do vídeo.
 *  - barco: { x, y, s } muda o lugar e o tamanho do barquinho; `false` tira
 *  - tras: `false` deixa só a faixa da frente (a cena já desenhou a de trás)
 */
function flocos(tG, calmo = false, { barco: b = { x: 1650, y: NIVEL + 36, s: 0.3 }, chuva = true, tras = true } = {}) {
  const amp = calmo ? 10 : 46;
  const vel = calmo ? 26 : 150;
  let s = tras ? faixa(NIVEL, amp, 360, tG * vel, calmo ? MAR_C2 : MAR_T2, !calmo) : '';
  if (b) {
    const sobeDesce = (calmo ? 5 : 26) * Math.sin((tG * 2 * Math.PI) / (calmo ? 3.6 : 1.7));
    const gira = (calmo ? 1.5 : 9) * Math.sin((tG * 2 * Math.PI) / (calmo ? 3.6 : 1.7) + 1.2);
    s += `<g transform="translate(${f(b.x)},${f(b.y + sobeDesce)}) rotate(${f(gira)}) scale(${b.s})">${barquinho()}</g>`;
  }
  s += faixa(NIVEL + 120, amp * 0.8, 300, -tG * vel * 0.8 + 90, calmo ? MAR_C : MAR_T, !calmo);
  if (!calmo && chuva) {
    let r = '';
    for (let i = 0; i < 46; i++) {
      const x = (i * 211 + 37) % 2100;
      const y = ((i * 397) % 1300 + tG * (900 + (i % 5) * 60)) % 1300 - 120;
      r += `M${f(x - y * 0.22)} ${f(y)} l-10 44 `;
    }
    s += `<path d="${r}" fill="none" stroke="#BFE1FF" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`;
  }
  return s;
}

/** Fundo das cenas de cards na tempestade; o mar vem de `flocos`. */
const fundoNeve = () => withOutline(TRACO, () => ceu(false)) + '<g id="neveF"></g>';
/** Fundo das cenas de cards depois que o mar acalmou. */
const fundoCalmo = () => withOutline(TRACO, () => ceu(true, false)) + '<g id="neveF"></g>';

/** Uma onda grande, com a crista enrolada; (cx, base) é o pé e `h` a altura. */
const onda = (cx, base, h) => {
  const w = h * 1.25;
  return (
    P(`M${cx - w} ${base} C${cx - w * 0.5} ${base - h * 0.2} ${cx - w * 0.35} ${base - h} ${cx + w * 0.1} ${base - h} C${cx + w * 0.5} ${base - h} ${cx + w * 0.62} ${base - h * 0.62} ${cx + w * 0.36} ${base - h * 0.5} C${cx + w * 0.5} ${base - h * 0.3} ${cx + w * 0.8} ${base - h * 0.1} ${cx + w} ${base}Z`, MAR_T2) +
    P(`M${cx - w * 0.18} ${base - h * 0.93} C${cx + w * 0.3} ${base - h * 1.08} ${cx + w * 0.72} ${base - h * 0.72} ${cx + w * 0.36} ${base - h * 0.5} C${cx + w * 0.44} ${base - h * 0.72} ${cx + w * 0.2} ${base - h * 0.86} ${cx - w * 0.18} ${base - h * 0.93}Z`, '#FFFFFF') +
    L(`M${cx - w * 0.5} ${base - h * 0.3} q${w * 0.16} ${-h * 0.14} ${w * 0.34} ${-h * 0.04}`, { color: '#BFE1FF', sw: o(1.6) })
  );
};
/** Desafio 1 — Comparar: a onda menor (`ov`, à esquerda) e a ondona (`ca`, à direita), com o barquinho no meio. */
const CHAO = 985;
const PEQUENO = { x: 760, s: 1, h: 215 };
const GRANDE = { x: 1480, s: 1, h: 500 };
function cenaComparar() {
  let s = withOutline(TRACO, () => ceu(false));
  s += '<g id="neveF"></g>';
  s += `<g id="ov">${withOutline(TRACO, () => onda(PEQUENO.x, CHAO, PEQUENO.h))}</g>`;
  s += `<g id="ca">${withOutline(TRACO, () => onda(GRANDE.x, CHAO, GRANDE.h))}</g>`;
  s += withOutline(TRACO, () => P(`M-20 ${CHAO - 20} Q480 ${CHAO - 50} 960 ${CHAO - 20} Q1440 ${CHAO + 10} 1940 ${CHAO - 30} L1940 1100 L-20 1100Z`, MAR_T));
  return s;
}

/** Desafio 2 — Contar: três raios no céu (`p1` a `p3`), saindo das nuvens. */
const RENAS_X = [820, 1180, 1540];
const RAIO_Y = 600;
function cenaRenas() {
  let s = withOutline(TRACO, () => R(0, 0, 1920, 1080, 0, CEU_T, { sw: 0 }));
  RENAS_X.forEach((x, i) => {
    s += `<g id="p${i + 1}">${withOutline(TRACO, () => sobre(raio, x, RAIO_Y + (i % 2 ? 30 : 0), 0.3))}</g>`;
  });
  s += `<g id="nv1">${nuvemEscura(820, 300, 0.8)}${nuvemEscura(1540, 300, 0.8)}</g><g id="nv2">${nuvemEscura(1180, 320, 0.85)}${nuvemEscura(360, 290, 0.7)}</g>`;
  s += '<g id="neveF"></g>';
  return s;
}

/** Desafio 6 — Balançar: o barco grande no meio das ondas (`sobe` é o barco, que as cenas giram). */
const BARCO_G = { x: 1250, y: 790, s: 0.62 };
function cenaBalanco() {
  let s = withOutline(TRACO, () => ceu(false));
  s += faixa(NIVEL, 46, 360, 40, MAR_T2, true);
  s += `<g id="sobe">${withOutline(TRACO, () => G(`translate(${BARCO_G.x},${BARCO_G.y}) scale(${BARCO_G.s})`, withOutline(TRACO / BARCO_G.s, () => G('translate(20,-10)', velaMastro(470)) + G('translate(0,-20)', amigos()) + casco(760, 250))))}</g>`;
  s += '<g id="neveF"></g>';
  return s;
}

/** Desafio 9 — Achar: o mar calmo e a prainha; o remo (`oculta`) boia atrás da pedra (`arvoreEsc`). */
const ESCONDERIJO = { x: 1480, dx: 120, chao: 1000, s: 0.26, arvore: { x: 1470, y: 1030 } };
function cenaAchar() {
  const E_ = ESCONDERIJO;
  let s = withOutline(TRACO, () => ceu(true));
  s += '<g id="neveF"></g>';
  s += withOutline(TRACO, () => P('M-20 940 Q480 900 960 930 Q1440 960 1940 920 L1940 1100 L-20 1100Z', '#F3DFA8'));
  s += `<g id="oculta">${withOutline(TRACO, () => sobre(remo, E_.x + E_.dx, E_.chao, E_.s))}</g>`;
  s += `<g id="arvoreEsc">${withOutline(TRACO, () => dn.pedraGrande(E_.arvore.x, E_.arvore.y, 0.62))}</g>`;
  return s;
}

/** Chuva parada, para os fundos que não se mexem (reganchos). */
const chuvaParada = () => {
  let r = '';
  for (let i = 0; i < 40; i++) r += `M${(i * 211 + 37) % 1960} ${(i * 397) % 1000 + 20} l-10 44 `;
  return `<path d="${r}" fill="none" stroke="#BFE1FF" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`;
};
/** Sopros de vento. */
const vento = (x, y) => L(`M${x} ${y} q120 -50 240 0 q60 26 30 60 q-30 30 -60 0 M${x + 40} ${y + 90} q100 -40 200 0`, { color: '#FFFFFF', sw: 14, opacity: 0.85 });
/**
 * Fundo dos reganchos. 0: o barco na tempestade; 1: o vento; 2: os amigos
 * chamam Jesus; 3: Jesus de pé, com a mão levantada, e o mar já calmo;
 * 4: o mar calmo.
 */
const fundoViagem = (passo) => () => {
  const calmo = passo >= 3;
  let s = withOutline(TRACO, () => ceu(calmo));
  const barcoEm = (x, y, sc, rot) => withOutline(TRACO, () => G(`translate(${x},${y}) rotate(${rot}) scale(${sc})`, withOutline(TRACO / sc, () => G('translate(20,-10)', velaMastro(470)) + G('translate(0,-20)', amigos()) + casco(760, 250))));
  s += faixa(NIVEL, calmo ? 10 : 46, 360, 40, calmo ? MAR_C2 : MAR_T2, !calmo);
  if (passo === 3) {
    s += withOutline(TRACO, () => sobre(() => z.jesus({ armR: [740, 380], mouth: 'aberta' }), 1440, 830, 0.34));
    s += barcoEm(1540, 800, 0.44, 0);
  } else if (passo === 2) {
    s += withOutline(TRACO, () => sobre(() => z.jesus({ happy: true, mouth: 'sorriso' }), 1440, 820, 0.26));
    s += barcoEm(1540, 800, 0.44, -8);
  } else s += barcoEm(passo === 4 ? 300 : 1540, 800, 0.4, calmo ? 0 : 9);
  s += faixa(NIVEL + 120, calmo ? 8 : 38, 300, 130, calmo ? MAR_C : MAR_T, !calmo);
  if (!calmo) s += chuvaParada();
  if (passo === 1) s += vento(140, 420) + vento(1380, 380) + vento(300, 640);
  if (passo === 2) s += withOutline(TRACO, () => `<text x="1300" y="560" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="#FFFFFF" stroke="${LINE}" stroke-width="20" paint-order="stroke">zzz</text>`);
  return s;
};

/** Encerramento: o mar calmo, o arco-íris, o barco com Jesus e os amigos (`o1`) e a gaivota (`o2`). */
function cenaEncerramento({ comTuti = true } = {}) {
  let s = withOutline(TRACO, () => ceu(true));
  s += withOutline(TRACO, () => objetos.rainbowArc(1180, NIVEL + 20, 560, 34));
  s += faixa(NIVEL, 10, 360, 40, MAR_C2, false);
  s += `<g id="o1">${withOutline(TRACO, () => sobre(() => z.jesus({ armR: [740, 430] }), 1040, 830, 0.36))}${withOutline(TRACO, () => G('translate(1200,790) scale(0.56)', withOutline(TRACO / 0.56, () => G('translate(20,-10)', velaMastro(470)) + G('translate(0,-20)', amigos()) + casco(760, 250))))}</g>`;
  s += faixa(NIVEL + 120, 8, 300, 130, MAR_C, false);
  s += `<g id="o2">${withOutline(TRACO, () => sobre(gaivota, 760, 640, 0.2) + sobre(gaivota, 1660, 560, 0.15))}</g>`;
  if (comTuti) s += G('translate(-52,424) scale(0.6)', tuti('tchau'));
  return s;
}
const cenaAbertura = cenaEncerramento;

module.exports = {
  raio, gota, nuvem, solCard, barco, vela, remo, bicicleta, polvo, baleia, gaivota, chapeu, rede, balde, pipa, arcoIris, marBravo, marCalmo, marGelo, ceuSemArco, arcoCai, onda, faixa, casco, velaMastro, amigos, nuvemEscura,
  fundoNeve, fundoCalmo, flocos, fundoViagem, cenaAbertura, cenaAchar, cenaRenas, cenaComparar, cenaBalanco, cenaEncerramento, ESCONDERIJO, RENAS_X, RAIO_Y, CHAO, GRANDE, PEQUENO, BARCO_G, NIVEL,
};
