'use strict';
/**
 * Vídeo 34 — Jesus Acalma a Tempestade: os doze desafios, com o tipo de cada
 * um e as opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const tp = require('../art/tempestade');
const z = require('../art/zaqueu');
const fl = require('../art/floresta');
const mar = require('../art/mar');
const objetos = require('../art/objetos');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.36) => artes.map(([arte, x]) => ({ arte, x, y: 560, s }));
const peixinho = () => mar.peixinho('#FF8A3A');

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o remo?' },
  { n: 2, tipo: 'contar', texto: 'Conte os raios!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Quem dorme no barco?',
    opcoes: [
      { id: 'urso', rotulo: 'Urso', arte: fl.urso, fundo: MENTA },
      { id: 'jesus', rotulo: 'Jesus', arte: z.jesus, fundo: LIMAO, certa: true },
      { id: 'gato', rotulo: 'Gato', arte: z.gato, fundo: ROSA },
    ],
  },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'baleia', rotulo: 'Baleia', arte: tp.baleia, fundo: LIMAO },
      { id: 'polvo', rotulo: 'Polvo', arte: tp.polvo, fundo: CEU, certa: true },
      { id: 'gaivota', rotulo: 'Gaivota', arte: tp.gaivota, fundo: ROSA },
    ],
  },
  {
    n: 5,
    tipo: 'falta',
    texto: 'O que falta no céu?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'guardachuva', rotulo: 'Guarda-chuva', arte: objetos.guardaChuva, fundo: LILAS },
      { id: 'pipa', rotulo: 'Pipa', arte: tp.pipa, fundo: MENTA },
      { id: 'arcoiris', rotulo: 'Arco-íris', arte: tp.arcoIris, fundo: LIMAO, certa: true },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual onda é a maior?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem agora?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'nuvem', rotulo: 'Nuvem', arte: tp.nuvem, fundo: CEU, certa: true },
      { id: 'raio', rotulo: 'Raio', arte: tp.raio, fundo: LILAS },
      { id: 'gota', rotulo: 'Gota', arte: tp.gota, fundo: LIMAO },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não vai no barco?',
    opcoes: [
      { id: 'vela', rotulo: 'Vela', arte: tp.vela, fundo: CEU },
      { id: 'remo', rotulo: 'Remo', arte: tp.remo, fundo: MENTA },
      { id: 'bicicleta', rotulo: 'Bicicleta', arte: tp.bicicleta, fundo: LIMAO, certa: true },
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'Como o mar ficou?',
    opcoes: [
      { id: 'bravo', rotulo: 'Bravo', arte: tp.marBravo, fundo: LILAS },
      { id: 'calmo', rotulo: 'Calminho', arte: tp.marCalmo, fundo: LIMAO, certa: true },
      { id: 'gelo', rotulo: 'Congelado', arte: tp.marGelo, fundo: PESSEGO },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'O que o vento levou?',
    mostrar: { modo: 'sumiu', falta: 0, itens: tres([[tp.chapeu, 720], [tp.rede, 1070], [tp.balde, 1420]]) },
    lembrete: { antes: [VAZIO, { arte: tp.rede }, { arte: tp.balde }], depois: [tp.chapeu, tp.rede, tp.balde].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'chapeu', rotulo: 'Chapéu', arte: tp.chapeu, fundo: LIMAO, certa: true },
      { id: 'rede', rotulo: 'Rede', arte: tp.rede, fundo: CEU },
      { id: 'balde', rotulo: 'Balde', arte: tp.balde, fundo: ROSA },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Balance com o barco!' },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: a gaivota (meio), o sol (esquerda) e o peixinho (direita)
    mostrar: { modo: 'aparece', itens: tres([[tp.gaivota, 1070], [tp.solCard, 720], [peixinho, 1420]], 0.32) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [tp.gaivota, tp.solCard, peixinho].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'sol', rotulo: 'Sol', arte: tp.solCard, fundo: CEU },
      { id: 'gaivota', rotulo: 'Gaivota', arte: tp.gaivota, fundo: LILAS, certa: true },
      { id: 'peixinho', rotulo: 'Peixinho', arte: peixinho, fundo: MENTA },
    ],
  },
];
