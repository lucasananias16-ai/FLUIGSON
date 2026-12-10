'use strict';
/**
 * Vídeo 38 — as cenas dos doze desafios da Rainha Ester, todas no salão do
 * palácio. Vêm dos Vídeos 37, 36 e 35. O que é novo: a abertura com a sombra
 * atrás da cortina (a cortina sobe na resposta) e o desafio da reverência,
 * em que a rainha e a Tuti abaixam e levantam. O número mostrado na tela vem
 * de `roteiro.ordem`.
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
const noel = require('../art/ester'); // mesmos nomes de cena do Vídeo 4, outro cenário
const fz = require('../art/fazenda'); // o cavalo da abertura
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

const NARR = path.resolve(__dirname, '..', '..', 'v38-biblico-rainha-ester', 'narracao');
const CONT = roteiro.contagem;
const NUM = roteiro.ordem; // número de dentro → número mostrado na tela
const CALMO = new Set(roteiro.calmo); // desafios (número de dentro) que acontecem na pousada, de tardinha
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
  const idQ = 'v38_p1_pergunta';
  const idResposta = 'v38_p1_resposta';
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
  const pouso = { x: 900, chao: 1010 }; // onde o Zaqueu fica depois de descer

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
    anelSvg(arvore.x + 120, arvore.y - 130, 230, 190) +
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
      sc = 1 + 0.25 * Z.outBack(kP, 1.4);
      const kF = t - (T.pulo + 1.1); // depois de pousar, dá dois pulinhos de alegria
      if (kF > 0 && kF < 0.9) dy -= 26 * Math.abs(Math.sin((Math.PI * kF) / 0.45));
    }
    ops.push(grupo('oculta', { dx, dy, sc, origem: '50% 100%' }));
    ops.push(grupo('arvoreEsc', { rot: treme(t, T.dica) + treme(t, T.revela + 0.1), origem: '50% 100%' }));
    ops.push(opsAnel(t, T.revela, 1.9, arvore.x + 120, arvore.y - 130));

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

// =====================================================================
// 3, 9, 11 e 12 · Três cards que viram
// =====================================================================
function criarEscolher(n, opts = {}) {
  return criarCenaCards(
    comNeve(Object.assign({ calmo: CALMO.has(n), num: NUM[n], q: desafio(n), narrDir: NARR, idPergunta: `v38_p${n}_pergunta`, idResposta: `v38_p${n}_resposta`, contagem: CONT }, opts))
  );
}

// =====================================================================
// 4 · De quem é a sombra?
// =====================================================================

// =====================================================================
// 8 · Sequência: vela, sino, vela, sino...
// =====================================================================

// =====================================================================
// 6 · Qual é o maior?
// =====================================================================
/** `rapido`: cronômetro de 5 s (é o desafio 2 do vídeo). */

const NOTAS3 = [523.25, 659.25, 783.99]; // dó, mi, sol: um sininho para cada um que aparece
const ids = (n) => ({ mostrar: `v38_p${n}_mostrar`, pergunta: `v38_p${n}_pergunta`, resposta: `v38_p${n}_resposta` });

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
// 2 · A diferente: três túnicas marrons e a colorida
// =====================================================================

// =====================================================================
// 8 · Memória: onde está o saco de trigo?
// =====================================================================

// =====================================================================
// 10 · Qual é o menor? (o saco grande, à esquerda, e o saquinho)
// =====================================================================

// =====================================================================
// 1 · Contar as cores da túnica (abre o vídeo)
// =====================================================================
/**
 * O vídeo começa aqui: no quadro 0 a faixa da pergunta e a túnica branca já
 * estão na tela. A cada número uma faixa da túnica se pinta e o número
 * aparece ao lado dela, da mesma cor. Sem cronômetro.
 */

// =====================================================================
// Com o corpo: "levante bem alto!" (tipo T19)
// =====================================================================
/**
 * Não tem certo nem errado: a Tuti chama e conta "um, dois, três". A cada
 * número o José levanta o saco de trigo lá no alto e desce, e a Tuti levanta
 * os braços junto. A criança imita. Sem cronômetro.
 */

// =====================================================================
// 10 · Contar as estrelas no céu da pousada
// =====================================================================
function criarContar({ tGlobal0 = 0, entrada = null, saida = null, num = null, r2 = false } = {}) {
  const d = desafio(2);
  const m = manifesto();
  const ID = r2 ? { q: 'v38_r2_p2_pergunta', c: 'v38_r2_contagem', r: 'v38_r2_p2_resposta' } : { q: 'v38_p2_pergunta', c: 'v38_p2_contagem', r: 'v38_p2_resposta' };
  const fq = m[ID.q];
  const fc = m[ID.c];
  const fr = m[ID.r];
  const PX = r2 ? noel.RENAS_X.slice(0, 4) : noel.RENAS_X; // centro de cada rena (ver noel.cenaRenas)
  const LY = noel.ESTRELA_Y.map(() => 470); // os números ficam em fila, acima da coroa
  const GRANDE = { x: 700, y: 760 }; // o 4 grandão do final, ao lado da coroa
  const NOTAS = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0]; // dó, ré, mi, fá, sol, lá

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
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaRenas()}<g id="neveF"></g></svg>` +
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
      ops.push(grupo(`p${i + 1}`, { dy: -14 * Z.bump(k) - 20 * festa, sc: 1 + 0.45 * Z.bump(k), origem: '50% 50%' }));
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
    ops.push({ id: 'neveF', html: noel.flocos(tG) });
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, tGlobal: tG }) });
    const vida = t - (T.festa + 0.15);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 2, dur, html, frame, sons, falas, T };
}

// =====================================================================
// 2 · Qual pedra é a maior?
// =====================================================================

// =====================================================================
// 1 · O que falta no joelho? (abre o vídeo; duas opções)
// =====================================================================
/**
 * No quadro 0 o moço já está na estrada, chorando, com o dodói piscando no
 * joelho. As duas opções aparecem em balões quando são faladas; cronômetro
 * de 5 s. Na resposta o curativo cai no joelho e o moço sorri.
 */

// =====================================================================
// Com o corpo: "assopre o dodói!" (tipo T19)
// =====================================================================
/**
 * Não tem certo nem errado: a Tuti chama e faz "fuu, fuu, fuu". A cada sopro
 * sai um ventinho da Tuti até o joelho do moço e o dodói fica mais fraquinho,
 * até sumir. A criança assopra junto. Sem cronômetro.
 */

// =====================================================================
// 1 · Quem está atrás da cortina? (abre o vídeo; duas opções)
// =====================================================================
/**
 * No quadro 0 a cortina já está fechada, com a sombra da rainha mexendo atrás
 * dela. As duas opções aparecem em balões quando são faladas; cronômetro de
 * 5 s. Na resposta a cortina sobe e a rainha aparece.
 */
function criarQuem({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds(); // antes de qualquer desenho, para os nomes internos não dependerem da cena anterior
  const d = desafio(15);
  const m = manifesto();
  const fq = m.v38_p15_pergunta; // partes: a pergunta, "o bebê", "ou o patinho"
  const fr = m.v38_p15_resposta;
  const CONTc = 5;
  const OPC = [
    { x: 660, y: 420, arte: kit.withOutline(6.5 / 0.26, noel.ester), certa: true },
    { x: 1640, y: 520, arte: kit.withOutline(6.5 / 0.26, fz.cavalo) },
  ];
  const T = { banner: -0.4, selo: -0.2, pergunta: 0.5 };
  T.op = [T.pergunta + fq.partes[1].ini - 0.1, T.pergunta + fq.partes[2].ini - 0.1];
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.4;
  T.revela = T.contagem + CONTc + 0.1;
  T.abre = T.revela + 0.3;
  T.resposta = T.revela + 1.0;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.3;
  const dur = T.saida + 0.75;

  const sons = [{ t: 0.02, tipo: 'pouso', ganho: 0.45 }]
    .concat(P.sonsContagem(T, CONTc))
    .concat([
      { t: T.op[0], tipo: 'pouso', ganho: 0.3 },
      { t: T.op[1], tipo: 'pouso', ganho: 0.3 },
      { t: T.abre, tipo: 'virada', ganho: 0.5, semente: 5 },
      { t: T.revela + 0.95, tipo: 'acerto', ganho: 0.6 },
      { t: T.saida, tipo: 'sopro', ganho: 0.4 },
    ]);
  const itens = [
    { t: T.pergunta, id: 'v38_p15_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v38_p15_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);
  const track = P.pensando([{ t: 0, pose: P.APONTANDO }, { t: T.fimPergunta + 0.15, pose: P.PENSANDO, dur: 0.5 }], T);
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 }, { t: T.resposta + 0.8, pose: P.APONTANDO, dur: 0.5 }, { t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: 0.02, n: 1, altura: 50, periodo: 0.42 }, { t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];

  const css = P.cssBase({ timer: { x: 1740, y: 860 } });
  const balao = (o, i) =>
    `<g id="op${i}" style="transform:scale(0)"><circle cx="${o.x}" cy="${o.y}" r="150" fill="#fff" stroke="${LINE}" stroke-width="8"/>` +
    `<circle cx="${o.x + (i ? -70 : 70)}" cy="${o.y + 190}" r="26" fill="#fff" stroke="${LINE}" stroke-width="7"/>` +
    `<g transform="translate(${o.x - 130},${o.y - 130}) scale(0.26)">${o.arte}</g></g>`;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaCesto()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    `<svg id="extra" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${OPC.map(balao).join('')}</svg>` +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = P.opsBanner(t, T);
    // a sombra atrás da cortina se mexe de um lado para o outro; na resposta a cortina sobe e a rainha aparece
    const kA = Z.prog(t, T.abre, 0.6);
    const vai = 26 * Math.sin(t * 2 * Math.PI * 0.55);
    ops.push({ id: 'rabo', style: `transform:translate(${f(vai)}px,${f(-6 * Math.abs(Math.sin(t * 2 * Math.PI * 1.1)))}px);opacity:${f(0.55 * (1 - Z.prog(t, T.abre, 0.2)))}` });
    const ondula = kA > 0 ? 0 : 3 * Math.sin(t * 2 * Math.PI * 0.9);
    ops.push({ id: 'cestoT', style: `transform-box:fill-box;transform-origin:50% 0%;transform:translate(${f(ondula)}px,0px) scaleY(${f(1 - 0.9 * Z.inOutCubic(kA))})` });
    const kB = Z.outBack(Z.prog(t, T.abre + 0.25, 0.5), 1.8);
    const pula = t > T.abre + 0.8 ? -24 * Math.abs(Math.sin((t - T.abre - 0.8) * Math.PI * 2.4)) * (1 - Z.prog(t, T.resposta + 1.5, 0.5)) : 0;
    ops.push({ id: 'cestoB', style: `transform-box:fill-box;transform-origin:50% 100%;transform:translate(0px,${f(pula)}px) scale(${f(0.9 + 0.1 * kB)});opacity:${f(Z.prog(t, T.abre + 0.05, 0.2))}` });
    OPC.forEach((o, i) => {
      const kIn = Z.outBack(Z.prog(t, T.op[i], 0.4), 2);
      const kR = Z.prog(t, T.revela + 0.3, 0.5);
      const sc = kIn * (o.certa ? 1 + 0.12 * Z.outBack(kR, 2) : 1 - 0.25 * kR) * (1 - Z.prog(t, T.saida, 0.4));
      const dy = -8 * Math.sin((tG * 2 * Math.PI) / 2.2 + i * 2);
      ops.push({ id: `op${i}`, style: `transform-origin:${o.x}px ${o.y}px;transform:translate(0px,${f(dy)}px) scale(${f(sc)});opacity:${f(o.certa ? 1 : 1 - 0.6 * kR)}` });
    });
    ops.push(...P.opsTimer(t, T, CONTc));
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, tGlobal: tG }) });
    const vida = t - (T.revela + 0.95);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}${P.brilhos(t, T.abre, noel.CESTO.x, noel.CESTO.base - 300, 280, 300)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 1, dur, html, frame, sons, falas, T };
}

// =====================================================================
// 8 · Qual cadeira é a maior? (o trono, à esquerda, e o banquinho)
// =====================================================================
function criarComparar({ tGlobal0 = 0, entrada = null, saida = null, num = null, rapido = false } = {}) {
  const d = desafio(6);
  const m = manifesto();
  const fq = m.v38_p6_pergunta;
  const fr = m.v38_p6_resposta;
  // onde fica a régua de cada um na cena (ver noel.cenaComparar)
  // `NOEL` é o meia grande, à esquerda; `DUENDE` é o pequeno, à direita
  const NOEL = { x: noel.GRANDE.x - 260, topo: noel.CHAO - 510, chao: noel.CHAO };
  const DUENDE = { x: noel.PEQUENO.x + 130, topo: noel.CHAO - 110, chao: noel.CHAO };
  const ANEL = { x: noel.GRANDE.x, y: noel.CHAO - 260 };

  const CONTc = rapido ? 5 : CONT;
  const T = { banner: 0.1, selo: 0.35, pergunta: rapido ? 0.9 : 1.2 };
  T.noel = T.pergunta + fq.partes[1].ini - 0.12; // "o da esquerda...": o cavalo se mexe um instante antes
  T.duende = T.pergunta + fq.partes[2].ini - 0.12; // "ou o da direita?": o pintinho pula
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.6;
  T.revela = T.contagem + CONTc + 0.1;
  T.resposta = T.revela + 1.7;
  T.fimResposta = T.resposta + fr.dur;
  // "Mas o duendezinho ajuda muito!": começa a segunda frase
  const fr2 = temposPorPausas(wav('v38_p6_resposta'), emFrases(fr.texto))[1];
  T.mas = T.resposta + fr2.ini;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }]
    .concat(P.sonsContagem(T, CONTc))
    .concat([
      { t: T.duende, tipo: 'pouso', ganho: 0.24 },
      { t: T.noel, tipo: 'pouso', ganho: 0.4 },
      { t: T.revela + 0.95, tipo: 'acerto', ganho: 0.6 },
      { t: T.saida, tipo: 'sopro', ganho: 0.4 },
    ]);
  const itens = [
    { t: T.pergunta, id: 'v38_p6_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v38_p6_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  const track = P.pensando(
    [
      { t: 0, pose: P.OLHANDO },
      { t: T.pergunta - 0.3, pose: 'perguntando', dur: 0.45 },
      { t: T.noel - 0.35, pose: P.APONTANDO, dur: 0.45 },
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
  const css = P.cssBase({ timer: { x: 1700, y: 420 } }) + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaComparar()}<g id="neveF"></g></svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    anelSvg(ANEL.x, ANEL.y, 270, 320) +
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
    ops.push(grupo('ov', { dy: -34 * kO }));
    const kC = Z.bump(Z.prog(t, T.noel, 0.55));
    const cresce = 0.035 * Z.outBack(Z.prog(t, T.revela + 0.8, 0.6), 2.2); // na resposta, o Papai Noel "cresce"
    ops.push(grupo('ca', { sc: 1 + 0.03 * kC + cresce, dy: -6 * kC }));
    ops.push(opsAnel(t, T.revela + 0.3, 2.4, ANEL.x, ANEL.y, 0.018));
    ops.push({ id: 'neveF', html: noel.flocos(tG) });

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

// =====================================================================
// 3 · A diferente: três taças douradas e uma vermelha
// =====================================================================
function criarDiferente({ tGlobal0 = 0, entrada = null, saida = null, num = null, contagem = roteiro.contagem } = {}) {
  const CONT = contagem; // 5 s quando é o desafio 2 do vídeo
  const d = desafio(7);
  const m = manifesto();
  const fq = m.v38_p7_pergunta;
  const fr = m.v38_p7_resposta;
  const X = [760, 1040, 1320, 1600];
  const CERTO = 2;
  const T = { banner: 0.1, selo: 0.35, pergunta: 1.2 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.6;
  T.revela = T.contagem + CONT + 0.1;
  T.resposta = T.revela + 1.7;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;
  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }].concat(P.sonsContagem(T, CONT)).concat([{ t: T.revela + 0.95, tipo: 'acerto', ganho: 0.6 }, { t: T.saida, tipo: 'sopro', ganho: 0.4 }]);
  X.forEach((_, i) => sons.push({ t: 0.5 + 0.12 * i + 0.3, tipo: 'pouso', ganho: 0.4 }));
  const itens = [
    { t: T.pergunta, id: 'v38_p7_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v38_p7_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);
  const track = P.pensando([{ t: 0, pose: P.OLHANDO }, { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 }, { t: T.fimPergunta + 0.15, pose: P.PENSANDO, dur: 0.5 }], T);
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 }, { t: T.resposta + 1.0, pose: P.APONTANDO, dur: 0.5 }, { t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];
  kit.resetIds();
  const artes = X.map((_, i) => () => (i === CERTO ? noel.tacaVermelha() : noel.tacaOuro()));
  const enfeites = artes.map((fn, i) => `<svg id="e${i}" viewBox="0 0 1000 1000" style="position:absolute;left:${X[i] - 177}px;top:380px;width:340px;height:340px;transform:scale(0)">${kit.withOutline(6.5 / 0.34, fn)}</svg>`).join('');
  const css = P.cssBase() + CSS_ANEL;
  const body = `<svg id="bg" viewBox="0 0 1920 1080">${noel.fundoNeve()}</svg>` + P.bannerHtml(num || NUM[d.n], d.texto) + enfeites + anelSvg(X[CERTO] - 7, 540, 175, 185) + `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);
  function frame(t) {
    const tG = t + tGlobal0;
    const ops = P.opsBanner(t, T);
    X.forEach((x, i) => {
      const kIn = Z.outBack(Z.prog(t, 0.5 + 0.12 * i, 0.5), 1.6);
      // as meias dão pulinhos desencontrados; na resposta, a verde pula mais alto
      const certo = i === CERTO;
      const kR = Z.prog(t, T.revela + 0.3, 0.6);
      let dy = -10 * Math.pow(Math.max(0, Math.sin((tG * 2 * Math.PI) / 1.9 + i * 1.7)), 2);
      if (certo && t > T.revela + 0.9) dy -= 30 * Math.abs(Math.sin((t - T.revela - 0.9) * Math.PI * 2.2)) * (1 - Z.prog(t, T.resposta + 3, 0.6));
      const sc = kIn * (certo ? 1 + 0.18 * Z.outBack(kR, 2) : 1 - 0.12 * kR) * (1 - Z.prog(t, T.saida, 0.4));
      ops.push({ id: `e${i}`, style: `position:absolute;left:${x - 177}px;top:380px;width:340px;height:340px;transform-origin:50% 88%;transform:translate(0px,${f(dy)}px) scale(${f(sc)});opacity:${f(certo ? 1 : 1 - 0.5 * kR)}` });
    });
    ops.push(opsAnel(t, T.revela + 0.3, 2.6, X[CERTO] - 7, 540, 0.04));
    ops.push(...P.opsTimer(t, T, CONT));
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, tGlobal: tG }) });
    const vida = t - (T.revela + 0.95);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 5, dur, html, frame, sons, falas, T };
}

// =====================================================================
// 9 · Sequência: taça, bolo, taça, bolo...
// =====================================================================
function criarSequencia(opts = {}) {
  kit.resetIds();
  const AMAR = noel.bolo; // a resposta: depois da taça vem o bolo
  const VELA = noel.tacaOuro;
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
  return criarCenaCards(comNeve(Object.assign({ num: NUM[8], q: desafio(8), narrDir: NARR, idPergunta: 'v38_p8_pergunta', idResposta: 'v38_p8_resposta', contagem: CONT, primeiraOpcao: 2, layout: { cx: [470, 920, 1370], cy: 350, escala: 0.8, timer: { x: 1160, y: 930 } }, extra }, opts)));
}

// =====================================================================
// É verdade ou é brincadeira? (tipo T18)
// =====================================================================
/**
 * A Tuti conta uma coisa que não aconteceu e ela aparece num balão de
 * pensamento (a Ester fugindo, com medo). Na resposta o balão estoura e
 * aparece a Ester corajosa, de punhos para cima.
 */
function criarVerdade({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds(); // antes de qualquer desenho, para os nomes internos não dependerem da cena anterior
  const d = desafio(16);
  const m = manifesto();
  const fq = m.v38_p16_pergunta; // partes: a frase, "é verdade?", "ou é brincadeira?"
  const fr = m.v38_p16_resposta;
  const OPC = [
    { x: 720, y: 440, arte: kit.withOutline(6.5 / 0.3, rio.verdade) },
    { x: 1540, y: 440, arte: kit.withOutline(6.5 / 0.3, rio.brincadeira), certa: true },
  ];
  const BAL = { x: 1130, y: 420 };
  const T = { banner: 0.1, selo: 0.35, pergunta: 1.2 };
  T.balao = T.pergunta + 0.3;
  T.op = [T.pergunta + fq.partes[1].ini - 0.1, T.pergunta + fq.partes[2].ini - 0.1];
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.6;
  T.revela = T.contagem + CONT + 0.1;
  T.resposta = T.revela + 1.7;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }, { t: T.balao, tipo: 'sopro', ganho: 0.35 }]
    .concat(P.sonsContagem(T, CONT))
    .concat([
      { t: T.op[0], tipo: 'pouso', ganho: 0.3 },
      { t: T.op[1], tipo: 'pouso', ganho: 0.3 },
      { t: T.revela + 0.3, tipo: 'virada', ganho: 0.5, semente: 7 },
      { t: T.revela + 0.95, tipo: 'acerto', ganho: 0.6 },
      { t: T.saida, tipo: 'sopro', ganho: 0.4 },
    ]);
  const itens = [
    { t: T.pergunta, id: 'v38_p16_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v38_p16_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);
  const track = P.pensando([{ t: 0, pose: P.OLHANDO }, { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 }, { t: T.fimPergunta + 0.15, pose: P.PENSANDO, dur: 0.5 }], T);
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 }, { t: T.resposta + 1.0, pose: P.FELIZ, dur: 0.5 }, { t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];

  const css = P.cssBase({ timer: { x: 1130, y: 880 } }) + CSS_ANEL;
  const bravo = kit.withOutline(6.5 / 0.3, noel.esterMedo);
  const feliz = kit.withOutline(6.5 / 0.36, noel.esterCoragem);
  const balao =
    `<g id="balao" style="transform:scale(0)"><ellipse cx="${BAL.x}" cy="${BAL.y}" rx="230" ry="200" fill="#fff" stroke="${LINE}" stroke-width="8"/>` +
    `<circle cx="${BAL.x - 150}" cy="${BAL.y + 210}" r="30" fill="#fff" stroke="${LINE}" stroke-width="7"/><circle cx="${BAL.x - 210}" cy="${BAL.y + 270}" r="17" fill="#fff" stroke="${LINE}" stroke-width="6"/>` +
    `<g id="voa"><g transform="translate(${BAL.x - 150},${BAL.y - 172}) scale(0.3)">${bravo}</g></g></g>`;
  const felizG = `<g id="felizG" style="transform:scale(0)"><g transform="translate(${BAL.x - 180},${BAL.y - 190}) scale(0.36)">${feliz}</g></g>`;
  const botao = (o, i) => `<g id="op${i}" style="transform:scale(0)"><g transform="translate(${o.x - 150},${o.y - 150}) scale(0.3)">${o.arte}</g></g>`;
  const certa = OPC[1];
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaCasa()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    `<svg id="extra" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${balao}${felizG}${OPC.map(botao).join('')}</svg>` +
    anelSvg(certa.x, certa.y, 150, 150) +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));
    // o balão de pensamento: aparece na frase e estoura na resposta
    const kIn = Z.outBack(Z.prog(t, T.balao, 0.45), 1.6);
    const kOut = Z.prog(t, T.revela + 0.3, 0.25);
    ops.push({ id: 'balao', style: `transform-origin:${BAL.x}px ${BAL.y}px;transform:scale(${f(kIn * (1 + 0.25 * kOut))});opacity:${f(1 - kOut)}` });
    ops.push({ id: 'voa', style: `transform:translate(${f(10 * Math.sin((t * 2 * Math.PI) / 0.5))}px,${f(-8 * Math.abs(Math.sin((t * 2 * Math.PI) / 0.5)))}px)` }); // ela "corre" dentro do balão
    // no lugar do balão, o Zaqueu feliz, pulando
    const kF = Z.outBack(Z.prog(t, T.revela + 0.6, 0.5), 2) * (1 - Z.prog(t, T.saida, 0.4));
    const pula = t > T.revela + 1.1 ? -26 * Math.abs(Math.sin((t - T.revela - 1.1) * Math.PI * 2.2)) : 0; // a Ester corajosa pula de alegria
    ops.push({ id: 'felizG', style: `transform-origin:${BAL.x}px ${BAL.y + 140}px;transform:translate(0px,${f(pula)}px) scale(${f(kF)})` });
    OPC.forEach((o, i) => {
      const kI = Z.outBack(Z.prog(t, T.op[i], 0.4), 2);
      const kR = Z.prog(t, T.revela + 0.3, 0.5);
      const sc = kI * (o.certa ? 1 + 0.15 * Z.outBack(kR, 2) : 1 - 0.25 * kR) * (1 - Z.prog(t, T.saida, 0.4));
      const dy = -8 * Math.sin((tG * 2 * Math.PI) / 2.2 + i * 2);
      ops.push({ id: `op${i}`, style: `transform-origin:${o.x}px ${o.y}px;transform:translate(0px,${f(dy)}px) scale(${f(sc)});opacity:${f(o.certa ? 1 : 1 - 0.6 * kR)}` });
    });
    ops.push(opsAnel(t, T.revela + 0.3, 2.6, certa.x, certa.y, 0.03));
    ops.push(...P.opsTimer(t, T, CONT));
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, tGlobal: tG }) });
    const vida = t - (T.revela + 0.95);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 12, dur, html, frame, sons, falas, T };
}

// =====================================================================
// Com o corpo: "cumprimente a rainha!" (tipo T19)
// =====================================================================
/**
 * Não tem certo nem errado: a Tuti chama e fala "abaixa... e levanta!" duas
 * vezes. A cada "abaixa" a rainha e a Tuti se abaixam, com uma seta para
 * baixo; a cada "levanta", sobem, com uma seta para cima. Sem cronômetro.
 */
function criarCorpo({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds();
  const d = desafio(13);
  const m = manifesto();
  const fq = m.v38_p13_pergunta;
  const fc = m.v38_p13_contagem; // partes: abaixa, e levanta, abaixa, e levanta
  const fr = m.v38_p13_resposta;
  const RV = noel.REVERENCIA;
  const T = { banner: 0.1, selo: 0.35, pergunta: 1.0 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.conta = T.fimPergunta + 0.6;
  T.numeros = fc.partes.map((p) => T.conta + p.ini); // abaixa, levanta, abaixa, levanta
  T.fimConta = T.conta + fc.dur;
  T.festa = T.fimConta + 0.4;
  T.resposta = T.festa + 1.0;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }];
  T.numeros.forEach((t, i) => sons.push({ t, tipo: i % 2 ? 'pouso' : 'sopro', ganho: 0.4 }));
  sons.push({ t: T.festa, tipo: 'acerto', ganho: 0.55 }, { t: T.saida, tipo: 'sopro', ganho: 0.4 });
  const itens = [
    { t: T.pergunta, id: 'v38_p13_pergunta', dur: fq.dur },
    { t: T.conta, id: 'v38_p13_contagem', dur: fc.dur },
    { t: T.resposta, id: 'v38_p13_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  // quanto ela está abaixada no instante t: 0 (de pé) a 1 (bem abaixada)
  const baixa = (t) => {
    let v = 0;
    T.numeros.forEach((tn, i) => (v += (i % 2 ? -1 : 1) * Z.inOutCubic(Z.prog(t, tn - 0.05, 0.5))));
    return Math.max(0, Math.min(1, v));
  };
  const track = [
    { t: 0, pose: P.OLHANDO },
    { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 },
    { t: T.conta - 0.2, pose: P.FELIZ, dur: 0.4 },
    { t: T.festa - 0.1, pose: P.COMEMORA, dur: 0.28 },
    { t: T.resposta + 1.4, pose: P.FELIZ, dur: 0.5 },
    { t: T.saida, pose: P.OLHANDO, dur: 0.5 },
  ];
  const pulos = [{ t: T.festa, n: 2, altura: 74, periodo: 0.44 }];
  // a Tuti se curva junto: inclina o corpo e a cabeça para a frente
  const ajuste = (p, t) => {
    const v = baixa(t);
    if (v <= 0) return;
    p.lean = (p.lean || 0) + 4 * v;
    p.headTilt = (p.headTilt || 0) + 9 * v;
    p.squash = 1 - 0.07 * v;
  };

  const css = P.cssBase() + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaReverencia()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    `<svg id="extra" viewBox="0 0 1920 1080"></svg>` +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  /** Seta grande para cima (1) ou para baixo (-1). */
  const seta = (x, y, lado, k) =>
    `<g transform="translate(${x},${f(y)}) scale(${f(k)},${f(lado * k)})"><path d="M0 -110 L96 10 L40 10 L40 110 L-40 110 L-40 10 L-96 10Z" fill="${lado > 0 ? '#FFD23F' : '#4DA3FF'}" stroke="${LINE}" stroke-width="14" stroke-linejoin="round"/></g>`;

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = P.opsBanner(t, T);
    const v = baixa(t);
    // a rainha se abaixa: desce e achata um pouquinho, com o pé no chão
    ops.push({ id: 'sobe', style: `transform-origin:${RV.x}px ${RV.base}px;transform:translate(0px,${f(8 * v)}px) scale(${f(1 + 0.05 * v)},${f(1 - 0.2 * v)})` });
    let marcas = '';
    const some = 1 - Z.prog(t, T.saida, 0.4);
    T.numeros.forEach((tn, i) => {
      const fim = i < T.numeros.length - 1 ? T.numeros[i + 1] - 0.2 : T.festa;
      const k = Z.outBack(Z.prog(t, tn - 0.05, 0.35), 2) * (1 - Z.prog(t, fim, 0.2));
      if (k <= 0) return;
      const lado = i % 2 ? 1 : -1; // "abaixa" é para baixo; "levanta", para cima
      marcas += `<g opacity="${f(some)}">${seta(820, 520 - lado * 40 * Z.prog(t, tn, 0.6), lado, k)}</g>`;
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

module.exports = { criarQuem, criarContar, criarCorpo, criarDiferente, criarSequencia, criarVerdade, criarAchar, criarEscolher, criarComparar, criarMostrar, criarLembrete };
