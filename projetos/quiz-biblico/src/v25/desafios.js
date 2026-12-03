'use strict';
/**
 * Vídeo 25 — as Luzes de Natal: os doze desafios, com o tipo de cada um e as
 * opções na ordem em que aparecem na tela (esquerda, meio, direita). `n` é o
 * número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const lz = require('../art/luzes');
const sala = require('../art/sala');
const vp = require('../art/vespera');
const ceia = require('../art/ceia');
const mar = require('../art/mar');
const objetos = require('../art/objetos');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.36) => artes.map(([arte, x]) => ({ arte, x, y: 590, s }));
const bola = lz.enfeiteCirculo();
/** Um quadradão de cor, para a pergunta "de que cor é a neve?". */
const cor = (c) => () => require('../kit').R(200, 200, 600, 600, 90, c);

module.exports = [
  { n: 1, tipo: 'qualCor', texto: 'Qual luz apagou?', opcoes: [{ id: 'vermelha', rotulo: 'Vermelha' }, { id: 'azul', rotulo: 'Azul', certa: true }] },
  { n: 2, tipo: 'contar', texto: 'Conte as luzes!' },
  {
    n: 3,
    tipo: 'forma',
    texto: 'Qual é o triângulo?',
    opcoes: [
      { id: 'bola', rotulo: 'Bola', arte: bola, fundo: CEU },
      { id: 'pinheirinho', rotulo: 'Pinheirinho', arte: lz.pinheirinho, fundo: LIMAO, certa: true },
      { id: 'estrela', rotulo: 'Estrela', arte: objetos.estrela, fundo: LILAS },
    ],
  },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'presente', rotulo: 'Presente', arte: () => lz.caixaPresente(), fundo: MENTA },
      { id: 'arvore', rotulo: 'Árvore de Natal', arte: lz.arvoreCard, fundo: LIMAO, certa: true },
      { id: 'sino', rotulo: 'Sino', arte: sala.sino, fundo: LILAS },
    ],
  },
  {
    n: 5,
    tipo: 'falta',
    texto: 'O que está faltando?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'roda', rotulo: 'Roda', arte: lz.roda, fundo: CEU },
      { id: 'laco', rotulo: 'Laço', arte: lz.lacoCard, fundo: ROSA, certa: true },
      { id: 'asa', rotulo: 'Asa', arte: lz.asa, fundo: LILAS },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual é a menor?' },
  { n: 7, tipo: 'diferente', texto: 'Qual é o diferente?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem depois?',
    opcoes: [
      { id: 'triangulo', rotulo: 'Triângulo', arte: lz.pinheirinho, fundo: LIMAO, certa: true },
      { id: 'estrela', rotulo: 'Estrela', arte: objetos.estrela, fundo: LILAS },
      { id: 'circulo', rotulo: 'Círculo', arte: bola, fundo: CEU },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não é enfeite?',
    opcoes: [
      { id: 'bola', rotulo: 'Bola', arte: bola, fundo: LIMAO },
      { id: 'peixe', rotulo: 'Peixe', arte: () => mar.peixinho('#FFA53A'), fundo: CEU, certa: true },
      { id: 'sino', rotulo: 'Sino', arte: sala.sino, fundo: LILAS },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está a luzinha?',
    // ordem inicial; trocas (de lugar): [1,2] leva a luzinha para a direita; [2,0] a traz para a esquerda ("número um")
    opcoes: [
      { id: 'bola', rotulo: 'Bola', arte: bola, fundo: LIMAO },
      { id: 'luzinha', rotulo: 'Luzinha', arte: lz.lampadaDe(lz.CORES.amarela), fundo: CEU, certa: true },
      { id: 'meia', rotulo: 'Meia', arte: vp.meia, fundo: MENTA },
    ],
    trocas: [
      [1, 2],
      [2, 0],
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'De que cor é a neve?',
    opcoes: [
      { id: 'branca', rotulo: 'Branca', arte: cor('#FFFFFF'), fundo: CEU, certa: true },
      { id: 'rosa', rotulo: 'Rosa', arte: cor('#FF8FB1'), fundo: LIMAO },
      { id: 'preta', rotulo: 'Preta', arte: cor('#3B3548'), fundo: PESSEGO },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'Qual enfeite sumiu?',
    mostrar: { modo: 'sumiu', falta: 2, itens: tres([[ceia.pirulito, 720], [vp.meia, 1070], [objetos.estrela, 1420]]) },
    lembrete: { antes: [{ arte: ceia.pirulito }, { arte: vp.meia }, VAZIO], depois: [ceia.pirulito, vp.meia, objetos.estrela].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'pirulito', rotulo: 'Pirulito', arte: ceia.pirulito, fundo: ROSA },
      { id: 'meia', rotulo: 'Meia', arte: vp.meia, fundo: MENTA },
      { id: 'estrela', rotulo: 'Estrela', arte: objetos.estrela, fundo: LILAS, certa: true },
    ],
  },
];
