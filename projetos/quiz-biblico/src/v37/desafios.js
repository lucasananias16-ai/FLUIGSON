'use strict';
/**
 * Vídeo 37 — o Bom Samaritano: os doze desafios, com o tipo de cada um e as
 * opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const sm = require('../art/samaritano');
const dn = require('../art/daniel');
const cr = require('../art/criacao');
const rio = require('../art/rio');
const z = require('../art/zaqueu');
const tp = require('../art/tempestade');
const animais = require('../art/animais');
const objetos = require('../art/objetos');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.34) => artes.map(([arte, x]) => ({ arte, x, y: 590, s }));

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o burrinho?' },
  { n: 2, tipo: 'contar', texto: 'Conte as estrelas!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Quem parou pra ajudar?',
    opcoes: [
      { id: 'rei', rotulo: 'Rei', arte: dn.rei, fundo: LILAS },
      { id: 'samaritano', rotulo: 'Moço do burrinho', arte: sm.samaritano, fundo: LIMAO, certa: true },
      { id: 'gato', rotulo: 'Gato', arte: z.gato, fundo: ROSA },
    ],
  },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'camelo', rotulo: 'Camelo', arte: animais.camelo, fundo: LIMAO },
      { id: 'burrinho', rotulo: 'Burrinho', arte: sm.burrinho, fundo: CEU, certa: true },
      { id: 'galinha', rotulo: 'Galinha', arte: z.galinha, fundo: ROSA },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual pedra é a maior?' },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não cuida do dodói?',
    opcoes: [
      { id: 'curativo', rotulo: 'Curativo', arte: sm.curativo, fundo: MENTA },
      { id: 'agua', rotulo: 'Água', arte: sm.garrafa, fundo: LIMAO },
      { id: 'tambor', rotulo: 'Tambor', arte: objetos.tambor, fundo: LILAS, certa: true },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está o coração?',
    // ordem inicial: coração, pedra, chapéu; [0,2] leva o coração para a direita e [2,1] o traz para o meio ("número dois")
    opcoes: [
      { id: 'coracao', rotulo: 'Coração', arte: sm.coracao, fundo: LIMAO, certa: true },
      { id: 'pedra', rotulo: 'Pedra', arte: dn.pedra, fundo: MENTA },
      { id: 'chapeu', rotulo: 'Chapéu', arte: tp.chapeu, fundo: CEU },
    ],
    trocas: [
      [0, 2],
      [2, 1],
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'O que Jesus pediu?',
    opcoes: [
      { id: 'correr', rotulo: 'Correr', arte: cr.correr, fundo: CEU },
      { id: 'ajudar', rotulo: 'Ajudar', arte: sm.ajudar, fundo: LIMAO, certa: true },
      { id: 'dormir', rotulo: 'Dormir', arte: cr.descansar, fundo: LILAS },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'O que sumiu?',
    mostrar: { modo: 'sumiu', falta: 2, itens: tres([[sm.curativo, 720], [sm.garrafa, 1070], [rio.cobertor, 1420]]) },
    lembrete: { antes: [{ arte: sm.curativo }, { arte: sm.garrafa }, VAZIO], depois: [sm.curativo, sm.garrafa, rio.cobertor].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'curativo', rotulo: 'Curativo', arte: sm.curativo, fundo: MENTA },
      { id: 'garrafa', rotulo: 'Garrafa', arte: sm.garrafa, fundo: LIMAO },
      { id: 'cobertor', rotulo: 'Cobertor', arte: rio.cobertor, fundo: CEU, certa: true },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Assopre o dodói!' },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem passou primeiro?',
    // na ordem em que passam: o de chapéu (esquerda), o de capa (direita) e o burrinho (meio)
    mostrar: { modo: 'aparece', itens: tres([[sm.homemChapeu, 720], [sm.homemCapa, 1420], [sm.burrinho, 1070]]) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [sm.homemChapeu, sm.homemCapa, sm.burrinho].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'chapeu', rotulo: 'O de chapéu', arte: sm.homemChapeu, fundo: LILAS, certa: true },
      { id: 'burrinho', rotulo: 'Burrinho', arte: sm.burrinho, fundo: CEU },
      { id: 'capa', rotulo: 'O de capa', arte: sm.homemCapa, fundo: PESSEGO },
    ],
  },
  { n: 15, tipo: 'falta2', texto: 'O que falta no joelho?', opcoes: [{ id: 'curativo', rotulo: 'Curativo', certa: true }, { id: 'chapeu', rotulo: 'Chapéu' }] },
];
