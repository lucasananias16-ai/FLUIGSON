'use strict';
/**
 * Vídeo 27 — os Presentes de Natal (regra de variação de 30/11/2026): abre no
 * embrulho ("o que tem nesse presente?", duas opções, cronômetro de 5 s),
 * gancho de uma frase, o "qual é o diferente?" (5 s) começa antes de 0:20,
 * reganchos antes do 5, do 7 e do 12, e o final é o jogo das cartas com o
 * presente da Tuti.
 *
 * Uso: node src/v27/video.js [--refazer]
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
const noel = require('../art/presentes');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v27-natal-presentes', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoNeve, tGlobal0: t0, tutiOpts: { gorro: true } }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarEmbrulho({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'gancho', criar: regancho('gancho', 'v27_v2_gancho', 'VEM!', 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, rapido: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'caixas', criar: regancho('caixas', 'v27_v2_caixas', 'QUANTA CAIXA!', 5, { saida: BRANCO }) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'metade', criar: regancho('metade', 'v27_v2_metade', 'METADE!', 7) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarSequencia({ tGlobal0: t0 })) },
    { nome: 'd8a', criar: comBarra(8, (t0) => cenas.criarMostrar(12, { tGlobal0: t0 })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarLembrete(12, { tGlobal0: t0 })) },
    { nome: 'd9a', criar: comBarra(9, (t0) => cenas.criarMostrar(13, { tGlobal0: t0 })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarLembrete(13, { tGlobal0: t0 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarFalta({ tGlobal0: t0 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(11, { tGlobal0: t0 })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v27_v2_ultimo', 'É MEU!', 12) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarMemoria({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v27_os_presentes_de_natal',
    pasta: 'v27-natal-presentes',
    roteiro: roteiro(),
    trechos: 'trechos-v27',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
