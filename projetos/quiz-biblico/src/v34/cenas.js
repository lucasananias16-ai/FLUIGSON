'use strict';
/**
 * Vídeo 34 — as cenas dos doze desafios de Jesus Acalma a Tempestade. Vêm do
 * Vídeo 32. O que é novo: o mar se mexe em todas as cenas (`noel.flocos`
 * desenha as ondas, o barquinho e a chuva a cada quadro) e o cenário vira no
 * meio do vídeo, da tempestade para o mar calmo (`CALMO`). O desafio com o
 * corpo é balançar. O número mostrado na tela vem de `roteiro.ordem`.
 */
const fs = require('fs');
const path = require('path');
const Z = require('../anim/ease');
const kit = require('../kit');
const { stageHtml } = require('../anim/render');
const { tutiFrame } = require('../anim/tutiAnim');
const { falaEnvelope, temposPorPausas, emFrases } = require('../anim/fala');
const { confete, veu } = require('../anim/fx');
const P = require('../anim/palco');
const { criarCenaCards } = require('../anim/cenaCards');
const { fundoQuiz } = require('../art/cenario');
const pasto = require('../art/pasto');
const noel = require('../art/tempestade'); // mesmos nomes de cena do Vídeo 4, outro cenário
const rio = require('../art/rio'); // os cartões de verdade e brincadeira
const objetos = require('../art/objetos');
const cr = require('../art/criacao');
const dn = require('../art/daniel');
const salaArt = require('../art/sala');
const mar = require('../art/mar');
const animais = require('../art/animais');
const of = require('../art/oficina');
const ceuNatal = require('../art/ceuNatal');
const desafios = require('./desafios');
const roteiro = require('./roteiro');

const NARR = path.resolve(__dirname, '..', '..', 'v34-biblico-tempestade', 'narracao');
const CONT = roteiro.contagem;
const NUM = roteiro.ordem; // número de dentro → número mostrado na tela
const CALMO = new Set(roteiro.calmo); // desafios (número de dentro) com o mar já calmo
const LINE = P.LINE;
const f = P.f;
const R_ = kit.R;

const manifesto = () => JSON.parse(fs.readFileSync(path.join(NARR, 'narracao.json'), 'utf8')).falas;
const wav = (id) => path.join(NARR, `${id}.wav`);
const desafio = (n) => desafios.find((x) => x.n === n);

/** Volume da voz no instante `t`, para a boca da Tuti. `itens`: [{ t, id, dur }]. */
function vozes(itens) {
  const envs = itens.map((x) => Object.assign({ env: falaEnvelope(wav(x.id)) }, x));
  return (t) => {
    for (const e of envs) if (t >= e.t && t <= e.t + e.dur) return e.env(t - e.t);
    return null;
  };
}

/** Mexe num grupo do cenário (um <g id> dentro do SVG de fundo). */
function grupo(id, { dx = 0, dy = 0, sc = 1, rot = 0, origem = '50% 100%' } = {}) {
  return { id, style: `transform-box:fill-box;transform-origin:${origem};transform:translate(${f(dx)}px,${f(dy)}px) rotate(${f(rot)}deg) scale(${f(sc)})` };
}

/** Nuvens e sol do pasto, sempre em movimento leve. `sol` desloca o sol quando ele ficaria atrás da faixa. */
const ceuVivo = (tG, sol = { dx: 0, dy: 0 }) => [
  { id: 'nv1', style: `transform:translate(${f(16 * Math.sin((tG * 2 * Math.PI) / 11))}px,0px)` },
  { id: 'nv2', style: `transform:translate(${f(-12 * Math.sin((tG * 2 * Math.PI) / 13))}px,0px)` },
  grupo('sol', { dx: sol.dx, dy: sol.dy, sc: 1 + 0.025 * Math.sin((tG * 2 * Math.PI) / 3.2), origem: '50% 50%' }),
];

/** Anel brilhante em volta de um ponto (o pinheiro, o Papai Noel). */
const anelSvg = (cx, cy, rx, ry) =>
  `<svg id="anel" viewBox="0 0 1920 1080"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${LINE}" stroke-width="26"/>` +
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#FFD23F" stroke-width="14"/></svg>`;
const CSS_ANEL = `#anel, #extra, #neve { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; } #anel { opacity: 0; }`;
/** O anel aparece em `t0`, pulsa e some depois de `dura` segundos. */
function opsAnel(t, t0, dura, cx, cy, pulsa = 0.04) {
  const k = Z.outCubic(Z.prog(t, t0, 0.3)) * (1 - Z.prog(t, t0 + dura - 0.4, 0.4));
  const pulso = 1 + pulsa * Math.sin((t - t0) * 2 * Math.PI * 1.6);
  return { id: 'anel', style: `opacity:${f(k)};transform-origin:${cx}px ${cy}px;transform:scale(${f((0.8 + 0.2 * k) * pulso)})` };
}

/** Peças de neve que valem para as cenas de cards: fundo nevado e flocos caindo. */
const comNeve = (opts = {}) => {
  const { extra = {}, calmo = false, ...resto } = opts;
  const tG0 = opts.tGlobal0 || 0;
  const opsExtra = extra.ops;
  return Object.assign({}, resto, {
    fundo: calmo ? noel.fundoCalmo : noel.fundoNeve,
    tutiOpts: {},
    extra: Object.assign({}, extra, {
      ops: (t, T) => [{ id: 'neveF', html: noel.flocos(t + tG0, calmo) }].concat(opsExtra ? opsExtra(t, T) : []),
    }),
  });
};

// =====================================================================
// 1 · Achar o Papai Noel
// =====================================================================
function criarAchar({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  const d = desafio(1);
  const m = manifesto();
  const idQ = 'v34_p1_pergunta';
  const idResposta = 'v34_p1_resposta';
  const fq = m[idQ];
  const fr = m[idResposta];
  const CONT1 = CONT;
  // o vídeo começa aqui: no quadro 0 a faixa já está na tela, a árvore balança e o Zaqueu dá uma espiadinha
  const T = { banner: 0.1, selo: 0.35, pergunta: 1.2 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.6;
  T.dica = T.contagem + CONT1 / 2; // na metade da contagem a árvore balança de novo
  T.revela = T.contagem + CONT1 + 0.1;
  T.pulo = T.revela + 0.25; // o Zaqueu desce da árvore
  T.resposta = T.revela + 1.7;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;

  const E = noel.ESCONDERIJO;
  const arvore = E.arvore;
  const pouso = { x: 1000, chao: 1010 }; // onde o Zaqueu fica depois de descer

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }]
    .concat(P.sonsContagem(T, CONT1))
    .concat([
      { t: T.dica, tipo: 'virada', ganho: 0.4, semente: 9 },
      { t: T.revela + 0.1, tipo: 'virada', ganho: 0.5, semente: 5 },
      { t: T.revela + 0.95, tipo: 'acerto', ganho: 0.6 },
      { t: T.saida, tipo: 'sopro', ganho: 0.4 },
    ]);
  const itens = [
    { t: T.pergunta, id: idQ, dur: fq.dur },
    { t: T.resposta, id: idResposta, dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  const track = [{ t: 0, pose: P.OLHANDO }, { t: T.pergunta - 0.3, pose: P.PROCURANDO, dur: 0.45 }];
  for (let k = 1; T.contagem + k * 3 < T.revela - 0.6; k++) {
    track.push({ t: T.contagem + k * 3, pose: k % 2 ? P.PENSANDO : P.PROCURANDO, dur: 0.6 });
  }
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 });
  track.push({ t: T.resposta + 0.8, pose: P.APONTANDO, dur: 0.5 });
  track.push({ t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];
  // enquanto procura, o olhar da Tuti passeia pela rua
  const ajuste = (p, t) => {
    if (p.armRFront && t < T.revela) p.gaze = [0.25 + 0.65 * Math.sin(((t - T.pergunta) * 2 * Math.PI) / 3.4), -0.3];
  };

  kit.resetIds();
  const css = P.cssBase({ timer: { x: 1000, y: 520 } }) + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaAchar()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    anelSvg(arvore.x + 40, arvore.y - 130, 300, 200) +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  const treme = (t, t0, dura = 0.9, graus = 1.5) => {
    const k = Z.prog(t, t0, dura);
    return k > 0 && k < 1 ? graus * Math.sin((t - t0) * 2 * Math.PI * 5) * (1 - k) : 0;
  };

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));

    // o Zaqueu: espia no começo e na dica; na resposta desce da árvore, cresce e fica na rua
    let dx = 0;
    let dy = -30 * Z.bump(Z.prog(t, T.dica + 0.1, 1.5));
    let sc = 1;
    const kP = Z.prog(t, T.pulo, 1.1);
    if (kP > 0) {
      const e = Z.inOutCubic(kP);
      dx = (pouso.x - E.x) * e;
      dy = (pouso.chao - E.chao) * e - 150 * Math.sin(Math.PI * kP);
      sc = 1 + 0.6 * Z.outBack(kP, 1.4);
      const kF = t - (T.pulo + 1.1); // depois de pousar, dá dois pulinhos de alegria
      if (kF > 0 && kF < 0.9) dy -= 26 * Math.abs(Math.sin((Math.PI * kF) / 0.45));
    }
    ops.push(grupo('oculta', { dx, dy, sc, origem: '50% 100%' }));
    ops.push(grupo('arvoreEsc', { rot: treme(t, T.dica) + treme(t, T.revela + 0.1), origem: '50% 100%' }));
    ops.push(opsAnel(t, T.revela, 1.9, arvore.x + 40, arvore.y - 130));
    ops.push({ id: 'neveF', html: noel.flocos(tG, true, { barco: { x: 700, y: noel.NIVEL + 36, s: 0.3 } }) });

    ops.push(...P.opsTimer(t, T, CONT1));
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, ajuste, tGlobal: tG }) });
    const vida = t - (T.revela + 0.95);
    const festa = vida >= 0 && t < T.saida + 0.7;
    ops.push({
      id: 'fx',
      html: festa ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}${P.brilhos(t, T.revela, pouso.x, pouso.chao - 150, 200, 190)}</g>` : '',
    });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 1, dur, html, frame, sons, falas, T };
}

// =====================================================================
// 2 · Contar as renas
// =====================================================================
/** `r2` (versão 2 de 30/11/2026): desafio rápido, com quatro ovelhinhas e falas curtas. */
function criarContar({ tGlobal0 = 0, entrada = null, saida = null, num = null, r2 = false } = {}) {
  const d = desafio(2);
  const m = manifesto();
  const ID = r2 ? { q: 'v34_r2_p2_pergunta', c: 'v34_r2_contagem', r: 'v34_r2_p2_resposta' } : { q: 'v34_p2_pergunta', c: 'v34_p2_contagem', r: 'v34_p2_resposta' };
  const fq = m[ID.q];
  const fc = m[ID.c];
  const fr = m[ID.r];
  const PX = noel.RENAS_X; // centro de cada figo (ver noel.cenaRenas)
  const LY = PX.map(() => noel.RAIO_Y + 150); // o número fica embaixo do raio
  const GRANDE = { x: 1180, y: 1030 }; // o 3 grandão do final, em cima do mar
  const NOTAS = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77]; // dó, ré, mi, fá, sol, lá, si

  const T = { banner: 0.1, selo: 0.35, pergunta: r2 ? 0.9 : 1.2 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.conta = T.fimPergunta + 0.7;
  T.numeros = fc.partes.map((p) => T.conta + p.ini); // instante de cada número
  T.fimConta = T.conta + fc.dur;
  T.festa = T.fimConta + 0.25; // sino de acerto, o 4 grandão e o confete
  T.resposta = T.festa + 1.25; // a Tuti só fala depois do sino, para a voz ficar limpa
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 1.3;
  const dur = T.saida + 0.75;

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }];
  // um sininho baixinho em cada número: ele acompanha a voz, sem cobrir
  T.numeros.forEach((t, i) => sons.push({ t, tipo: 'nota', freq: NOTAS[i], ganho: 0.18 }));
  sons.push({ t: T.festa, tipo: 'acerto', ganho: 0.55 }, { t: T.saida, tipo: 'sopro', ganho: 0.4 });
  const itens = [
    { t: T.pergunta, id: ID.q, dur: fq.dur },
    { t: T.conta, id: ID.c, dur: fc.dur },
    { t: T.resposta, id: ID.r, dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  const track = [
    { t: 0, pose: P.OLHANDO },
    { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 },
    { t: T.festa - 0.1, pose: P.COMEMORA, dur: 0.28 },
    { t: T.saida, pose: P.OLHANDO, dur: 0.5 },
  ];
  // a Tuti dá um pulinho a cada número e comemora no fim
  const pulos = T.numeros.map((t) => ({ t, n: 1, altura: 16, periodo: 0.34 })).concat([{ t: T.festa, n: 2, altura: 74, periodo: 0.44 }]);

  kit.resetIds();
  const css = P.cssBase() + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaRenas()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    `<svg id="extra" viewBox="0 0 1920 1080"></svg>` +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  const numero = (txt, x, y, size, cor) =>
    `<text x="${x}" y="${f(y)}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${f(size)}" fill="${cor}" stroke="${LINE}" stroke-width="${f(size * 0.14)}" stroke-linejoin="round" paint-order="stroke">${txt}</text>`;

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));
    let marcas = '';
    for (let i = 0; i < PX.length; i++) {
      const k = Z.prog(t, T.numeros[i], 0.45);
      const festa = Z.bump(Z.prog(t, T.festa + 0.08 * i, 0.5));
      // a rena pula quando é contada e de novo na comemoração
      ops.push(grupo(`p${i + 1}`, { dy: -14 * Z.bump(k) - 20 * festa, sc: 1 + 0.35 * Z.bump(k), origem: '50% 0%' }));
      if (k <= 0) continue;
      const some = 1 - Z.prog(t, T.saida, 0.4);
      marcas +=
        `<g opacity="${f(some)}">` +
        numero(i + 1, PX[i], LY[i] - 14 * festa, 120 * Z.outBack(Z.prog(t, T.numeros[i], 0.4), 2.2), '#FFD23F') +
        `</g>`;
    }
    // no fim, o 4 grandão
    const k5 = Z.prog(t, T.festa, 0.5);
    if (k5 > 0) {
      const some = 1 - Z.prog(t, T.saida, 0.4);
      marcas += `<g opacity="${f(some)}">${numero(PX.length, GRANDE.x, GRANDE.y - 10 * Math.sin((t - T.festa) * 2 * Math.PI * 0.9), 300 * Z.outBack(k5, 2), '#4DA3FF')}</g>`;
    }
    ops.push({ id: 'extra', html: marcas });
    if (r2) ops.push({ id: 'p5', style: 'display:none' }); // na versão 2 são só quatro ovelhinhas
    ops.push({ id: 'timer', style: 'transform:scale(0)' });
    ops.push({ id: 'neveF', html: noel.flocos(tG, false, { barco: { x: 650, y: noel.NIVEL + 36, s: 0.24 } }) });
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, tGlobal: tG }) });
    const vida = t - (T.festa + 0.15);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 2, dur, html, frame, sons, falas, T };
}

// =====================================================================
// 3, 9, 11 e 12 · Três cards que viram
// =====================================================================
function criarEscolher(n, opts = {}) {
  return criarCenaCards(
    comNeve(Object.assign({ calmo: CALMO.has(n), num: NUM[n], q: desafio(n), narrDir: NARR, idPergunta: `v34_p${n}_pergunta`, idResposta: `v34_p${n}_resposta`, contagem: CONT }, opts))
  );
}

// =====================================================================
// 4 · De quem é a sombra?
// =====================================================================
function criarSombra({ n: nD = 4, ...opts } = {}) {
  const d = desafio(nD); // 4, ou 16 na versão 2 (passarinho, pastor e ovelha)
  kit.resetIds();
  // a sombra é sempre a do desenho da opção certa; o painel usa nomes internos próprios, para não se misturar com os dos cards
  const figura = kit.withOutline(6.5, d.opcoes.find((o) => o.certa).arte).replace(/(id="|url\(#)k(\d+)/g, '$1painel$2');
  const painel =
    `<div id="painel"><svg id="sombraCor" viewBox="0 0 1000 1000">${figura}</svg>` +
    `<svg id="sombraPreta" viewBox="0 0 1000 1000">${pasto.sombra(figura, 'silhueta3')}</svg></div>`;
  const css = `
    #painel { position: absolute; left: 412px; top: 222px; width: 450px; height: 540px; border-radius: 52px; border: 7px solid ${LINE};
      background: #E4DAFB; overflow: hidden; box-shadow: 0 16px 0 rgba(61,44,78,.16); }
    #painel svg { position: absolute; left: 15px; top: 60px; width: 420px; height: 420px; }
    #sombraCor { opacity: 0; }
  `;
  const extra = {
    css,
    antes: painel,
    sons: (T) => [{ t: 0.55, tipo: 'pouso', ganho: 0.45 }, { t: T.revela + 0.4, tipo: 'plim', ganho: 0.45 }],
    ops: (t, T) => {
      const kIn = Z.prog(t, 0.2, 0.55);
      const dy = -820 * (1 - Z.outBack(kIn, 1.0)) + 1000 * Z.inCubic(Z.prog(t, T.saida, 0.55));
      const k = Z.inOutCubic(Z.prog(t, T.revela + 0.35, 0.8)); // a sombra ganha cor
      const flash = 1 + 0.05 * Z.bump(Z.prog(t, T.revela + 0.35, 0.8));
      return [
        { id: 'painel', style: `transform:translate(0px,${f(dy)}px) scale(${f(flash)});opacity:${kIn > 0 ? 1 : 0}` },
        { id: 'sombraPreta', style: `opacity:${f(1 - k)}` },
        { id: 'sombraCor', style: `opacity:${f(k)}` },
      ];
    },
  };
  return criarCenaCards(
    comNeve(
    Object.assign(
      {
        num: NUM[4],
        q: d,
        narrDir: NARR,
        idPergunta: `v34_p${nD}_pergunta`,
        idResposta: `v34_p${nD}_resposta`,
        contagem: CONT,
        layout: { cx: [816, 1136, 1456], cy: 260, escala: 300 / 440, timer: { x: 1356, y: 880 } },
        extra,
      },
      opts
    )
    )
  );
}

// =====================================================================
// 8 · Sequência: vela, sino, vela, sino...
// =====================================================================
function criarSequencia(opts = {}) {
  kit.resetIds();
  const AMAR = noel.nuvem; // a resposta: depois do raio vem a nuvem
  const VELA = noel.raio;
  const FILA = [VELA, AMAR, VELA, AMAR, VELA];
  const X0 = 560;
  const PASSO = 150;
  const item = (fn, i) => `<g transform="translate(${X0 + i * PASSO},196) scale(0.13)">${kit.withOutline(6.5 / 0.13, fn)}</g>`;
  const fita =
    `<svg id="fila" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px">` +
    `<rect x="${X0 - 30}" y="186" width="${6 * PASSO + 50}" height="150" rx="40" fill="#fff" stroke="${LINE}" stroke-width="7"/>` +
    FILA.map(item).join('') +
    `<rect x="${X0 + 5 * PASSO + 4}" y="200" width="122" height="122" rx="28" fill="#FFF1B8" stroke="${LINE}" stroke-width="6" stroke-dasharray="16 12"/>` +
    `<text id="interroga" x="${X0 + 5 * PASSO + 65}" y="296" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${LINE}">?</text>` +
    `<g id="certoFila" style="opacity:0">${item(AMAR, 5)}</g></svg>`;
  const extra = {
    antes: fita,
    ops: (t, T) => {
      const kIn = Z.outBack(Z.prog(t, 0.3, 0.5), 1.4);
      const k = Z.prog(t, T.revela + 0.9, 0.5);
      return [
        { id: 'fila', style: `position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:960px 260px;transform:scale(${f(kIn * (1 - Z.prog(t, T.saida, 0.4)))})` },
        { id: 'interroga', style: `opacity:${f(1 - k)}` },
        { id: 'certoFila', style: `opacity:${f(k)}` },
      ];
    },
  };
  return criarCenaCards(comNeve(Object.assign({ num: NUM[8], q: desafio(8), narrDir: NARR, idPergunta: 'v34_p8_pergunta', idResposta: 'v34_p8_resposta', contagem: CONT, primeiraOpcao: 2, layout: { cx: [470, 920, 1370], cy: 350, escala: 0.8, timer: { x: 1160, y: 930 } }, extra }, opts)));
}

// =====================================================================
// 6 · Qual é o maior?
// =====================================================================
/** `rapido`: cronômetro de 5 s (é o desafio 2 do vídeo). */
function criarComparar({ tGlobal0 = 0, entrada = null, saida = null, num = null, rapido = false } = {}) {
  const d = desafio(6);
  const m = manifesto();
  const fq = m.v34_p6_pergunta;
  const fr = m.v34_p6_resposta;
  // onde fica a régua de cada um na cena (ver noel.cenaComparar)
  // `NOEL` é o meia grande, à esquerda; `DUENDE` é o pequeno, à direita
  const NOEL = { x: noel.GRANDE.x + 290, topo: noel.CHAO - 500, chao: noel.CHAO };
  const DUENDE = { x: noel.PEQUENO.x + 140, topo: noel.CHAO - 215, chao: noel.CHAO };
  const ANEL = { x: noel.GRANDE.x, y: noel.CHAO - 260 };

  const CONTc = rapido ? 5 : CONT;
  // o vídeo começa aqui: no quadro 0 a faixa já está na tela e as ondas já se mexem
  const T = { banner: -0.4, selo: -0.2, pergunta: 0.35 };
  T.duende = T.pergunta + fq.partes[1].ini - 0.12; // "a da esquerda...": a pequena pula um instante antes
  T.noel = T.pergunta + fq.partes[2].ini - 0.12; // "ou a da direita?"
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.4;
  T.revela = T.contagem + CONTc + 0.1;
  T.resposta = T.revela + 1.3;
  T.fimResposta = T.resposta + fr.dur;
  // "Mas o duendezinho ajuda muito!": começa a segunda frase
  const fr2 = temposPorPausas(wav('v34_p6_resposta'), emFrases(fr.texto))[1];
  T.mas = T.resposta + fr2.ini;
  T.saida = T.fimResposta + 0.4;
  const dur = T.saida + 0.75;

  const sons = [{ t: 0.02, tipo: 'sopro', ganho: 0.5 }]
    .concat(P.sonsContagem(T, CONTc))
    .concat([
      { t: T.duende, tipo: 'pouso', ganho: 0.24 },
      { t: T.noel, tipo: 'pouso', ganho: 0.4 },
      { t: T.revela + 0.95, tipo: 'acerto', ganho: 0.6 },
      { t: T.saida, tipo: 'sopro', ganho: 0.4 },
    ]);
  const itens = [
    { t: T.pergunta, id: 'v34_p6_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v34_p6_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  const track = P.pensando(
    [
      { t: 0, pose: P.OLHANDO },
      { t: 0.05, pose: 'perguntando', dur: 0.3 },
      { t: T.duende - 0.35, pose: P.APONTANDO, dur: 0.45 },
      { t: T.fimPergunta + 0.15, pose: P.PENSANDO, dur: 0.5 },
    ],
    T
  );
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 });
  track.push({ t: T.resposta + 1.2, pose: P.APONTANDO, dur: 0.6 });
  track.push({ t: T.mas, pose: P.FELIZ, dur: 0.6 });
  track.push({ t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];

  kit.resetIds();
  const css = P.cssBase({ timer: { x: 1080, y: 420 } }) + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaComparar()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    anelSvg(ANEL.x, ANEL.y, 300, 330) +
    `<svg id="extra" viewBox="0 0 1920 1080"></svg>` +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  /** Régua que cresce do chão até a altura de cada um. */
  function regua(x, quem, k, cor, cap = 46) {
    if (k <= 0) return '';
    const topo = quem.chao - (quem.chao - quem.topo) * k;
    let tracos = '';
    for (let y = quem.chao - 60; y > topo + 20; y -= 60) tracos += `M${x - 16} ${y} L${x + 16} ${y} `;
    return (
      `<path d="M${x} ${quem.chao} L${x} ${f(topo)}" stroke="${LINE}" stroke-width="34" stroke-linecap="round" fill="none"/>` +
      `<path d="M${x} ${quem.chao} L${x} ${f(topo)}" stroke="${cor}" stroke-width="20" stroke-linecap="round" fill="none"/>` +
      `<path d="${tracos}" stroke="${LINE}" stroke-width="6" stroke-linecap="round" fill="none"/>` +
      `<path d="M${x - cap} ${f(topo)} L${x + cap} ${f(topo)}" stroke="${LINE}" stroke-width="16" stroke-linecap="round" fill="none"/>`
    );
  }

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));

    // cada um se mexe quando a Tuti fala o nome dele
    const kO = Z.bump(Z.prog(t, T.duende, 0.5));
    ops.push(grupo('ov', { dy: -34 * kO + 10 * Math.sin((tG * 2 * Math.PI) / 1.9), sc: 1 + 0.03 * Math.sin((tG * 2 * Math.PI) / 1.9) }));
    const kC = Z.bump(Z.prog(t, T.noel, 0.55));
    const cresce = 0.035 * Z.outBack(Z.prog(t, T.revela + 0.8, 0.6), 2.2); // na resposta, o Papai Noel "cresce"
    ops.push(grupo('ca', { sc: 1 + 0.03 * kC + cresce + 0.025 * Math.sin((tG * 2 * Math.PI) / 2.3 + 1), dy: -6 * kC }));
    ops.push(opsAnel(t, T.revela + 0.3, 2.4, ANEL.x, ANEL.y, 0.018));
    ops.push({ id: 'neveF', html: noel.flocos(tG, false, { barco: { x: 1090, y: noel.NIVEL + 110, s: 0.28 } }) });

    // réguas de altura na resposta
    const some = 1 - Z.prog(t, T.saida, 0.4);
    const kR = Z.outCubic(Z.prog(t, T.revela + 0.5, 1.0));
    ops.push({ id: 'extra', html: kR > 0 ? `<g opacity="${f(some)}">${regua(DUENDE.x, DUENDE, kR, '#4DA3FF', 30)}${regua(NOEL.x, NOEL, kR, '#FFD23F')}</g>` : '' });

    ops.push(...P.opsTimer(t, T, CONTc));
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, tGlobal: tG }) });
    const vida = t - (T.revela + 0.95);
    let fx = '';
    if (vida >= 0 && t < T.saida + 0.7) {
      fx = `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}`;
      if (t >= T.mas - 0.2) fx += P.brilhos(t, T.mas, ANEL.x, ANEL.y, 300, 280);
      fx += '</g>';
    }
    ops.push({ id: 'fx', html: fx });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 4, dur, html, frame, sons, falas, T };
}

const NOTAS3 = [523.25, 659.25, 783.99]; // dó, mi, sol: um sininho para cada um que aparece
const ids = (n) => ({ mostrar: `v34_p${n}_mostrar`, pergunta: `v34_p${n}_pergunta`, resposta: `v34_p${n}_resposta` });

// =====================================================================
// Mostrar: os desenhos aparecem e somem numa nuvem
// =====================================================================
function criarMostrar(n, { tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  const d = desafio(n);
  const cfg = d.mostrar;
  const fm = manifesto()[ids(n).mostrar];
  const N = cfg.itens.length;
  const T = { banner: 0.1, selo: 0.35, fala: 0.9 };
  T.fimFala = T.fala + fm.dur;
  T.ap = cfg.modo === 'aparece' ? cfg.itens.map((_, i) => T.fimFala + 0.5 + 1.1 * i) : cfg.itens.map((_, i) => 0.45 + 0.12 * i);
  T.puff = cfg.modo === 'aparece' ? T.ap[N - 1] + 1.6 : Math.max(T.fimFala, T.ap[N - 1] + 0.5) + 2.2;
  T.volta = T.puff + 0.75;
  const dur = cfg.modo === 'sumiu' ? T.volta + 1.8 : T.puff + 1.3;
  T.saida = dur + 10; // a faixa da pergunta fica: a cena seguinte é a pergunta do mesmo desafio

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }];
  T.ap.forEach((t, i) => sons.push(cfg.modo === 'aparece' ? { t: t + 0.05, tipo: 'nota', freq: NOTAS3[i % 3], ganho: 0.3 } : { t: t + 0.3, tipo: 'pouso', ganho: 0.3 }));
  sons.push({ t: T.puff, tipo: 'sopro', ganho: 0.5 });
  if (cfg.modo === 'sumiu') sons.push({ t: T.volta, tipo: 'virada', ganho: 0.4, semente: 3 });
  const falas = [{ t: T.fala, id: ids(n).mostrar }];

  const env = falaEnvelope(path.join(NARR, `${ids(n).mostrar}.wav`));
  const fala = (t) => (t >= T.fala && t <= T.fimFala ? env(t - T.fala) : null);
  const track = [
    { t: 0, pose: P.OLHANDO },
    { t: T.fala - 0.3, pose: P.APONTANDO, dur: 0.45 },
    { t: T.fimFala + 0.2, pose: P.OLHANDO, dur: 0.5 },
    { t: T.puff - 0.2, pose: P.PENSANDO, dur: 0.5 },
  ];

  kit.resetIds();
  const tam = (it) => 1000 * it.s;
  const itensHtml = cfg.itens
    .map((it, i) => `<svg id="m${i}" viewBox="0 0 1000 1000" style="position:absolute;left:${f(it.x - tam(it) / 2)}px;top:${f(it.y - tam(it) / 2)}px;width:${f(tam(it))}px;height:${f(tam(it))}px;transform:scale(0)">${kit.withOutline(6.5 / it.s, it.arte)}</svg>`)
    .join('');
  const nuvem = kit.withOutline(14, () => kit.cloud([[-120, 20, 90], [-40, -50, 110], [70, -30, 100], [140, 30, 80], [0, 50, 100]], { fill: '#FFFFFF', shade: '#E3DDF2' }));
  const nuvensHtml = cfg.itens
    .map((it, i) => `<svg id="n${i}" viewBox="-260 -200 520 400" style="position:absolute;left:${f(it.x - 200)}px;top:${f(it.y - 160)}px;width:400px;height:320px;transform:scale(0)">${nuvem}</svg>`)
    .join('');
  let vazio = '';
  if (cfg.modo === 'sumiu') {
    const it = cfg.itens[cfg.falta];
    vazio = `<div id="vazio" style="position:absolute;left:${f(it.x - 100)}px;top:${f(it.y - 100)}px;width:200px;height:200px;border-radius:40px;background:#FFF1B8;border:7px dashed ${LINE};font-size:130px;font-weight:700;display:flex;align-items:center;justify-content:center;transform:scale(0)">?</div>`;
  }
  const css = P.cssBase();
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${CALMO.has(n) ? noel.fundoCalmo() : noel.fundoNeve()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    vazio +
    itensHtml +
    nuvensHtml +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = P.opsBanner(t, T);
    cfg.itens.forEach((it, i) => {
      const kIn = Z.outBack(Z.prog(t, T.ap[i], 0.4), 1.8);
      const some = Z.prog(t, T.puff + 0.18, 0.12);
      let sc = kIn * (1 - some);
      if (cfg.modo === 'sumiu' && i !== cfg.falta) sc += some * Z.outBack(Z.prog(t, T.volta + 0.06 * i, 0.4), 1.8);
      const bob = 6 * Math.sin((tG * 2 * Math.PI) / 2.4 + i * 1.3);
      ops.push({ id: `m${i}`, style: `position:absolute;left:${f(it.x - tam(it) / 2)}px;top:${f(it.y - tam(it) / 2)}px;width:${f(tam(it))}px;height:${f(tam(it))}px;transform:translate(0px,${f(bob)}px) scale(${f(sc)})` });
      const kN = Z.prog(t, T.puff + 0.03 * i, 0.75);
      ops.push({ id: `n${i}`, style: `position:absolute;left:${f(it.x - 200)}px;top:${f(it.y - 160)}px;width:400px;height:320px;opacity:${f(1 - Z.prog(kN, 0.6, 0.4))};transform:scale(${f(1.15 * Z.outCubic(Math.min(1, kN * 2)))})` });
    });
    if (cfg.modo === 'sumiu') {
      const k = Z.outBack(Z.prog(t, T.volta + 0.25, 0.4), 2);
      ops.push({ id: 'vazio', style: `transform:scale(${f(k * (1 + 0.04 * Math.sin(t * 2 * Math.PI * 1.2)))})` });
    }
    ops.push({ id: 'neveF', html: noel.flocos(tG, CALMO.has(n)) });
    ops.push({ id: 'timer', style: 'transform:scale(0)' });
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, tGlobal: tG }) });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: n, dur, html, frame, sons, falas, T };
}

// =====================================================================
// Pergunta com lembrete: três cards e a faixa de cima
// =====================================================================
function criarLembrete(n, opts = {}) {
  const d = desafio(n);
  const lem = d.lembrete;
  kit.resetIds();
  const M = Math.max(lem.antes.length, lem.depois.length);
  const PASSO = 160;
  const LARG = M * PASSO + 40;
  const X0 = 960 - LARG / 2;
  const pos = (i, m) => 960 - (m * PASSO) / 2 + i * PASSO + 14; // canto de cada desenho, centrado na faixa
  const desenho = (fn, x) => `<g transform="translate(${f(x)},196) scale(0.13)">${kit.withOutline(6.5 / 0.13, fn)}</g>`;
  const caixa = (x) =>
    `<rect x="${f(x)}" y="200" width="122" height="122" rx="28" fill="#FFF1B8" stroke="${LINE}" stroke-width="6" stroke-dasharray="16 12"/>` +
    `<text x="${f(x + 61)}" y="296" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${LINE}">?</text>`;
  const antes = lem.antes
    .map((e, i) => {
      const x = pos(i, lem.antes.length);
      if (e.vazio) return caixa(x);
      if (e.cinza) return `<g transform="translate(${f(x)},196) scale(0.13)">${pasto.sombra(kit.withOutline(6.5 / 0.13, e.cinza), `cinza${n}`)}</g>`;
      return desenho(e.arte, x);
    })
    .join('');
  const depois = lem.depois
    .map((e, i) => {
      const x = pos(i, lem.depois.length);
      const num = e.num
        ? `<circle cx="${f(x + 14)}" cy="208" r="26" fill="#2E8BFF" stroke="${LINE}" stroke-width="5"/><text x="${f(x + 14)}" y="222" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#fff">${e.num}</text>`
        : '';
      return desenho(e.arte, x) + num;
    })
    .join('');
  const fita =
    `<svg id="fila" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px">` +
    `<rect x="${f(X0)}" y="186" width="${f(LARG)}" height="150" rx="40" fill="#fff" stroke="${LINE}" stroke-width="7"/>` +
    `<g id="fitaA">${antes}</g><g id="fitaD" style="opacity:0">${depois}</g></svg>`;
  const extra = {
    antes: fita,
    sons: (T) => [{ t: T.revela + 0.9, tipo: 'plim', ganho: 0.35 }],
    ops: (t, T) => {
      const kIn = Z.outBack(Z.prog(t, 0.3, 0.5), 1.4);
      const k = Z.prog(t, T.revela + 0.9, 0.5);
      return [
        { id: 'fila', style: `position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:960px 260px;transform:scale(${f(kIn * (1 - Z.prog(t, T.saida, 0.4)))})` },
        { id: 'fitaA', style: `opacity:${f(1 - k)}` },
        { id: 'fitaD', style: `opacity:${f(k)}` },
      ];
    },
  };
  return criarCenaCards(
    comNeve(Object.assign(
      {
        calmo: CALMO.has(n),
        num: NUM[n],
        tutiOpts: {},
        q: d,
        narrDir: NARR,
        idPergunta: ids(n).pergunta,
        idResposta: ids(n).resposta,
        contagem: CONT,
        primeiraOpcao: d.primeiraOpcao || 1,
        layout: { cx: [470, 920, 1370], cy: 350, escala: 0.8, timer: { x: 1160, y: 930 } },
        fundo: noel.fundoNeve,
        extra,
      },
      opts
    ))
  );
}

// =====================================================================
// 12 · O que está faltando? (o céu sem o arco-íris)
// =====================================================================
function criarFalta(opts = {}) {
  const d = desafio(5);
  kit.resetIds();
  // a praia do painel usa nomes internos próprios, para não se misturar com os dos cards
  const figura = kit.withOutline(6.5, () => noel.ceuSemArco()).replace(/(id="|url\(#)k(\d+)/g, '$1painel$2');
  // o fogo aparece na lareira na resposta
  const chapeu = kit.withOutline(6.5, noel.arcoCai);
  const painel =
    `<div id="painel"><svg id="figura" viewBox="0 0 1000 1000">${figura}</svg>` +
    `<svg id="chapeuCai" viewBox="0 0 1000 1000">${chapeu}</svg>` +
    `<div id="interroga">?</div></div>`;
  const css = `
    #painel { position: absolute; left: 412px; top: 222px; width: 450px; height: 540px; border-radius: 52px; border: 7px solid ${LINE};
      background: #E4DAFB; overflow: hidden; box-shadow: 0 16px 0 rgba(61,44,78,.16); }
    #painel svg { position: absolute; left: 15px; top: 60px; width: 420px; height: 420px; }
    #chapeuCai { opacity: 0; }
    #interroga { position: absolute; left: 290px; top: 70px; width: 120px; height: 120px; border-radius: 50%; background: #FFF1B8; border: 6px dashed ${LINE};
      font-size: 84px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  `;
  const extra = {
    css,
    antes: painel,
    sons: (T) => [{ t: 0.55, tipo: 'pouso', ganho: 0.45 }, { t: T.revela + 0.4, tipo: 'plim', ganho: 0.45 }],
    ops: (t, T) => {
      const kIn = Z.prog(t, 0.2, 0.55);
      const dy = -820 * (1 - Z.outBack(kIn, 1.0)) + 1000 * Z.inCubic(Z.prog(t, T.saida, 0.55));
      // na resposta, o "?" some e o fogo cai do alto na lareira, com um quiquezinho
      const kC = Z.prog(t, T.revela + 0.35, 0.7);
      const queda = 0; // o arco-íris não cai: ele vai aparecendo
      const flash = 1 + 0.05 * Z.bump(Z.prog(t, T.revela + 0.9, 0.6));
      return [
        { id: 'painel', style: `transform:translate(0px,${f(dy)}px) scale(${f(flash)});opacity:${kIn > 0 ? 1 : 0}` },
        { id: 'interroga', style: `opacity:${f(1 - Z.prog(t, T.revela + 0.2, 0.3))};transform:scale(${f(1 + 0.06 * Math.sin(t * 2 * Math.PI * 1.2))})` },
        { id: 'chapeuCai', style: `opacity:${f(Z.outCubic(kC))};transform:translate(0px,${f(queda)}px)` },
      ];
    },
  };
  return criarCenaCards(
    comNeve(
    Object.assign(
      {
        calmo: true,
        num: NUM[5],
        q: d,
        narrDir: NARR,
        idPergunta: 'v34_p5_pergunta',
        idResposta: 'v34_p5_resposta',
        contagem: CONT,
        layout: { cx: [816, 1136, 1456], cy: 260, escala: 300 / 440, timer: { x: 1356, y: 880 } },
        extra,
      },
      opts
    )
    )
  );
}

// =====================================================================
// Com o corpo: "balance com o barco!" (tipo T19)
// =====================================================================
/**
 * Não tem certo nem errado: a Tuti chama e fala "pra lá, pra cá, pra lá". A
 * cada parte o barco grande e a Tuti tombam para um lado, e uma seta mostra
 * o lado. A criança balança junto. Sem cronômetro.
 */
function criarCorpo({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds();
  const d = desafio(13);
  const m = manifesto();
  const fq = m.v34_p13_pergunta;
  const fc = m.v34_p13_contagem; // partes: pra lá, pra cá, pra lá
  const fr = m.v34_p13_resposta;
  const B = noel.BARCO_G;
  const LADO = [1, -1, 1]; // pra lá (direita), pra cá (esquerda), pra lá
  const T = { banner: 0.1, selo: 0.35, pergunta: 1.0 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.conta = T.fimPergunta + 0.5;
  T.numeros = fc.partes.map((p) => T.conta + p.ini);
  T.fimConta = T.conta + fc.dur;
  T.festa = T.fimConta + 0.5;
  T.resposta = T.festa + 1.0;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }];
  T.numeros.forEach((t) => sons.push({ t, tipo: 'sopro', ganho: 0.45 }));
  sons.push({ t: T.festa, tipo: 'acerto', ganho: 0.55 }, { t: T.saida, tipo: 'sopro', ganho: 0.4 });
  const itens = [
    { t: T.pergunta, id: 'v34_p13_pergunta', dur: fq.dur },
    { t: T.conta, id: 'v34_p13_contagem', dur: fc.dur },
    { t: T.resposta, id: 'v34_p13_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  // para que lado o barco (e a Tuti) tombam no instante t: de -1 a 1
  const tomba = (t) => {
    let v = 0;
    T.numeros.forEach((tn, i) => (v += (LADO[i] - (i ? LADO[i - 1] : 0)) * Z.inOutCubic(Z.prog(t, tn - 0.1, 0.55))));
    return v * (1 - Z.inOutCubic(Z.prog(t, T.festa - 0.2, 0.5)));
  };
  const track = [
    { t: 0, pose: P.OLHANDO },
    { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 },
    { t: T.conta - 0.2, pose: P.FELIZ, dur: 0.4 },
    { t: T.festa - 0.1, pose: P.COMEMORA, dur: 0.28 },
    { t: T.resposta + 1.6, pose: P.FELIZ, dur: 0.5 },
    { t: T.saida, pose: P.OLHANDO, dur: 0.5 },
  ];
  const pulos = [{ t: T.festa, n: 2, altura: 74, periodo: 0.44 }];
  // a Tuti inclina o corpo e a cabeça junto com o barco
  const ajuste = (p, t) => {
    const v = tomba(t);
    p.lean = (p.lean || 0) + 7 * v;
    p.headTilt = (p.headTilt || 0) + 12 * v;
  };

  const css = P.cssBase() + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaBalanco()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    `<svg id="extra" viewBox="0 0 1920 1080"></svg>` +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  /** Seta grande para um lado (1 = direita, -1 = esquerda). */
  const seta = (x, y, lado, k) =>
    `<g transform="translate(${x},${f(y)}) scale(${f(lado * k)},${f(k)})"><path d="M-110 -40 L30 -40 L30 -96 L130 0 L30 96 L30 40 L-110 40Z" fill="#FFD23F" stroke="${LINE}" stroke-width="14" stroke-linejoin="round"/></g>`;

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));
    const v = tomba(t);
    // o barco: balança de leve o tempo todo e tomba de verdade em cada "pra lá, pra cá"
    const leve = 3 * Math.sin((tG * 2 * Math.PI) / 1.7);
    ops.push({ id: 'sobe', style: `transform-origin:${B.x}px ${B.y + 90}px;transform:translate(${f(40 * v)}px,${f(12 * Math.sin((tG * 2 * Math.PI) / 1.7 + 1))}px) rotate(${f(leve + 17 * v)}deg)` });
    ops.push({ id: 'neveF', html: noel.flocos(tG, false, { barco: false, tras: false }) });

    let marcas = '';
    const some = 1 - Z.prog(t, T.saida, 0.4);
    T.numeros.forEach((tn, i) => {
      const k = Z.outBack(Z.prog(t, tn - 0.05, 0.35), 2) * (1 - Z.prog(t, i < 2 ? T.numeros[i + 1] - 0.25 : T.festa, 0.2));
      if (k <= 0) return;
      marcas += `<g opacity="${f(some)}">${seta(B.x + LADO[i] * 40 * Z.prog(t, tn, 0.6), 330, LADO[i], k)}</g>`;
    });
    ops.push({ id: 'extra', html: marcas });
    ops.push({ id: 'timer', style: 'transform:scale(0)' });
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, ajuste, tGlobal: tG }) });
    const vida = t - (T.festa + 0.15);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 6, dur, html, frame, sons, falas, T };
}

module.exports = { criarCorpo, criarFalta, criarAchar, criarContar, criarSombra, criarEscolher, criarComparar, criarSequencia, criarMostrar, criarLembrete };
