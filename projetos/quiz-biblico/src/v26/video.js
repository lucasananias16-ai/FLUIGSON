'use strict';
/**
 * Vídeo 26 — o Bebê Moisés no Cestinho (regra de variação de 30/11/2026):
 * abre em "quem está no cestinho?" (duas opções, cronômetro de 5 s), gancho de
 * uma frase, o "qual é o maior?" (5 s) começa antes de 0:20, traz o tipo novo
 * "é verdade ou é brincadeira?" e termina achando a Miriã. Nos reganchos o
 * cestinho aparece cada vez mais adiante no rio.
 *
 * Uso: node src/v26/video.js [--refazer]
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
const noel = require('../art/rio');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v26-biblico-moises', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarQuem({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'gancho', criar: regancho('gancho', 'v26_v2_gancho', 'VEM!', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, rapido: true })) },
    { nome: 'd3a', criar: comBarra(3, (t0) => cenas.criarMostrar(14, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarLembrete(14, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarVerdade({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'rio', criar: regancho('rio', 'v26_v2_rio', 'SEGUE O RIO!', 5, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'metade', criar: regancho('metade', 'v26_v2_metade', 'QUE VIAGEM!', 7, 2, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarSombra({ tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarEscolher(9, { tGlobal0: t0 })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarFalta({ tGlobal0: t0, primeiraOpcao: 2 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarMemoria({ tGlobal0: t0 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v26_v2_ultimo', 'DE OLHO!', 12, 3, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v26_o_bebe_moises_no_cestinho',
    pasta: 'v26-biblico-moises',
    roteiro: roteiro(),
    trechos: 'trechos-v26',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
