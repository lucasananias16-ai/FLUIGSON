'use strict';
/**
 * Vídeo 20, versão 3 — o Natal no Polo Norte pela regra de variação de
 * 30/11/2026: abre no "qual é o grandão?" (cronômetro de 5 s), gancho de uma
 * frase, o contar (4 peixinhos) começa antes de 0:20, a ordem é outra
 * (`roteiro.ordemV3`), o final é o "cadê o pinguim?" e as falas de ligação são novas.
 *
 * Uso: node src/v20/video_v3.js [--refazer]
 *
 * O nome de cada cena é o número mostrado na tela (d1 a d12).
 */
const path = require('path');
const cenas = require('./cenas');
const { criarEncerramento } = require('./cenasPontas');
const { montar } = require('../anim/montar');
const { temposPorPausas } = require('../anim/fala');
const { comProgresso, criarRegancho } = require('../anim/padraoNovo');
const noel = require('../art/polo');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v20-natal-polo-norte', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoNeve, tGlobal0: t0, tutiOpts: { gorro: true } }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarComparar({ tGlobal0: t0, saida: BRANCO, num: 1, v3: true })) },
    { nome: 'gancho', criar: regancho('gancho', 'v20_v3_gancho', 'BORA?', 1, { entrada: BRANCO, saida: BRANCO }) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 2, v3: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, num: 3 })) },
    { nome: 'quentinha', criar: regancho('quentinha', 'v20_v3_quentinha', 'OPA!', 4) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, primeiraOpcao: 2, num: 4 })) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarSombra({ tGlobal0: t0, num: 5 })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarEscolher(9, { tGlobal0: t0, num: 6 })) },
    { nome: 'metade', criar: regancho('metade', 'v20_v3_metade', 'SEIS JÁ FORAM!', 7) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarSequencia({ tGlobal0: t0, num: 7 })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarFalta({ tGlobal0: t0, num: 8 })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarEscolher(11, { tGlobal0: t0, num: 9 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarMemoria({ tGlobal0: t0, num: 10, idResposta: 'v20_v3_p10_resposta' })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarEscolher(12, { tGlobal0: t0, num: 11 })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v20_v3_ultimo', 'SÓ FALTA UM!', 12, { saida: BRANCO }) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarAchar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 12 })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true, v3: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v20_natal_no_polo_norte_v3',
    pasta: 'v20-natal-polo-norte',
    roteiro: roteiro(),
    trechos: 'trechos-v20v3',
    mapa: 'mapa-do-video_v3.json',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
