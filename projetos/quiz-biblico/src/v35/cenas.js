'use strict';
/**
 * Vídeo 35 — as cenas dos oito desafios dos Bichos da Fazenda. Vêm dos Vídeos
 * 33, 32 e 26: a abertura "de quem é o rabinho?" (a porta do celeiro no lugar
 * da cestinha), a comparação, o contar, o desafio com o corpo (bater as asas),
 * a sequência, o achar e o "verdade ou brincadeira". O número mostrado na
 * tela vem de `roteiro.ordem`.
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
const noel = require('../art/fazenda'); // mesmos nomes de cena do Vídeo 4, outro cenário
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

const NARR = path.resolve(__dirname, '..', '..', 'v35-fazenda', 'narracao');
const CONT = roteiro.contagem;
const NUM = roteiro.ordem; // número de dentro → número mostrado na tela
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
  const { extra = {}, ...resto } = opts;
  const tG0 = opts.tGlobal0 || 0;
  const opsExtra = extra.ops;
  return Object.assign({}, resto, {
    fundo: noel.fundoNeve,
    tutiOpts: {},
    extra: Object.assign({}, extra, {
      ops: (t, T) => [{ id: 'neveF', html: noel.flocos(t + tG0) }].concat(opsExtra ? opsExtra(t, T) : []),
    }),
  });
};

// =====================================================================
// 1 · Achar o Papai Noel
// =====================================================================
/**
 * `v2`: padrão novo (19/11/2026). O vídeo já começa aqui: no quadro 0 o
 * pinguim passa correndo e se esconde, a Tuti pula e pede ajuda; a contagem
 * é de 5 s e, depois da resposta, vem o gancho dos 12 desafios.
 */
function criarAchar({ tGlobal0 = 0, entrada = null, saida = null, v2 = false, num = null, idPergunta = null, idGancho = 'v35_v2_gancho', idResposta = 'v35_p1_resposta' } = {}) {
  const d = desafio(1);
  const m = manifesto();
  // `idPergunta` e `idGancho`: outras falas (versão 2 de 30/11/2026)
  const idQ = idPergunta || (v2 ? 'v35_v2_p1_pergunta' : 'v35_p1_pergunta');
  const fq = m[idQ];
  const fg = m[idGancho];
  const CONT1 = v2 ? 5 : CONT;
  const fr = m[idResposta];
  const T = v2 ? { banner: -0.4, selo: -0.2, pergunta: 0.35, voo: 1.3 } : { banner: 0.1, selo: 0.35, pergunta: 1.2 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.contagem = T.fimPergunta + 0.6;
  T.dica = T.contagem + CONT1 / 2; // na metade da contagem o pinheiro balança
  T.revela = T.contagem + CONT1 + 0.1;
  T.pulo = T.revela + 0.25; // o Papai Noel sai de trás do pinheiro
  T.resposta = T.revela + 1.7;
  T.fimResposta = T.resposta + fr.dur;
  if (v2) T.gancho = T.fimResposta + 0.4;
  T.saida = (v2 ? T.gancho + fg.dur : T.fimResposta) + 0.9;
  const dur = T.saida + 0.75;

  const E = noel.ESCONDERIJO;
  const arvore = E.arvore;
  const pouso = { x: 1000, chao: 1000 }; // onde o pintinho fica, no gramado, longe do feno

  const sons = (v2 ? [{ t: 0.02, tipo: 'sopro', ganho: 0.5 }, { t: T.voo - 0.05, tipo: 'pouso', ganho: 0.4 }] : [{ t: T.selo, tipo: 'plim', ganho: 0.5 }])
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
  if (v2) itens.push({ t: T.gancho, id: idGancho, dur: fg.dur });
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  const track = [
    { t: 0, pose: v2 ? 'perguntando' : P.OLHANDO },
    { t: v2 ? T.voo : T.pergunta - 0.3, pose: P.PROCURANDO, dur: 0.45 },
  ];
  for (let k = 1; T.contagem + k * 3 < T.revela - 0.6; k++) {
    track.push({ t: T.contagem + k * 3, pose: k % 2 ? P.PENSANDO : P.PROCURANDO, dur: 0.6 });
  }
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 });
  track.push({ t: T.resposta + 1.0, pose: P.APONTANDO, dur: 0.5 });
  track.push({ t: T.resposta + 3.6, pose: P.FELIZ, dur: 0.6 });
  if (v2) {
    track.push({ t: T.gancho - 0.2, pose: P.COMEMORA, dur: 0.3 });
    track.push({ t: T.gancho + 1.6, pose: P.APONTANDO, dur: 0.45 });
    track.push({ t: T.gancho + fg.dur - 1.1, pose: P.COMEMORA, dur: 0.3 });
  }
  track.push({ t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];
  if (v2) {
    pulos.unshift({ t: 0.02, n: 1, altura: 64, periodo: 0.42 }); // a Tuti leva um susto quando o bichinho passa
    pulos.push({ t: T.gancho, n: 2, altura: 60, periodo: 0.44 }, { t: T.gancho + fg.dur - 1.0, n: 2, altura: 70, periodo: 0.44 });
  }
  // enquanto procura, o olhar da Tuti passeia pela neve
  const ajuste = (p, t) => {
    if (p.armRFront && t < T.revela && t > (v2 ? T.voo : 0)) p.gaze = [0.25 + 0.65 * Math.sin(((t - T.pergunta) * 2 * Math.PI) / 3.4), -0.1];
  };

  kit.resetIds();
  const css = P.cssBase() + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaAchar()}<g id="neveF"></g></svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    anelSvg(arvore.x + 60, arvore.y - 130, 330, 210) +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  const treme = (t, t0, dura = 0.9, graus = 1.5) => {
    const k = Z.prog(t, t0, dura);
    return k > 0 && k < 1 ? graus * Math.sin((t - t0) * 2 * Math.PI * 5) * (1 - k) : 0;
  };

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));

    // o Papai Noel: espia na dica e, na resposta, sai de trás do pinheiro, cresce e acena no campo aberto
    let dx = 0;
    let dy = -26 * Z.bump(Z.prog(t, T.dica + 0.1, 1.5));
    let sc = 1;
    if (v2 && t < T.voo) {
      // o biscoito entra grande, correndo aos pulinhos pela esquerda, e se esconde
      const k = Z.prog(t, -0.25, T.voo + 0.25);
      const e = Z.inOutCubic(k);
      dx = -760 * (1 - e);
      dy = -110 * Math.abs(Math.sin(Math.PI * k * 3)) * (1 - e);
      sc = 1 + 0.7 * (1 - e);
    }
    const kP = Z.prog(t, T.pulo, 1.1);
    if (kP > 0) {
      const e = Z.inOutCubic(kP);
      dx = (pouso.x - E.x) * e;
      dy = (pouso.chao - E.chao) * e - 120 * Math.sin(Math.PI * kP);
      sc = 1 + 0.5 * Z.outBack(kP, 1.4);
      const kF = t - (T.pulo + 1.1); // depois de pousar, dá dois pulinhos de alegria
      if (kF > 0 && kF < 0.9) dy -= 26 * Math.abs(Math.sin((Math.PI * kF) / 0.45));
    }
    ops.push(grupo('oculta', { dx, dy, sc, origem: '50% 100%' }));
    ops.push(grupo('arvoreEsc', { rot: treme(t, T.dica) + treme(t, T.revela + 0.1), origem: '50% 100%' }));
    ops.push(opsAnel(t, T.revela, 1.9, arvore.x + 60, arvore.y - 130));
    ops.push({ id: 'neveF', html: noel.flocos(tG) });

    ops.push(...P.opsTimer(t, T, CONT1));
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, ajuste, tGlobal: tG }) });
    const vida = t - (T.revela + 0.95);
    const festa = vida >= 0 && t < T.saida + 0.7;
    ops.push({
      id: 'fx',
      html: festa ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}${v2 ? confete(t - T.gancho) : ''}${P.brilhos(t, T.revela, pouso.x, pouso.chao - 120, 200, 160)}</g>` : '',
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
  const ID = r2 ? { q: 'v35_r2_p2_pergunta', c: 'v35_r2_contagem', r: 'v35_r2_p2_resposta' } : { q: 'v35_p2_pergunta', c: 'v35_p2_contagem', r: 'v35_p2_resposta' };
  const fq = m[ID.q];
  const fc = m[ID.c];
  const fr = m[ID.r];
  const PX = r2 ? noel.RENAS_X.slice(0, 4) : noel.RENAS_X; // centro de cada rena (ver noel.cenaRenas)
  const LY = PX.map(() => noel.OVO_Y - 280); // o número fica em cima do ovo, acima da cerca
  const GRANDE = { x: 1640, y: 560 }; // o 4 grandão do final, ao lado dos números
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
      ops.push(grupo(`p${i + 1}`, { dy: -14 * Z.bump(k) - 20 * festa, sc: 1 + 0.08 * Z.bump(k), origem: '50% 100%' }));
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
// 3, 9, 11 e 12 · Três cards que viram
// =====================================================================
function criarEscolher(n, opts = {}) {
  return criarCenaCards(
    comNeve(Object.assign({ num: NUM[n], q: desafio(n), narrDir: NARR, idPergunta: `v35_p${n}_pergunta`, idResposta: `v35_p${n}_resposta`, contagem: CONT }, opts))
  );
}

// =====================================================================
// 3 · De quem é a sombra?
// =====================================================================
// =====================================================================
// 5 · O que está faltando? (a lareira sem o fogo)
// =====================================================================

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

// =====================================================================
// 7 · O diferente: três meias vermelhas e uma verde
// =====================================================================

// =====================================================================
// 10 · Memória: onde está o presente?
// =====================================================================

const NOTAS3 = [523.25, 659.25, 783.99]; // dó, mi, sol: um sininho para cada um que aparece
const ids = (n) => ({ mostrar: `v35_p${n}_mostrar`, pergunta: `v35_p${n}_pergunta`, resposta: `v35_p${n}_resposta` });

// =====================================================================
// Mostrar: os desenhos aparecem e somem numa nuvem
// =====================================================================

// =====================================================================
// Pergunta com lembrete: três cards e a faixa de cima
// =====================================================================

// =====================================================================
// Abertura · Quem está no cestinho? (duas opções)
// =====================================================================
/**
 * No quadro 0 o cestinho já balança na água e a tampa mexe sozinha. As duas
 * opções aparecem em balões quando são faladas; cronômetro de 5 s. Na
 * resposta a tampa salta e o bebê aparece.
 */
function criarQuem({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds(); // antes de qualquer desenho, para os nomes internos não dependerem da cena anterior
  const d = desafio(15);
  const m = manifesto();
  const fq = m.v35_p15_pergunta; // partes: a pergunta, "o bebê", "ou o patinho"
  const fr = m.v35_p15_resposta;
  const CONTc = 5;
  const OPC = [
    { x: 700, y: 400, arte: kit.withOutline(6.5 / 0.26, noel.porco), certa: true },
    { x: 1740, y: 520, arte: kit.withOutline(6.5 / 0.26, noel.cavalo) },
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
    { t: T.pergunta, id: 'v35_p15_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v35_p15_resposta', dur: fr.dur },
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
    // o rabinho balança para fora da porta; na resposta a porta sobe e o porquinho aparece
    const kA = Z.prog(t, T.abre, 0.6);
    const abana = 16 * Math.sin(t * 2 * Math.PI * 1.6) + 8 * Math.sin(t * 2 * Math.PI * 3.1);
    ops.push({ id: 'rabo', style: `transform-box:fill-box;transform-origin:0% 85%;transform:rotate(${f(abana * 0.6)}deg) scale(${f(1 + 0.08 * Math.sin(t * 2 * Math.PI * 0.8))});opacity:${f(1 - Z.prog(t, T.abre, 0.2))}` });
    const treme = kA > 0 ? 0 : 3 * Math.sin(t * 2 * Math.PI * 2.2) * Math.abs(Math.sin(t * 1.3));
    ops.push({ id: 'cestoT', style: `transform:translate(${f(treme)}px,${f(-(noel.PORTA.h + 40) * Z.inOutCubic(kA))}px);opacity:${f(1 - Z.prog(t, T.abre + 0.45, 0.2))}` });
    const kB = Z.outBack(Z.prog(t, T.abre + 0.25, 0.5), 1.8);
    const pula = t > T.abre + 0.8 ? -24 * Math.abs(Math.sin((t - T.abre - 0.8) * Math.PI * 2.4)) * (1 - Z.prog(t, T.resposta + 1.5, 0.5)) : 0;
    ops.push({ id: 'cestoB', style: `transform-box:fill-box;transform-origin:50% 100%;transform:translate(0px,${f(pula)}px) scale(${f(0.7 + 0.3 * kB)});opacity:${kB > 0 ? 1 : 0}` });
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
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}${P.brilhos(t, T.abre, noel.CESTO.x, noel.CESTO.base - 230, 260, 230)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 1, dur, html, frame, sons, falas, T };
}

// =====================================================================
// É verdade ou é brincadeira? (tipo T18)
// =====================================================================
/**
 * A Tuti conta uma coisa maluca e ela aparece num balão de pensamento (o
 * cestinho de asinhas). Depois vêm os dois botões: o joinha ("verdade") e a
 * carinha rindo ("brincadeira"). Na resposta o balão estoura.
 */

// =====================================================================
// Com o corpo: "bata palmas!" (tipo T19)
// =====================================================================
/**
 * Não tem certo nem errado: a Tuti chama, conta "um, dois, três" e a criança
 * bate palmas. A cada número as duas mãos grandes se encontram no meio da
 * tela, sai um brilho, e o menino e a Tuti pulam. Sem cronômetro.
 */

// =====================================================================
// 2 · Quem é o maior? (o cavalo, à esquerda, e o pintinho)
// =====================================================================
function criarComparar({ tGlobal0 = 0, entrada = null, saida = null, num = null, rapido = false } = {}) {
  const d = desafio(6);
  const m = manifesto();
  const fq = m.v35_p6_pergunta;
  const fr = m.v35_p6_resposta;
  // onde fica a régua de cada um na cena (ver noel.cenaComparar)
  // `NOEL` é o meia grande, à esquerda; `DUENDE` é o pequeno, à direita
  const NOEL = { x: noel.GRANDE.x - 310, topo: noel.CHAO - 520, chao: noel.CHAO };
  const DUENDE = { x: noel.PEQUENO.x + 130, topo: noel.CHAO - 165, chao: noel.CHAO };
  const ANEL = { x: noel.GRANDE.x + 10, y: noel.CHAO - 270 };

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
  const fr2 = temposPorPausas(wav('v35_p6_resposta'), emFrases(fr.texto))[1];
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
    { t: T.pergunta, id: 'v35_p6_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v35_p6_resposta', dur: fr.dur },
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
    anelSvg(ANEL.x, ANEL.y, 330, 310) +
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
// 6 · Sequência: ovo, pintinho, ovo, pintinho...
// =====================================================================
function criarSequencia(opts = {}) {
  kit.resetIds();
  const AMAR = noel.pintinho; // a resposta: depois do ovo vem o pintinho
  const VELA = noel.ovo;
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
  return criarCenaCards(comNeve(Object.assign({ num: NUM[8], q: desafio(8), narrDir: NARR, idPergunta: 'v35_p8_pergunta', idResposta: 'v35_p8_resposta', contagem: CONT, primeiraOpcao: 2, layout: { cx: [470, 920, 1370], cy: 350, escala: 0.8, timer: { x: 1160, y: 930 } }, extra }, opts)));
}

// =====================================================================
// Com o corpo: "bata as asas!" (tipo T19)
// =====================================================================
/**
 * Não tem certo nem errado: a Tuti chama e fala "có, có, có". A cada "có" a
 * galinha grande bate as duas asas e dá um pulinho, e a Tuti abre os braços.
 * A criança imita. Sem cronômetro.
 */
function criarCorpo({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds();
  const d = desafio(13);
  const m = manifesto();
  const fq = m.v35_p13_pergunta;
  const fc = m.v35_p13_contagem; // partes: có, có, có
  const fr = m.v35_p13_resposta;
  const G_ = noel.GALINHA;
  const T = { banner: 0.1, selo: 0.35, pergunta: 1.0 };
  T.fimPergunta = T.pergunta + fq.dur;
  T.conta = T.fimPergunta + 0.6;
  T.numeros = fc.partes.map((p) => T.conta + p.ini);
  T.fimConta = T.conta + fc.dur;
  T.festa = T.fimConta + 0.5;
  T.resposta = T.festa + 1.0;
  T.fimResposta = T.resposta + fr.dur;
  T.saida = T.fimResposta + 0.9;
  const dur = T.saida + 0.75;

  const sons = [{ t: T.selo, tipo: 'plim', ganho: 0.5 }];
  T.numeros.forEach((t) => sons.push({ t: t + 0.02, tipo: 'sopro', ganho: 0.4 }));
  sons.push({ t: T.festa, tipo: 'acerto', ganho: 0.55 }, { t: T.saida, tipo: 'sopro', ganho: 0.4 });
  const itens = [
    { t: T.pergunta, id: 'v35_p13_pergunta', dur: fq.dur },
    { t: T.conta, id: 'v35_p13_contagem', dur: fc.dur },
    { t: T.resposta, id: 'v35_p13_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);

  // quanto a asa está levantada no instante t: 0 (caída) a 1 (bem aberta para cima)
  const bate = (t) => {
    let v = 0;
    T.numeros.forEach((tn) => (v += Z.bump(Z.prog(t, tn - 0.08, 0.6))));
    if (t > T.festa && t < T.resposta) v += 0.5 + 0.5 * Math.sin((t - T.festa) * Math.PI * 6); // na comemoração, bate rapidinho
    return Math.min(1, v);
  };
  const track = [
    { t: 0, pose: P.OLHANDO },
    { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 },
    { t: T.conta - 0.2, pose: P.FELIZ, dur: 0.4 },
    { t: T.festa - 0.1, pose: P.COMEMORA, dur: 0.28 },
    { t: T.resposta + 1.4, pose: P.FELIZ, dur: 0.5 },
    { t: T.saida, pose: P.OLHANDO, dur: 0.5 },
  ];
  const pulos = T.numeros.map((t) => ({ t: t + 0.05, n: 1, altura: 40, periodo: 0.46 })).concat([{ t: T.festa, n: 2, altura: 74, periodo: 0.44 }]);
  // a Tuti abre e fecha os braços junto com as asas
  const ajuste = (p, t) => {
    if (t < T.conta - 0.2 || t > T.festa) return;
    const v = bate(t);
    p.armL = [300 - 70 * v, 650 - 190 * v];
    p.armR = [700 + 70 * v, 650 - 190 * v];
  };

  const css = P.cssBase() + CSS_ANEL;
  const body =
    `<svg id="bg" viewBox="0 0 1920 1080">${noel.cenaAsas()}</svg>` +
    P.bannerHtml(num || NUM[d.n], d.texto) +
    `<svg id="extra" viewBox="0 0 1920 1080"></svg>` +
    `<div id="timer"></div><div id="tuti"></div><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="fade"></div>`;
  const html = stageHtml(css, body);

  /** Risquinhos de vento ao lado das asas, a cada batida. */
  const vento = (k) => {
    if (k <= 0 || k >= 1) return '';
    let s = '';
    for (const lado of [-1, 1]) for (let i = 0; i < 3; i++) s += `<path d="M${G_.x + lado * (330 + 60 * k)} ${f(560 + i * 70)} q${lado * 50} -20 ${lado * 100} 0" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>`;
    return `<g opacity="${f(1 - k)}">${s}</g>`;
  };

  function frame(t) {
    const tG = t + tGlobal0;
    const ops = ceuVivo(tG).concat(P.opsBanner(t, T));
    const v = bate(t);
    ops.push({ id: 'asaE', style: `transform-box:fill-box;transform-origin:100% 30%;transform:rotate(${f(-24 + 62 * v)}deg)` });
    ops.push({ id: 'asaD', style: `transform-box:fill-box;transform-origin:0% 30%;transform:rotate(${f(24 - 62 * v)}deg)` });
    // a galinha sobe um pouquinho a cada batida e mais na comemoração
    ops.push(grupo('sobe', { dy: -46 * v - 6 * Math.sin((tG * 2 * Math.PI) / 2.2), origem: '50% 100%' }));
    let marcas = '';
    T.numeros.forEach((tn) => (marcas += vento(Z.prog(t, tn, 0.5))));
    ops.push({ id: 'extra', html: marcas });
    ops.push({ id: 'timer', style: 'transform:scale(0)' });
    ops.push({ id: 'tuti', html: tutiFrame(t, { track, fala, pulos, ajuste, tGlobal: tG }) });
    const vida = t - (T.festa + 0.15);
    ops.push({ id: 'fx', html: vida >= 0 && t < T.saida + 0.7 ? `<g opacity="${f(1 - Z.prog(t, T.saida, 0.5))}">${confete(vida)}</g>` : '' });
    ops.push({ id: 'fade', style: veu(t, dur, { entrada, saida }) });
    return ops;
  }
  return { num: 5, dur, html, frame, sons, falas, T };
}

// =====================================================================
// É verdade ou é brincadeira? (tipo T18)
// =====================================================================
/**
 * A Tuti conta uma coisa maluca e ela aparece num balão de pensamento (a vaca
 * de asinhas, voando). Na resposta o balão estoura e aparece a vaca de
 * verdade, no chão.
 */
function criarVerdade({ tGlobal0 = 0, entrada = null, saida = null, num = null } = {}) {
  kit.resetIds(); // antes de qualquer desenho, para os nomes internos não dependerem da cena anterior
  const d = desafio(16);
  const m = manifesto();
  const fq = m.v35_p16_pergunta; // partes: a frase, "é verdade?", "ou é brincadeira?"
  const fr = m.v35_p16_resposta;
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
    { t: T.pergunta, id: 'v35_p16_pergunta', dur: fq.dur },
    { t: T.resposta, id: 'v35_p16_resposta', dur: fr.dur },
  ];
  const falas = itens.map(({ t, id }) => ({ t, id }));
  const fala = vozes(itens);
  const track = P.pensando([{ t: 0, pose: P.OLHANDO }, { t: T.pergunta - 0.3, pose: P.APONTANDO, dur: 0.45 }, { t: T.fimPergunta + 0.15, pose: P.PENSANDO, dur: 0.5 }], T);
  track.push({ t: T.revela + 0.85, pose: P.COMEMORA, dur: 0.28 }, { t: T.resposta + 1.0, pose: P.FELIZ, dur: 0.5 }, { t: T.saida, pose: P.OLHANDO, dur: 0.5 });
  const pulos = [{ t: T.revela + 0.95, n: 2, altura: 74, periodo: 0.44 }];

  const css = P.cssBase({ timer: { x: 1130, y: 880 } }) + CSS_ANEL;
  const bravo = kit.withOutline(6.5 / 0.3, noel.vacaVoando);
  const feliz = kit.withOutline(6.5 / 0.36, noel.vaca);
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
    ops.push({ id: 'voa', style: `transform:translate(${f(16 * Math.sin((t * 2 * Math.PI) / 1.9))}px,${f(-14 * Math.sin((t * 2 * Math.PI) / 1.2))}px)` }); // a vaca "voa" dentro do balão
    // no lugar do balão, o Zaqueu feliz, pulando
    const kF = Z.outBack(Z.prog(t, T.revela + 0.6, 0.5), 2) * (1 - Z.prog(t, T.saida, 0.4));
    const pula = 0; // a vaca de verdade fica no chão, pastando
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


module.exports = { criarQuem, criarCorpo, criarVerdade, criarAchar, criarContar, criarEscolher, criarComparar, criarSequencia };
