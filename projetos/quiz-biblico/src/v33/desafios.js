'use strict';
/**
 * Vídeo 33 — os Cinco Pães e os Dois Peixinhos: os oito desafios, com o tipo
 * de cada um e as opções na ordem em que aparecem na tela (esquerda, meio,
 * direita). `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const pp = require('../art/paes');
const dn = require('../art/daniel');
const pessoas = require('../art/pessoas');

const MENTA = '#CFF1E0';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o peixinho?' },
  { n: 2, tipo: 'contar', texto: 'Conte os pães!' },
  { n: 7, tipo: 'diferente', texto: 'Qual é o diferente?' },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não tinha no lanche?',
    opcoes: [
      { id: 'pao', rotulo: 'Pão', arte: pp.pao, fundo: LILAS },
      { id: 'pizza', rotulo: 'Pizza', arte: pp.pizza, fundo: MENTA, certa: true },
      { id: 'peixe', rotulo: 'Peixe', arte: pp.peixinho, fundo: CEU },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está o peixinho?',
    // ordem inicial: pão, cesto, peixinho; [2,1] leva o peixinho para o meio e [1,0] para a esquerda ("número um")
    opcoes: [
      { id: 'pao', rotulo: 'Pão', arte: pp.pao, fundo: LIMAO },
      { id: 'cesto', rotulo: 'Cesto', arte: pp.cestoVazio, fundo: MENTA },
      { id: 'peixinho', rotulo: 'Peixinho', arte: pp.peixinho, fundo: CEU, certa: true },
    ],
    trocas: [
      [2, 1],
      [1, 0],
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'Quem dividiu o lanche?',
    opcoes: [
      { id: 'rei', rotulo: 'Rei', arte: dn.rei, fundo: LILAS },
      { id: 'menino', rotulo: 'Menino', arte: pp.menino, fundo: LIMAO, certa: true },
      { id: 'pescador', rotulo: 'Pescador', arte: () => pessoas.pescador(), fundo: PESSEGO },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Bata palmas!' },
  { n: 15, tipo: 'quem', texto: 'O que tem na cestinha?', opcoes: [{ id: 'pao', rotulo: 'Pão', certa: true }, { id: 'bola', rotulo: 'Bola' }] },
];
