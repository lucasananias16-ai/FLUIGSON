'use strict';
/**
 * Vídeo 38 — a Rainha Ester: os doze desafios, com o tipo de cada um e as
 * opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const es = require('../art/ester');
const js = require('../art/jose');
const tp = require('../art/tempestade');
const fz = require('../art/fazenda');
const z = require('../art/zaqueu');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.34) => artes.map(([arte, x]) => ({ arte, x, y: 590, s }));
const tenda = () => js.tenda(500, 860, 1.5, '#FFB23A');

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o gatinho?' },
  { n: 2, tipo: 'contar', texto: 'Conte as joias!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Onde mora a rainha?',
    opcoes: [
      { id: 'tenda', rotulo: 'Tenda', arte: tenda, fundo: MENTA },
      { id: 'palacio', rotulo: 'Palácio', arte: es.palacio, fundo: LIMAO, certa: true },
      { id: 'barco', rotulo: 'Barco', arte: tp.barco, fundo: CEU },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual cadeira é a maior?' },
  { n: 7, tipo: 'diferente', texto: 'Qual é a diferente?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem agora?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'taca', rotulo: 'Taça', arte: es.tacaOuro, fundo: CEU },
      { id: 'bolo', rotulo: 'Bolo', arte: es.bolo, fundo: MENTA, certa: true },
      { id: 'pao', rotulo: 'Pão', arte: z.pao, fundo: LILAS },
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'O que a Ester pediu?',
    opcoes: [
      { id: 'cavalo', rotulo: 'Cavalo', arte: fz.cavalo, fundo: MENTA },
      { id: 'bolo', rotulo: 'Bolo', arte: es.bolo, fundo: CEU },
      { id: 'povo', rotulo: 'Cuidar do povo', arte: es.cuidarPovo, fundo: LIMAO, certa: true },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'Qual joia sumiu?',
    mostrar: { modo: 'sumiu', falta: 1, itens: tres([[es.colar, 720], [es.anel, 1070], [es.coroa, 1420]]) },
    lembrete: { antes: [{ arte: es.colar }, VAZIO, { arte: es.coroa }], depois: [es.colar, es.anel, es.coroa].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'colar', rotulo: 'Colar', arte: es.colar, fundo: MENTA },
      { id: 'anel', rotulo: 'Anel', arte: es.anel, fundo: ROSA, certa: true },
      { id: 'coroa', rotulo: 'Coroa', arte: es.coroa, fundo: CEU },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Cumprimente a rainha!' },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: o rei (meio), o gatinho (direita) e a rainha (esquerda)
    mostrar: { modo: 'aparece', itens: tres([[es.rei, 1070], [z.gato, 1420], [es.ester, 720]]) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [es.rei, z.gato, es.ester].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'rainha', rotulo: 'Rainha', arte: es.ester, fundo: ROSA },
      { id: 'rei', rotulo: 'Rei', arte: es.rei, fundo: LIMAO, certa: true },
      { id: 'gatinho', rotulo: 'Gatinho', arte: z.gato, fundo: PESSEGO },
    ],
  },
  { n: 15, tipo: 'embrulho', texto: 'Quem está atrás da cortina?', opcoes: [{ id: 'rainha', rotulo: 'Rainha', certa: true }, { id: 'cavalo', rotulo: 'Cavalo' }] },
  { n: 16, tipo: 'verdade', texto: 'Verdade ou brincadeira?', opcoes: [{ id: 'verdade', rotulo: 'Verdade' }, { id: 'brincadeira', rotulo: 'Brincadeira', certa: true }] },
];
