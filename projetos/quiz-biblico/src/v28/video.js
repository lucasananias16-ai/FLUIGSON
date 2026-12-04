'use strict';
/**
 * Vídeo 28 — a Bandinha de Natal (regra de variação de 30/11/2026): abre no
 * "que som é esse?" (tipo novo: o sino toca atrás da cortina, duas opções,
 * cronômetro de 5 s), gancho de uma frase, o contar (quatro sinos, cada um com
 * a sua nota) começa antes de 0:20, reganchos antes do 4, do 7 e do 12, e o
 * final é outro "que som é esse?". No encerramento a bandinha toca junta.
 *
 * Uso: node src/v28/video.js [--refazer]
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
const noel = require('../art/banda');
const roteiroTexto = require('./roteiro');
const sala = require('../art/sala');
const objetos = require('../art/objetos');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v28-natal-bandinha', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoNeve, tGlobal0: t0, tutiOpts: { gorro: true } }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarSom(14, { tGlobal0: t0, saida: BRANCO, abre: true, som: 'somSino', artes: [sala.sino, objetos.tambor], certa: 0 })) },
    { nome: 'gancho', criar: regancho('gancho', 'v28_v2_gancho', 'VEM TOCAR!', 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarSequencia({ tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'mais', criar: regancho('mais', 'v28_v2_mais', 'MAIS SOM!', 4, { saida: BRANCO }) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 5 })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarSombra({ tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'metade', criar: regancho('metade', 'v28_v2_metade', 'NÃO PARA!', 7) },
    { nome: 'd7a', criar: comBarra(7, (t0) => cenas.criarMostrar(12, { tGlobal0: t0 })) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarLembrete(12, { tGlobal0: t0, saida: BRANCO })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, entrada: BRANCO })) },
    { nome: 'd10a', criar: comBarra(10, (t0) => cenas.criarMostrar(13, { tGlobal0: t0 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarLembrete(13, { tGlobal0: t0 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarMemoria({ tGlobal0: t0 })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v28_v2_ultimo', 'ÚLTIMO SOM!', 12, { saida: BRANCO }) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarSom(15, { tGlobal0: t0, entrada: BRANCO, saida: BRANCO, som: 'somHarpa', artes: [objetos.flauta, objetos.harpa], certa: 1 })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v28_a_bandinha_de_natal',
    pasta: 'v28-natal-bandinha',
    roteiro: roteiro(),
    trechos: 'trechos-v28',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
