'use strict';
/**
 * Vídeo 38 — Quiz Bíblico: a Rainha Ester. Texto exato da locução, conforme
 * v38-biblico-rainha-ester/01-narrativa.md. As opções são faladas na ordem da
 * tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela). O vídeo inteiro é no palácio, então
 * `calmo` (a chave de cenário dos Vídeos 34, 36 e 37) fica vazio.
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 15: 1, 2: 2, 7: 3, 3: 4, 12: 5, 13: 6, 1: 7, 6: 8, 8: 9, 14: 10, 11: 11, 16: 12 },
  calmo: [],
  desafios: {
    1: { pergunta: 'O gatinho do palácio se escondeu! Cadê ele?', resposta: 'Achou! Atrás do trono! Gatinho sapeca!' },
    2: { pergunta: 'Quantas joias na coroa? Conta comigo!', contagem: 'Um... dois... três... quatro!', resposta: 'Quatro joias! Como brilha!' },
    3: { pergunta: 'Onde mora a rainha? Na tenda... no palácio... ou no barco?', resposta: 'No palácio! Que casa grandona!' },
    6: { pergunta: 'Qual cadeira é a maior? A da esquerda... ou a da direita?', resposta: 'A da esquerda! É o trono do rei!' },
    7: { pergunta: 'Uma destas taças é diferente! Qual é?', resposta: 'A vermelha! As outras são douradas!' },
    8: {
      pergunta: 'A mesa do jantar está pronta! O que vem agora? A taça... o bolo... ou o pão?',
      perguntaVoz: 'A mesa do jantar está pronta!!... O que vem agora?!... A taça... o bolo... ou o pão?!',
      resposta: 'O bolo! Taça, bolo, taça, bolo!',
    },
    11: { pergunta: 'O que a Ester pediu pro rei? Um cavalo... um bolo... ou cuidar do povo dela?', resposta: 'Cuidar do povo! E o rei disse sim!' },
    12: {
      mostrar: 'Olhe bem as joias da rainha!',
      pergunta: 'Sumiu uma! Qual foi? O colar... o anel... ou a coroa?',
      perguntaVoz: 'Sumiu uma!!... Qual foi?!... O colar... o anel... ou a coroa?!',
      resposta: 'O anel! Rolou pra debaixo do trono!',
    },
    13: { pergunta: 'Vamos cumprimentar a rainha!', contagem: 'Abaixa... e levanta! Abaixa... e levanta!', contagemVoz: 'Abaixa...!! e levanta!!... Abaixa...!! e levanta!', resposta: 'Que educado! A rainha sorriu pra você!' },
    14: { mostrar: 'Olha quem chega pro jantar, um de cada vez!', pergunta: 'Quem chegou primeiro? A rainha... o rei... ou o gatinho?', resposta: 'O rei! Ele estava com fome!' },
    15: { pergunta: 'Psiu! Quem está atrás da cortina? A rainha... ou o cavalo?', perguntaVoz: 'Psiu, quem está atrás da cortina?!... A rainha... ou o cavalo?!', resposta: 'A rainha! É a rainha Ester!' },
    16: {
      pergunta: 'A rainha Ester fugiu de medo! É verdade... ou é brincadeira?',
      perguntaVoz: 'A rainha Ester fugiu de medo!!... É verdade?!... Ou é brincadeira?!',
      resposta: 'Brincadeira! Ela teve foi muita coragem!',
    },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Ela é muito corajosa. Vem conhecer!',
    perigo: 'Ih! O povo da Ester ficou em perigo!',
    metade: 'A Ester respirou fundo e foi falar com o rei!',
    ultimo: 'Só falta um! Esse é pra pensar!',
    encerramento: 'Uhuu! A Ester teve coragem e todo mundo ficou a salvo! Coragem é fazer o certo, mesmo com medo. Agora vem cuidar do dodói com o bom samaritano!',
  },
};
