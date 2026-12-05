'use strict';
/**
 * Cenas novas dos compilados (`regras/compilados-quizzito.md`): a abertura, a
 * vinheta "Quiz 2 de 4!" entre um quiz e outro e o encerramento. É o material
 * inédito de cada compilado: a Tuti animada, uma fala nova, o cartão com a cor
 * do tema e os desenhos dos quizzes.
 */
const fs = require('fs');
const path = require('path');
const Z = require('../anim/ease');
const kit = require('../kit');
const { stageHtml } = require('../anim/render');
const { tutiFrame } = require('../anim/tutiAnim');
const { falaEnvelope } = require('../anim/fala');
const { confete, veu } = require('../anim/fx');
const P = require('../anim/palco');

const { LINE, f } = P;

/** Fundo de raios na cor do tema. */
function raios(cor, cor2) {
  let r = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const w = Math.PI / 32;
    r += `<path d="M960 620 L${f(960 + Math.cos(a - w) * 2600)} ${f(620 + Math.sin(a - w) * 2600)} L${f(960 + Math.cos(a + w) * 2600)} ${f(620 + Math.sin(a + w) * 2600)}Z"/>`;
  }
  return `<rect width="1920" height="1080" fill="${cor}"/><g id="raios" fill="${cor2}" style="transform-origin:960px 620px">${r}</g>` +
    `<path d="M-20 940 Q560 900 1100 930 Q1520 950 1940 910 L1940 1100 L-20 1100Z" fill="#fff" stroke="${LINE}" stroke-width="7"/>`;
}

/**
 * Um cartão do compilado.
 *  - narrDir, id: a fala da Tuti
 *  - titulo: o texto grande ("4 QUIZZES!", "QUIZ 2 DE 4!"); sub: a linha menor, embaixo dele (opcional)
 *  - cor, cor2: as duas cores do fundo de raios
 *  - icones: [{ arte, fundo }] desenhos dos quizzes (1 = grande, ao lado da Tuti; 4 = em fila)
 *  - extra: segundos a mais depois da fala (o encerramento fica mais tempo na tela)
 */
function criarCartao({ nome, narrDir, id, titulo, sub = '', cor, cor2, icones = [], extra = 0.75, tutiOpts = {}, tGlobal0 = 0, entrada = '#fff', saida = '#fff' }) {
  kit.resetIds();
  const fala0 = JSON.parse(fs.readFileSync(path.join(narrDir, 'narracao.json'), 'utf8')).falas[id];
  const env = falaEnvelope(path.join(narrDir, `${id}.wav`));
  const T = { titulo: 0.1, fala: 0.5 };
  T.fimFala = T.fala + fala0.dur;
  const dur = T.fimFala + extra;
  const fala = (t) => (t >= T.fala && t <= T.fimFala ? env(t - T.fala) : null);
  const track = [
    { t: 0, pose: P.COMEMORA },
    { t: T.fala + 0.2, pose: P.APONTANDO, dur: 0.4 },
    { t: T.fimFala - 0.3, pose: P.COMEMORA, dur: 0.3 },
  ];
  const pulos = [{ t: 0.05, n: 2, altura: 70, periodo: 0.42 }];
  for (let t = T.fimFala + 0.6; t < dur - 1; t += 1.8) pulos.push({ t, n: 2, altura: 36, periodo: 0.44 });
  const N = icones.length;
  const lado = N === 1 ? 420 : 250;
  const pos = (i) => (N === 1 ? { x: 1300, y: 640 } : { x: 1300 + (i - (N - 1) / 2) * 290, y: 660 });
  T.icones = icones.map((_, i) => (N === 1 ? 0.3 : 0.5 + (fala0.dur - 0.4) * (i / N)));
  const sons = [{ t: 0.08, tipo: 'plim', ganho: 0.5 }].concat(T.icones.map((t) => ({ t: t + 0.1, tipo: 'pouso', ganho: 0.3 })));
  const falas = [{ t: T.fala, id }];

  const css = P.cssBase() + `
    #bg, #fx, #fade { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #tuti { position: absolute; left: 60px; top: 310px; width: 700px; height: 770px; }
    #titulo, #sub { position: absolute; left: 700px; width: 1200px; text-align: center; font-family: Fredoka, sans-serif; font-weight: 700; line-height: 1;
      -webkit-text-stroke: 26px ${LINE}; paint-order: stroke fill; transform: scale(0); }
    #titulo { top: ${titulo.length > 12 ? 60 : 110}px; font-size: ${titulo.length > 12 ? 118 : 150}px; color: #FFD23F; }
    #sub { top: 285px; font-size: 76px; color: #fff; -webkit-text-stroke: 18px ${LINE}; }
    .icone { position: absolute; border-radius: 40px; border: 8px solid ${LINE}; box-shadow: 0 14px 0 rgba(61,44,78,.2); overflow: hidden; transform: scale(0); }
    .icone svg { position: absolute; left: 6%; top: 6%; width: 88%; height: 88%; }
  `;
  const cards = icones
    .map((ic, i) => {
      const p = pos(i);
      return `<div class="icone" id="ic${i}" style="left:${p.x - lado / 2}px;top:${p.y - lado / 2}px;width:${lado}px;height:${lado}px;background:${ic.fundo || '#fff'}"><svg viewBox="0 0 1000 1000">${kit.withOutline(6.5 / ((lado * 0.88) / 1000), ic.arte)}</svg></div>`;
    })
    .join('');
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${raios(cor, cor2)}</svg>` +
    `<div id="titulo">${titulo}</div><div id="sub">${sub}</div>` + cards +
    `<div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);
  const estilo = (i) => {
    const p = pos(i);
    return `left:${p.x - lado / 2}px;top:${p.y - lado / 2}px;width:${lado}px;height:${lado}px;background:${icones[i].fundo || '#fff'};`;
  };

  function frame(t) {
    const tG = t + tGlobal0;
    const fora = 1 - Z.prog(t, dur - 0.4, 0.35);
    const ops = [
      { id: 'raios', style: `transform-origin:960px 620px;transform:rotate(${f(t * 4)}deg)` },
      { id: 'titulo', style: `transform:scale(${f(Z.outBack(Z.prog(t, T.titulo, 0.5), 2.4) * fora)}) rotate(${f(-3 + 2 * Math.sin(t * 2 * Math.PI * 0.7))}deg)` },
      { id: 'sub', style: `transform:scale(${f(Z.outBack(Z.prog(t, T.titulo + 0.25, 0.45), 2) * fora)})` },
    ];
    icones.forEach((_, i) => {
      const k = Z.outBack(Z.prog(t, T.icones[i], 0.45), 2.2) * fora;
      const bob = 8 * Math.sin((t * 2 * Math.PI) / 2 + i * 1.4);
      ops.push({ id: `ic${i}`, style: `${estilo(i)}transform:translate(0px,${f(bob)}px) rotate(${f((i % 2 ? 3 : -3) + 1.5 * Math.sin(t * 2 + i))}deg) scale(${f(k)})` });
    });
    ops.push({ id: 'tuti', html: tutiFrame(t, Object.assign({ track, fala, pulos, tGlobal: tG, width: 700, height: 770 }, tutiOpts)) });
    ops.push({ id: 'fx', html: confete(t - 0.15) });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { nome, dur, html, frame, sons, falas, T };
}

module.exports = { criarCartao };
