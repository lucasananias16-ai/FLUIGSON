'use strict';
/**
 * Vídeo 36 — José e a Túnica Colorida: os doze desafios, com o tipo de cada
 * um e as opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const js = require('../art/jose');
const dn = require('../art/daniel');
const pessoas = require('../art/pessoas');
const animais = require('../art/animais');
const objetos = require('../art/objetos');
const reis = require('../art/reis');
const z = require('../art/zaqueu');
const { G } = require('../kit');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.34) => artes.map(([arte, x]) => ({ arte, x, y: 590, s }));
const piramide = () => js.piramide(500, 860, 760);
const palmeira = () => G('translate(500,880) scale(1.5)', reis.palmeira(0, 0, 1));

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o José?' },
  { n: 2, tipo: 'contar', texto: 'Conte as cores!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'Quem deu a túnica?',
    opcoes: [
      { id: 'rei', rotulo: 'Rei', arte: dn.rei, fundo: LILAS },
      { id: 'papai', rotulo: 'Papai', arte: js.papai, fundo: LIMAO, certa: true },
      { id: 'pescador', rotulo: 'Pescador', arte: () => pessoas.pescador(), fundo: PESSEGO },
    ],
  },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'rei', rotulo: 'Rei', arte: dn.rei, fundo: LILAS },
      { id: 'camelo', rotulo: 'Camelo', arte: animais.camelo, fundo: MENTA },
      { id: 'papai', rotulo: 'Papai', arte: js.papai, fundo: LIMAO, certa: true },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual é o menor?' },
  { n: 7, tipo: 'diferente', texto: 'Qual é a diferente?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem agora?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'trigo', rotulo: 'Trigo', arte: js.trigo, fundo: CEU },
      { id: 'estrela', rotulo: 'Estrela', arte: objetos.estrela, fundo: LILAS, certa: true },
      { id: 'lua', rotulo: 'Lua', arte: objetos.lua, fundo: MENTA },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'O que não tem no deserto?',
    opcoes: [
      { id: 'piramide', rotulo: 'Pirâmide', arte: piramide, fundo: CEU },
      { id: 'camelo', rotulo: 'Camelo', arte: animais.camelo, fundo: ROSA },
      { id: 'pinguim', rotulo: 'Pinguim', arte: animais.pinguim, fundo: LIMAO, certa: true },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está o saco de trigo?',
    // ordem inicial: camelo, saco, palmeira; [1,2] leva o saco para a direita ("número três") e [0,1] só mexe nos outros
    opcoes: [
      { id: 'camelo', rotulo: 'Camelo', arte: animais.camelo, fundo: ROSA },
      { id: 'saco', rotulo: 'Saco de trigo', arte: js.saco, fundo: LIMAO, certa: true },
      { id: 'palmeira', rotulo: 'Palmeira', arte: palmeira, fundo: CEU },
    ],
    trocas: [
      [1, 2],
      [0, 1],
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'O que o José deu?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'pedras', rotulo: 'Pedras', arte: dn.pedra, fundo: LILAS },
      { id: 'trigo', rotulo: 'Trigo', arte: js.saco, fundo: LIMAO, certa: true },
      { id: 'sapatos', rotulo: 'Sapatos', arte: z.chinelo, fundo: CEU },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Levante bem alto!' },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: o burrinho (meio), o camelo (esquerda) e o irmão (direita)
    mostrar: { modo: 'aparece', itens: tres([[js.burrinho, 1070], [animais.camelo, 720], [js.irmao, 1420]]) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [js.burrinho, animais.camelo, js.irmao].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'camelo', rotulo: 'Camelo', arte: animais.camelo, fundo: ROSA },
      { id: 'burrinho', rotulo: 'Burrinho', arte: js.burrinho, fundo: LIMAO, certa: true },
      { id: 'irmao', rotulo: 'Irmão', arte: js.irmao, fundo: CEU },
    ],
  },
];
