'use strict';
/**
 * Vídeo 35 — os Bichos da Fazenda (educativo; regra de variação de 30/11 e
 * estratégia de 09/12/2026). Segundo vídeo de teste dos 8 desafios: abre em
 * "de quem é o rabinho?" (duas opções, 5 s), gancho de uma frase, o "quem é o
 * maior?" (5 s) começa antes de 0:20, o 5 é o de bater as asas e o último é o
 * "verdade ou brincadeira". A barra conta de 1 a 8.
 *
 * Uso: node src/v35/video.js [--refazer]
 *
 * O nome de cada cena é o número mostrado na tela (d1 a d8); o número de
 * dentro de cada desafio está em `roteiro.ordem`.
 */
const path = require('path');
const cenas = require('./cenas');
const { criarEncerramento } = require('./cenasPontas');
const { montar } = require('../anim/montar');
const { temposPorPausas } = require('../anim/fala');
const { comProgresso, criarRegancho } = require('../anim/padraoNovo');
const noel = require('../art/fazenda');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v35-fazenda', 'narracao');
const BRANCO = '#fff';
const TOTAL = roteiroTexto.total; // 8 desafios
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, total: TOTAL, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n, TOTAL);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarQuem({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'gancho', criar: regancho('gancho', 'v35_v2_gancho', 'BOM DIA!', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, rapido: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarCorpo({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarSequencia({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v35_v2_ultimo', 'RISADA!', 8, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarVerdade({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v35_os_bichos_da_fazenda',
    pasta: 'v35-fazenda',
    roteiro: roteiro(),
    trechos: 'trechos-v35',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
