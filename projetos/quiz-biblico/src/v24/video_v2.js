'use strict';
/**
 * Vídeo 24, versão 2 — A Ovelhinha Perdida com os ajustes da regra de variação
 * de 30/11/2026 (seção 8): gancho de uma frase, o contar (4 ovelhinhas) na
 * posição 2, antes de 0:20, as cartas no meio, o trenzinho no lugar do
 * foguete, falas de ligação novas e a sombra no final ("Achamos a ovelhinha!"),
 * com passarinho, pastor e ovelha. A ordem está em `roteiro.ordemV2`.
 *
 * Uso: node src/v24/video_v2.js [--refazer]
 *
 * O nome de cada cena é o número mostrado na tela (d1 a d12).
 */
const path = require('path');
const cenas = require('./cenas');
const { criarEncerramento } = require('./cenasPontas');
const { montar } = require('../anim/montar');
const { temposPorPausas } = require('../anim/fala');
const { comProgresso, criarRegancho } = require('../anim/padraoNovo');
const noel = require('../art/ovelhaPerdida');
const roteiroTexto = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const NARR = path.join(ROOT, 'v24-biblico-ovelha-perdida', 'narracao');
const BRANCO = '#fff';
const regancho = (nome, id, palavra, n, opts = {}) => (t0) =>
  criarRegancho(Object.assign({ nome, narrDir: NARR, id, palavra, n, fundo: noel.fundoNeve, tGlobal0: t0 }, opts));
const comBarra = (n, criar) => (t0) => comProgresso(criar(t0), n);

/** As cenas em ordem; `criar` recebe o instante em que a cena começa no vídeo. */
function roteiro() {
  return [
    { nome: 'd1', criar: comBarra(1, (t0) => cenas.criarAchar({ tGlobal0: t0, saida: BRANCO, v2: true, num: 1, idPergunta: 'v24_p1_pergunta', idGancho: 'v24_r2_gancho', idResposta: 'v24_r2_p1_resposta' })) },
    { nome: 'd2', criar: comBarra(2, (t0) => cenas.criarContar({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 2, r2: true })) },
    { nome: 'd3', criar: comBarra(3, (t0) => cenas.criarEscolher(3, { tGlobal0: t0, entrada: BRANCO, num: 3, saida: BRANCO })) },
    { nome: 'd4', criar: comBarra(4, (t0) => cenas.criarDiferente({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, num: 4 })) },
    { nome: 'd5a', criar: comBarra(5, (t0) => cenas.criarMostrar(14, { tGlobal0: t0, entrada: BRANCO, num: 5 })) },
    { nome: 'd5', criar: comBarra(5, (t0) => cenas.criarLembrete(14, { tGlobal0: t0, num: 5, saida: BRANCO })) },
    { nome: 'd6', criar: comBarra(6, (t0) => cenas.criarComparar({ tGlobal0: t0, entrada: BRANCO, num: 6 })) },
    { nome: 'metade', criar: regancho('metade', 'v24_r2_metade', 'PASSAMOS DA METADE!', 7) },
    { nome: 'd7', criar: comBarra(7, (t0) => cenas.criarMemoria({ tGlobal0: t0, num: 7, idPergunta: 'v24_r2_p7_pergunta', idResposta: 'v24_r2_p7_resposta' })) },
    { nome: 'd8', criar: comBarra(8, (t0) => cenas.criarSequencia({ tGlobal0: t0, num: 8 })) },
    { nome: 'd9', criar: comBarra(9, (t0) => cenas.criarEscolher(15, { tGlobal0: t0, num: 9 })) },
    { nome: 'd10a', criar: comBarra(10, (t0) => cenas.criarMostrar(13, { tGlobal0: t0, num: 10 })) },
    { nome: 'd10', criar: comBarra(10, (t0) => cenas.criarLembrete(13, { tGlobal0: t0, num: 10 })) },
    { nome: 'd11', criar: comBarra(11, (t0) => cenas.criarFalta({ tGlobal0: t0, primeiraOpcao: 2, num: 11 })) },
    { nome: 'ultimo', criar: regancho('ultimo', 'v24_r2_ultimo', 'ÚLTIMA!', 12) },
    { nome: 'd12', criar: comBarra(12, (t0) => cenas.criarSombra({ tGlobal0: t0, n: 16, num: 12, primeiraOpcao: 2, saida: BRANCO })) },
    { nome: 'encerramento', criar: (t0) => criarEncerramento({ tGlobal0: t0, entrada: BRANCO, saida: BRANCO, v2: true, r2: true }) },
  ];
}

module.exports = { roteiro };

if (require.main === module) {
  montar({
    nome: 'v24_a_ovelhinha_perdida_v2',
    pasta: 'v24-biblico-ovelha-perdida',
    roteiro: roteiro(),
    trechos: 'trechos-v24v2',
    mapa: 'mapa-do-video_v2.json',
    legendas: { tempos: (arquivo, frases) => temposPorPausas(arquivo, frases, roteiroTexto.cortes[path.basename(arquivo, '.wav')]) },
    args: process.argv.slice(2),
    limite: 0.84,
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
