'use strict';
/**
 * Vídeo 39 — os Meios de Transporte (educativo; regra de variação de 30/11 e
 * estratégia de 09/12/2026): abre em "qual não tem roda?" (5 s), gancho de
 * uma frase, o "qual é o maior?" (5 s) começa antes de 0:20. Três lugares: a
 * rua (desafios 1 a 4 e a corrida do fim), o céu (5 a 8) e o mar com o trilho
 * (9 a 11). O 6 é o de voar como o avião. Formato de base: 12 desafios,
 * cronômetro de 10 s do desafio 3 em diante.
 *
 * Uso: node src/v39/video.js [--refazer]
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
const noel = require('../art/transportes');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v39-transportes', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarDiferente({ tGlobal0: t0, saida: BRANCO, contagem: 5 })) },
    { nome: 'gancho', criar: regancho('gancho', 'v39_v2_gancho', 'BI-BI!', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, rapido: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO, primeiraOpcao: 2 })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'ceu', criar: regancho('ceu', 'v39_v2_ceu', 'LÁ NO CÉU!', 5, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarSombra({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarCorpo({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'metade', criar: regancho('metade', 'v39_v2_metade', 'APERTA O CINTO!', 7, 2, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'mar', criar: regancho('mar', 'v39_v2_mar', 'PIUÍ!', 9, 3, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarSequencia({ tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd10a', criar: comBarra(10, (t0) => cenas.criarMostrar(12, { tGlobal0: t0 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarLembrete(12, { tGlobal0: t0 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v39_v2_ultimo', 'VALENDO!', 12, 4, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd12a', criar: comBarra(12, (t0) => cenas.criarMostrar(14, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarLembrete(14, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v39_os_meios_de_transporte',
    pasta: 'v39-transportes',
    roteiro: roteiro(),
    trechos: 'trechos-v39',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
