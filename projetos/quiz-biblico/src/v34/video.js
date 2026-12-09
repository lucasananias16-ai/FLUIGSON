'use strict';
/**
 * Vídeo 34 — Jesus Acalma a Tempestade (regra de variação de 30/11 e
 * estratégia de 09/12/2026): abre no "qual onda é a maior?" (5 s), gancho de
 * uma frase, o contar começa antes de 0:20, os desafios 3 a 5 têm cronômetro
 * de 7 s (segundo vídeo de teste dos 7 s) e o 6 é o de balançar. Os desafios
 * 1 a 8 são na tempestade; depois da cena "calma!", o mar fica calmo.
 *
 * Uso: node src/v34/video.js [--refazer]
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
const noel = require('../art/tempestade');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v34-biblico-tempestade', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, passo, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoViagem(passo), tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  const R7 = roteiroTexto.contagemRapida; // cronômetro de 7 s nos desafios 3 a 6
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarComparar({ tGlobal0: t0, saida: BRANCO, rapido: true })) },
    { nome: 'gancho', criar: regancho('gancho', 'v34_v2_gancho', 'SEGURA!', 1, 0, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO, contagem: R7 })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarSombra({ tGlobal0: t0, saida: BRANCO, contagem: R7 })) },
    { nome: 'vento', criar: regancho('vento', 'v34_v2_vento', 'QUE VENTO!', 5, 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO, contagem: R7 })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarCorpo({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'metade', criar: regancho('metade', 'v34_v2_metade', 'ACORDA!', 7, 2, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd7a', criar: comBarra(7, (t0) => cenas.criarMostrar(12, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarLembrete(12, { tGlobal0: t0 })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarSequencia({ tGlobal0: t0, saida: BRANCO })) },
    { nome: 'calma', criar: regancho('calma', 'v34_v2_calma', 'CALMA!', 9, 3, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd10a', criar: comBarra(10, (t0) => cenas.criarMostrar(14, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarLembrete(14, { tGlobal0: t0 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v34_v2_ultimo', 'OLHA!', 12, 4, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarFalta({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, primeiraOpcao: 2 })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v34_jesus_acalma_a_tempestade',
    pasta: 'v34-biblico-tempestade',
    roteiro: roteiro(),
    trechos: 'trechos-v34',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
