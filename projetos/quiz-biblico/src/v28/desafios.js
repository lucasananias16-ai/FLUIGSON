'use strict';
/**
 * Vídeo 28 — a Bandinha de Natal: os doze desafios, com o tipo de cada um e as
 * opções na ordem em que aparecem na tela (esquerda, meio, direita). `n` é o
 * número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const sala = require('../art/sala');
const cr = require('../art/criacao');
const objetos = require('../art/objetos');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.36) => artes.map(([arte, x]) => ({ arte, x, y: 590, s }));
const { sino } = sala;
const { tambor, flauta, harpa, estrela } = objetos;

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê a flauta?' },
  { n: 2, tipo: 'contar', texto: 'Conte os sinos!' },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'tambor', rotulo: 'Tambor', arte: tambor, fundo: CEU },
      { id: 'harpa', rotulo: 'Harpa', arte: harpa, fundo: LIMAO, certa: true },
      { id: 'flauta', rotulo: 'Flauta', arte: flauta, fundo: MENTA },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual é o menor?' },
  { n: 7, tipo: 'diferente', texto: 'Qual é o diferente?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem depois?',
    opcoes: [
      { id: 'flauta', rotulo: 'Flauta', arte: flauta, fundo: MENTA },
      { id: 'sino', rotulo: 'Sino', arte: sino, fundo: LILAS },
      { id: 'tambor', rotulo: 'Tambor', arte: tambor, fundo: CEU, certa: true },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não faz música?',
    opcoes: [
      { id: 'flauta', rotulo: 'Flauta', arte: flauta, fundo: MENTA },
      { id: 'sapato', rotulo: 'Sapato', arte: cr.correr, fundo: LIMAO, certa: true },
      { id: 'sino', rotulo: 'Sino', arte: sino, fundo: LILAS },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está a flauta?',
    // ordem inicial; trocas (de lugar): [1,2] leva a flauta para a direita; [2,0] a traz para a esquerda ("número um")
    opcoes: [
      { id: 'sino', rotulo: 'Sino', arte: sino, fundo: LILAS },
      { id: 'flauta', rotulo: 'Flauta', arte: flauta, fundo: MENTA, certa: true },
      { id: 'estrela', rotulo: 'Estrela', arte: estrela, fundo: CEU },
    ],
    trocas: [
      [1, 2],
      [2, 0],
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'Qual instrumento sumiu?',
    mostrar: { modo: 'sumiu', falta: 1, itens: tres([[sino, 720], [flauta, 1070], [tambor, 1420]]) },
    lembrete: { antes: [{ arte: sino }, VAZIO, { arte: tambor }], depois: [sino, flauta, tambor].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'sino', rotulo: 'Sino', arte: sino, fundo: LILAS },
      { id: 'flauta', rotulo: 'Flauta', arte: flauta, fundo: MENTA, certa: true },
      { id: 'tambor', rotulo: 'Tambor', arte: tambor, fundo: CEU },
    ],
  },
  {
    n: 13,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: a harpa (esquerda), o sino (direita) e o tambor (meio)
    mostrar: { modo: 'aparece', itens: tres([[harpa, 720], [sino, 1420], [tambor, 1070]], 0.34) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [harpa, sino, tambor].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'harpa', rotulo: 'Harpa', arte: harpa, fundo: LIMAO, certa: true },
      { id: 'tambor', rotulo: 'Tambor', arte: tambor, fundo: CEU },
      { id: 'sino', rotulo: 'Sino', arte: sino, fundo: LILAS },
    ],
  },
  { n: 14, tipo: 'som', texto: 'Que som é esse?', opcoes: [{ id: 'sino', rotulo: 'Sino', certa: true }, { id: 'tambor', rotulo: 'Tambor' }] },
  { n: 15, tipo: 'som', texto: 'Quem está tocando?', opcoes: [{ id: 'flauta', rotulo: 'Flauta' }, { id: 'harpa', rotulo: 'Harpa', certa: true }] },
];
