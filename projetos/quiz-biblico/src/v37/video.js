'use strict';
/**
 * Vídeo 37 — o Bom Samaritano (regra de variação de 30/11 e estratégia de
 * 09/12/2026): abre em "o que falta no joelho?" (duas opções, 5 s), gancho de
 * uma frase, o "qual pedra é a maior?" (5 s) começa antes de 0:20. Os
 * desafios 1 a 9 são na estrada, de dia; do 10 em diante, na pousada, de
 * tardinha. O 7 é o de assoprar o dodói e o último são as cartas. Formato de
 * base: cronômetro de 10 s do desafio 3 em diante.
 *
 * Uso: node src/v37/video.js [--refazer]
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
const noel = require('../art/samaritano');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v37-biblico-bom-samaritano', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarQuem({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'gancho', criar: regancho('gancho', 'v37_v2_gancho', 'QUEM AJUDA?', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, rapido: true })) },
    { nome: 'd3a', criar: comBarra(3, (t0) => cenas.criarMostrar(14, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarLembrete(14, { tGlobal0: t0 })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'parou', criar: regancho('parou', 'v37_v2_parou', 'PAROU!', 5, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarSombra({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'metade', criar: regancho('metade', 'v37_v2_metade', 'UPA!', 7, 2, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarCorpo({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd9a', criar: comBarra(9, (t0) => cenas.criarMostrar(12, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarLembrete(12, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v37_v2_ultimo', 'NO CORAÇÃO!', 12, 3, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarMemoria({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v37_o_bom_samaritano',
    pasta: 'v37-biblico-bom-samaritano',
    roteiro: roteiro(),
    trechos: 'trechos-v37',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
