'use strict';
/**
 * Vídeo 35 — os Bichos da Fazenda: os oito desafios, com o tipo de cada um e
 * as opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const fz = require('../art/fazenda');
const z = require('../art/zaqueu');
const rio = require('../art/rio');

const MENTA = '#CFF1E0';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o pintinho?' },
  { n: 2, tipo: 'contar', texto: 'Conte os ovos!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Quem dá o leite?',
    opcoes: [
      { id: 'cachorro', rotulo: 'Cachorro', arte: z.cachorro, fundo: LILAS },
      { id: 'vaca', rotulo: 'Vaca', arte: fz.vaca, fundo: MENTA, certa: true },
      { id: 'pato', rotulo: 'Pato', arte: rio.pato, fundo: CEU },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Quem é o maior?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem agora?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'ovo', rotulo: 'Ovo', arte: fz.ovo, fundo: LILAS },
      { id: 'pintinho', rotulo: 'Pintinho', arte: fz.pintinho, fundo: CEU, certa: true },
      { id: 'porquinho', rotulo: 'Porquinho', arte: fz.porco, fundo: LIMAO },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Bata as asas!' },
  { n: 15, tipo: 'rabinho', texto: 'De quem é o rabinho?', opcoes: [{ id: 'porquinho', rotulo: 'Porquinho', certa: true }, { id: 'cavalo', rotulo: 'Cavalo' }] },
  { n: 16, tipo: 'verdade', texto: 'Verdade ou brincadeira?', opcoes: [{ id: 'verdade', rotulo: 'Verdade' }, { id: 'brincadeira', rotulo: 'Brincadeira', certa: true }] },
];
