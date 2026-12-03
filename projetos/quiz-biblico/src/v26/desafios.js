'use strict';
/**
 * Vídeo 26 — o Bebê Moisés no Cestinho: os doze desafios, com o tipo de cada
 * um e as opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const rio = require('../art/rio');
const mar = require('../art/mar');
const dn = require('../art/daniel');
const cr = require('../art/criacao');
const animais = require('../art/animais');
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
const peixe = () => mar.peixinho('#FF8A3A');
const flor = () => cr.flor('#FF8FB1');

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê a Miriã?' },
  { n: 2, tipo: 'contar', texto: 'Conte os patinhos!' },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'tartaruga', rotulo: 'Tartaruga', arte: rio.tartaruga, fundo: LIMAO },
      { id: 'pato', rotulo: 'Pato', arte: rio.patinho, fundo: CEU, certa: true },
      { id: 'peixe', rotulo: 'Peixe', arte: peixe, fundo: MENTA },
    ],
  },
  {
    n: 5,
    tipo: 'falta',
    texto: 'O que está faltando?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'coroa', rotulo: 'Coroa', arte: dn.coroa, fundo: LILAS },
      { id: 'cobertor', rotulo: 'Cobertor', arte: rio.cobertor, fundo: LIMAO, certa: true },
      { id: 'tambor', rotulo: 'Tambor', arte: objetos.tambor, fundo: CEU },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual é o maior?' },
  { n: 7, tipo: 'diferente', texto: 'Qual é o diferente?' },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'Quem não nada no rio?',
    opcoes: [
      { id: 'peixe', rotulo: 'Peixe', arte: peixe, fundo: CEU },
      { id: 'girafa', rotulo: 'Girafa', arte: animais.girafa, fundo: LIMAO, certa: true },
      { id: 'pato', rotulo: 'Pato', arte: rio.patinho, fundo: MENTA },
    ],
  },
  {
    n: 10,
    tipo: 'memoria',
    texto: 'Onde está o bebê?',
    // ordem inicial; trocas (de lugar): [0,2] leva o bebê para a direita; [2,1] o traz para o meio ("número dois")
    opcoes: [
      { id: 'bebe', rotulo: 'Bebê', arte: rio.cestoComBebe, fundo: CEU, certa: true },
      { id: 'flor', rotulo: 'Flor', arte: flor, fundo: MENTA },
      { id: 'pato', rotulo: 'Pato', arte: rio.patinho, fundo: LIMAO },
    ],
    trocas: [
      [0, 2],
      [2, 1],
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'Quem achou o cestinho?',
    opcoes: [
      { id: 'princesa', rotulo: 'Princesa', arte: rio.princesa, fundo: ROSA, certa: true },
      { id: 'pastor', rotulo: 'Pastor', arte: () => pessoas.daviPastor(), fundo: MENTA },
      { id: 'rei', rotulo: 'Rei', arte: dn.rei, fundo: LILAS },
    ],
  },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: o sapo (meio), a borboleta (esquerda) e a pata (direita)
    mostrar: { modo: 'aparece', itens: tres([[rio.sapo, 1070], [rio.borboleta, 720], [rio.pata, 1420]], 0.34) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [rio.sapo, rio.borboleta, rio.pata].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'borboleta', rotulo: 'Borboleta', arte: rio.borboleta, fundo: LILAS },
      { id: 'sapo', rotulo: 'Sapo', arte: rio.sapo, fundo: LIMAO, certa: true },
      { id: 'pata', rotulo: 'Pata', arte: rio.pata, fundo: CEU },
    ],
  },
  { n: 15, tipo: 'quem', texto: 'Quem está no cestinho?', opcoes: [{ id: 'bebe', rotulo: 'Bebê', certa: true }, { id: 'patinho', rotulo: 'Patinho' }] },
  { n: 16, tipo: 'verdade', texto: 'Verdade ou brincadeira?', opcoes: [{ id: 'verdade', rotulo: 'Verdade' }, { id: 'brincadeira', rotulo: 'Brincadeira', certa: true }] },
];
