'use strict';
/**
 * Vídeo 39 — os Meios de Transporte: os doze desafios, com o tipo de cada um
 * e as opções na ordem em que aparecem na tela (esquerda, meio, direita).
 * `n` é o número de dentro; a posição no vídeo está em `roteiro.ordem`.
 */
const tr = require('../art/transportes');

const MENTA = '#CFF1E0';
const ROSA = '#FFD9E4';
const CEU = '#CFE6FF';
const LIMAO = '#FFF1B8';
const LILAS = '#E4DAFB';
const PESSEGO = '#FFE0C7';
const VAZIO = { vazio: true };
const tres = (artes, s = 0.34) => artes.map(([arte, x]) => ({ arte, x, y: 560, s }));

module.exports = [
  { n: 1, tipo: 'achar', texto: 'Cadê o balão?' },
  { n: 2, tipo: 'contar', texto: 'Conte as rodas!' },
  {
    n: 3,
    tipo: 'escolher',
    texto: 'O sinal ficou vermelho!',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'para', rotulo: 'Para', arte: tr.cardPara, fundo: LIMAO, certa: true },
      { id: 'corre', rotulo: 'Corre', arte: tr.cardCorre, fundo: MENTA },
      { id: 'voa', rotulo: 'Voa', arte: tr.cardVoa, fundo: LILAS },
    ],
  },
  {
    n: 4,
    tipo: 'sombra',
    texto: 'De quem é a sombra?',
    opcoes: [
      { id: 'aviao', rotulo: 'Avião', arte: tr.aviao, fundo: LIMAO },
      { id: 'helicoptero', rotulo: 'Helicóptero', arte: tr.helicoptero, fundo: MENTA, certa: true },
      { id: 'balao', rotulo: 'Balão', arte: tr.balao, fundo: ROSA },
    ],
  },
  { n: 6, tipo: 'comparar', texto: 'Qual é o maior?' },
  { n: 7, tipo: 'diferente', texto: 'Qual não tem roda?' },
  {
    n: 8,
    tipo: 'sequencia',
    texto: 'O que vem agora?',
    primeiraOpcao: 2,
    opcoes: [
      { id: 'azul', rotulo: 'Vagão azul', arte: tr.vagaoAzul, fundo: LIMAO },
      { id: 'vermelho', rotulo: 'Vagão vermelho', arte: tr.vagaoVermelho, fundo: MENTA, certa: true },
      { id: 'verde', rotulo: 'Vagão verde', arte: tr.vagaoVerde, fundo: LILAS },
    ],
  },
  {
    n: 9,
    tipo: 'intruso',
    texto: 'Quem não voa?',
    opcoes: [
      { id: 'aviao', rotulo: 'Avião', arte: tr.aviao, fundo: CEU },
      { id: 'trem', rotulo: 'Trem', arte: tr.trem, fundo: LIMAO, certa: true },
      { id: 'balao', rotulo: 'Balão', arte: tr.balao, fundo: ROSA },
    ],
  },
  {
    n: 11,
    tipo: 'escolher',
    texto: 'Por onde anda o trem?',
    opcoes: [
      { id: 'agua', rotulo: 'Na água', arte: tr.cardAgua, fundo: LILAS },
      { id: 'trilho', rotulo: 'No trilho', arte: tr.cardTrilho, fundo: LIMAO, certa: true },
      { id: 'ceu', rotulo: 'No céu', arte: tr.cardCeu, fundo: PESSEGO },
    ],
  },
  {
    n: 12,
    tipo: 'sumiu',
    texto: 'Quem foi embora?',
    mostrar: { modo: 'sumiu', falta: 1, itens: tres([[tr.barco, 720], [tr.navio, 1070], [tr.bote, 1420]]) },
    lembrete: { antes: [{ arte: tr.barco }, VAZIO, { arte: tr.bote }], depois: [tr.barco, tr.navio, tr.bote].map((arte) => ({ arte })) },
    primeiraOpcao: 2,
    opcoes: [
      { id: 'barco', rotulo: 'Barco', arte: tr.barco, fundo: LIMAO },
      { id: 'navio', rotulo: 'Navio', arte: tr.navio, fundo: ROSA, certa: true },
      { id: 'bote', rotulo: 'Bote', arte: tr.bote, fundo: LILAS },
    ],
  },
  { n: 13, tipo: 'corpo', texto: 'Voe como o avião!' },
  {
    n: 14,
    tipo: 'aparece',
    texto: 'Quem chegou primeiro?',
    // na ordem em que chegam: a bicicleta (esquerda), o ônibus (direita) e o carro (meio)
    mostrar: { modo: 'aparece', itens: tres([[tr.bicicleta, 720], [tr.onibus, 1420], [tr.carro, 1070]]) },
    lembrete: { antes: [VAZIO, VAZIO, VAZIO], depois: [tr.bicicleta, tr.onibus, tr.carro].map((arte, i) => ({ arte, num: i + 1 })) },
    opcoes: [
      { id: 'bicicleta', rotulo: 'Bicicleta', arte: tr.bicicleta, fundo: MENTA, certa: true },
      { id: 'carro', rotulo: 'Carro', arte: tr.carro, fundo: CEU },
      { id: 'onibus', rotulo: 'Ônibus', arte: tr.onibus, fundo: LILAS },
    ],
  },
];
