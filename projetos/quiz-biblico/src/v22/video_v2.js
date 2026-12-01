'use strict';
/**
 * Vídeo 22, versão 2 — A Véspera de Natal pela regra de variação de 30/11/2026
 * (`regras/refazer-v21-v22-roteiro-v2.md`): abre contando as meias (sem
 * cronômetro), gancho de uma frase, a meia maior (5 s) começa antes de 0:20, a
 * ordem é outra (`roteiro.ordemV2`), a meia diferente é a de bolinhas, o intruso
 * é o guarda-sol e o final-surpresa é acender a lareira.
 *
 * Uso: node src/v22/video_v2.js [--refazer]
 *
 * O nome de cada cena é o número mostrado na tela (d1 a d12).
 */
const path = require('path');
const cenas = require('./cenas');
const { criarEncerramento } = require('./cenasPontas');
const { montar } = require('../anim/montar');
const { temposPorPausas } = require('../anim/fala');
const { comProgresso, criarRegancho } = require('../anim/padraoNovo');
const noel = require('../art/vespera');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v22-natal-vespera', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoNeve, tGlobal0: t0, tutiOpts: { gorro: true } }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarContar({ tGlobal0: t0, saida: BRANCO, num: 1, r2: true })) },
    { nome: 'gancho', criar: regancho('gancho', 'v22_r2_gancho', 'VEM BRINCAR!', 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 2, rapido: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 3, idPergunta: 'v22_r2_p3_pergunta' })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO, primeiraOpcao: 2, num: 4 })) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarSequencia({ tGlobal0: t0, num: 5, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 6, r2: true })) },
    { nome: 'metade', criar: regancho('metade', 'v22_r2_metade', 'METADE!', 7, { entrada: BRANCO }) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, num: 7 })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarSombra({ tGlobal0: t0, num: 8 })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarEscolher(13, { tGlobal0: t0, num: 9 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarMemoria({ tGlobal0: t0, num: 10, idResposta: 'v22_r2_p10_resposta' })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(12, { tGlobal0: t0, num: 11 })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v22_r2_ultimo', 'SURPRESA!', 12) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarFalta({ tGlobal0: t0, num: 12, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true, r2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v22_a_vespera_de_natal_v2',
    pasta: 'v22-natal-vespera',
    roteiro: roteiro(),
    trechos: 'trechos-v22v2',
    mapa: 'mapa-do-video_v2.json',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
