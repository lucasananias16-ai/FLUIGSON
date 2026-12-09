'use strict';
/**
 * Vídeo 33 — os Cinco Pães e os Dois Peixinhos (regra de variação de 30/11 e
 * estratégia de 09/12/2026). É o vídeo de teste dos 8 desafios em cerca de 4
 * minutos: abre em "o que tem na cestinha?" (duas opções, 5 s), gancho de uma
 * frase, o contar começa antes de 0:20, o "cadê?" é o desafio 4, o 5 é o de
 * bater palmas e o último é o que não combina. A barra conta de 1 a 8.
 *
 * Uso: node src/v33/video.js [--refazer]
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
const noel = require('../art/paes');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v33-biblico-paes-e-peixes', 'narracao');
const BRANCO = '#fff';
const TOTAL = roteiroTexto.total; // 8 desafios
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, total: TOTAL, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n, TOTAL);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarQuem({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'gancho', criar: regancho('gancho', 'v33_v2_gancho', 'VEM VER!', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarCorpo({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarMemoria({ tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v33_v2_ultimo', 'COMEU?', 8, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v33_os_cinco_paes_e_os_dois_peixinhos',
    pasta: 'v33-biblico-paes-e-peixes',
    roteiro: roteiro(),
    trechos: 'trechos-v33',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
