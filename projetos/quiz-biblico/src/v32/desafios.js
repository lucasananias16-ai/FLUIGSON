'use strict';
/**
 * Vídeo 32 — Zaqueu na Árvore: os doze desafios, com o tipo de cada um e as
 * opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const z = require('../art/zaqueu');
const dn = require('../art/daniel');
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
  { n: 1, tipo: 'achar', texto: 'Cadê o Zaqueu?' },
  { n: 2, tipo: 'contar', texto: 'Conte os figos!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Quem vem passando?',
    opcoes: [
      { id: 'rei', rotulo: 'Rei', arte: dn.rei, fundo: LILAS },
      { id: 'jesus', rotulo: 'Jesus', arte: z.jesus, fundo: LIMAO, certa: true },
      { id: 'pastor', rotulo: 'Pastor', arte: () => pessoas.daviPastor(), fundo: MENTA },
    ],
  },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'cachorro', rotulo: 'Cachorro', arte: z.cachorro, fundo: LIMAO },
      { id: 'gato', rotulo: 'Gato', arte: z.gato, fundo: CEU, certa: true },
      { id: 'galinha', rotulo: 'Galinha', arte: z.galinha, fundo: ROSA },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Quem é o baixinho?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem agora?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'moeda', rotulo: 'Moeda', arte: z.moeda, fundo: CEU, certa: true },
      { id: 'pao', rotulo: 'Pão', arte: z.pao, fundo: MENTA },
      { id: 'figo', rotulo: 'Figo', arte: z.figo, fundo: LIMAO },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não nasce na árvore?',
    opcoes: [
      { id: 'folha', rotulo: 'Folha', arte: z.folha, fundo: LIMAO },
      { id: 'figo', rotulo: 'Figo', arte: z.figo, fundo: MENTA },
      { id: 'chinelo', rotulo: 'Chinelo', arte: z.chinelo, fundo: CEU, certa: true },
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'O que ele fez com as moedas?',
    opcoes: [
      { id: 'escondeu', rotulo: 'Escondeu', arte: z.escondeu, fundo: LILAS },
      { id: 'dividiu', rotulo: 'Dividiu', arte: z.dividiu, fundo: LIMAO, certa: true },
      { id: 'rio', rotulo: 'Jogou no rio', arte: z.jogouRio, fundo: PESSEGO },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'O que saiu da mesa?',
    mostrar: { modo: 'sumiu', falta: 2, itens: tres([[z.pao, 720], [z.jarra, 1070], [z.uva, 1420]]) },
    lembrete: { antes: [{ arte: z.pao }, { arte: z.jarra }, VAZIO], depois: [z.pao, z.jarra, z.uva].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'pao', rotulo: 'Pão', arte: z.pao, fundo: LILAS },
      { id: 'jarra', rotulo: 'Jarra', arte: z.jarra, fundo: MENTA },
      { id: 'uva', rotulo: 'Uva', arte: z.uva, fundo: CEU, certa: true },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Estique os braços!' },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: o cachorrinho (meio), a menina (esquerda) e a vovó (direita)
    mostrar: { modo: 'aparece', itens: tres([[z.cachorro, 1070], [z.menina, 720], [z.vovo, 1420]], 0.34) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [z.cachorro, z.menina, z.vovo].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'menina', rotulo: 'Menina', arte: z.menina, fundo: LILAS },
      { id: 'cachorro', rotulo: 'Cachorrinho', arte: z.cachorro, fundo: LIMAO, certa: true },
      { id: 'vovo', rotulo: 'Vovó', arte: z.vovo, fundo: CEU },
    ],
  },
  { n: 16, tipo: 'verdade', texto: 'Verdade ou brincadeira?', opcoes: [{ id: 'verdade', rotulo: 'Verdade' }, { id: 'brincadeira', rotulo: 'Brincadeira', certa: true }] },
];
