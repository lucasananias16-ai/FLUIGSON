'use strict';
/**
 * Vídeo 27 — os Presentes de Natal: os doze desafios, com o tipo de cada um e
 * as opções na ordem em que aparecem na tela (esquerda, meio, direita). `n` é
 * o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const pr = require('../art/presentes');
const of = require('../art/oficina');
const sala = require('../art/sala');
const vp = require('../art/vespera');
const dn = require('../art/daniel');
const neve = require('../art/neve');
const objetos = require('../art/objetos');
const pessoas = require('../art/pessoas');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.36) => artes.map(([arte, x]) => ({ arte, x, y: 590, s }));

module.exports = [
  { n: 1, tipo: 'embrulho', texto: 'O que tem no presente?', opcoes: [{ id: 'bola', rotulo: 'Bola', certa: true }, { id: 'trenzinho', rotulo: 'Trenzinho' }] },
  { n: 2, tipo: 'contar', texto: 'Conte os presentes!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Com o que a gente embrulha?',
    opcoes: [
      { id: 'papel', rotulo: 'Papel colorido', arte: pr.papelRolo, fundo: LIMAO, certa: true },
      { id: 'meia', rotulo: 'Meia', arte: vp.meia, fundo: MENTA },
      { id: 'gorro', rotulo: 'Gorro', arte: objetos.gorroNoel, fundo: CEU },
    ],
  },
  {
    n: 5,
    tipo: 'falta',
    texto: 'O que está faltando?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'chapeu', rotulo: 'Chapéu', arte: neve.cartola, fundo: LILAS },
      { id: 'roda', rotulo: 'Roda', arte: pr.roda, fundo: LIMAO, certa: true },
      { id: 'estrela', rotulo: 'Estrela', arte: objetos.estrela, fundo: CEU },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual é o maior?' },
  { n: 7, tipo: 'diferente', texto: 'Qual é o diferente?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem depois?',
    opcoes: [
      { id: 'laco', rotulo: 'Laço', arte: pr.lacoCard, fundo: ROSA, certa: true },
      { id: 'estrela', rotulo: 'Estrela', arte: objetos.estrela, fundo: LILAS },
      { id: 'presente', rotulo: 'Presente', arte: pr.caixa('verde'), fundo: LIMAO },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não é presente?',
    opcoes: [
      { id: 'bola', rotulo: 'Bola', arte: of.bola, fundo: CEU },
      { id: 'pedra', rotulo: 'Pedra', arte: dn.pedra, fundo: MENTA, certa: true },
      { id: 'piao', rotulo: 'Pião', arte: of.piao, fundo: LIMAO },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está o presente da Tuti?',
    // ordem inicial; trocas (de lugar): [0,1] leva o presente para o meio; [1,2] o leva para a direita ("número três")
    opcoes: [
      { id: 'presente', rotulo: 'Presente azul', arte: pr.caixa('azul'), fundo: LIMAO, certa: true },
      { id: 'sino', rotulo: 'Sino', arte: sala.sino, fundo: LILAS },
      { id: 'meia', rotulo: 'Meia', arte: vp.meia, fundo: MENTA },
    ],
    trocas: [
      [0, 1],
      [1, 2],
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'Quem entrega os presentes?',
    opcoes: [
      { id: 'noel', rotulo: 'Papai Noel', arte: () => pessoas.papaiNoel(), fundo: CEU, certa: true },
      { id: 'padeiro', rotulo: 'Padeiro', arte: () => pessoas.padeiro(), fundo: PESSEGO },
      { id: 'pescador', rotulo: 'Pescador', arte: () => pessoas.pescador(), fundo: MENTA },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'Qual brinquedo sumiu?',
    mostrar: { modo: 'sumiu', falta: 0, itens: tres([[of.piao, 720], [objetos.tambor, 1070], [objetos.barco, 1420]]) },
    lembrete: { antes: [VAZIO, { arte: objetos.tambor }, { arte: objetos.barco }], depois: [of.piao, objetos.tambor, objetos.barco].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'piao', rotulo: 'Pião', arte: of.piao, fundo: LIMAO, certa: true },
      { id: 'tambor', rotulo: 'Tambor', arte: objetos.tambor, fundo: CEU },
      { id: 'barquinho', rotulo: 'Barquinho', arte: objetos.barco, fundo: MENTA },
    ],
  },
  {
    n: 13,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: o trenzinho (meio), a boneca (esquerda) e a bola (direita)
    mostrar: { modo: 'aparece', itens: tres([[of.trenzinho, 1070], [of.boneca, 720], [of.bola, 1420]], 0.34) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [of.trenzinho, of.boneca, of.bola].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'boneca', rotulo: 'Boneca', arte: of.boneca, fundo: ROSA },
      { id: 'trenzinho', rotulo: 'Trenzinho', arte: of.trenzinho, fundo: LIMAO, certa: true },
      { id: 'bola', rotulo: 'Bola', arte: of.bola, fundo: CEU },
    ],
  },
];
