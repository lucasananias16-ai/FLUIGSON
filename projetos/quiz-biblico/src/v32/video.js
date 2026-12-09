'use strict';
/**
 * Vídeo 32 — Zaqueu na Árvore (regra de variação de 30/11 e estratégia de
 * 09/12/2026): abre no "cadê o Zaqueu?" (cronômetro de 5 s), gancho de uma
 * frase, o "quem é o baixinho?" (5 s) começa antes de 0:20, os desafios 3 a 6
 * têm cronômetro de 7 s (é o vídeo de teste dos 7 s), o 7 é o de participação
 * com o corpo e o último é o "verdade ou brincadeira". Nos reganchos a
 * história anda: a multidão, Jesus embaixo da árvore, os dois indo para casa.
 *
 * Uso: node src/v32/video.js [--refazer]
 *
 * O nome de cada cena é o número mostrado na tela (d1 a d12); o número de
 * dentro de cada desafio está em `roteiro.ordem`.
 */
const path = require('path');
const cenas = require('./cenas');
const { criarEncerramento } = require('./cenasPontas');
const { montar } = require('../anim/montar');
const { temposPorPausas } = require('../anim/fala');
const { comProgresso, criarRegancho } = require('../anim/padraoNovo');
const noel = require('../art/zaqueu');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v32-biblico-zaqueu', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  const R7 = roteiroTexto.contagemRapida; // cronômetro de 7 s nos desafios 3 a 6
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarAchar({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'gancho', criar: regancho('gancho', 'v32_v2_gancho', 'VEM VER!', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, rapido: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO, contagem: R7 })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'agora', criar: regancho('agora', 'v32_v2_agora', 'E AGORA?', 5, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarSombra({ tGlobal0: t0, entrada: BRANCO, contagem: R7 })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, saida: BRANCO, contagem: R7 })) },
    { nome: 'metade', criar: regancho('metade', 'v32_v2_metade', 'OLHA LÁ!', 7, 2, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarCorpo({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd8a', criar: comBarra(8, (t0) => cenas.criarMostrar(14, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarLembrete(14, { tGlobal0: t0 })) },
    { nome: 'd9a', criar: comBarra(9, (t0) => cenas.criarMostrar(12, { tGlobal0: t0 })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarLembrete(12, { tGlobal0: t0 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarSequencia({ tGlobal0: t0 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v32_v2_ultimo', 'PRA RIR!', 12, 3, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarVerdade({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v32_zaqueu_na_arvore',
    pasta: 'v32-biblico-zaqueu',
    roteiro: roteiro(),
    trechos: 'trechos-v32',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
