'use strict';
/**
 * Vídeo 27 — Quiz de Natal: os Presentes de Natal. Texto exato da locução,
 * conforme v27-natal-presentes/01-narrativa.md. As opções são faladas na ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 1: 1, 7: 2, 2: 3, 3: 4, 6: 5, 9: 6, 8: 7, 12: 8, 13: 9, 5: 10, 11: 11, 10: 12 },
  desafios: {
    1: { pergunta: 'Opa! O que tem nesse presente? A bola... ou o trenzinho?', perguntaVoz: 'Opa, o que tem nesse presente?!... A bola... ou o trenzinho?!', resposta: 'A bola! Bem redondinha!' },
    2: { pergunta: 'Quantos presentes embaixo da árvore? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco!', resposta: 'Cinco presentes! Oba!' },
    3: { pergunta: 'Com o que a gente embrulha o presente? O papel colorido... a meia... ou o gorro?', resposta: 'O papel colorido! Fica uma surpresa!' },
    5: { pergunta: 'Xi! O carrinho não anda! O que falta nele? O chapéu... a roda... ou a estrela?', perguntaVoz: 'Xi, o carrinho não anda!!... O que falta nele?!... O chapéu... a roda... ou a estrela?!', resposta: 'A roda! Agora ele pode correr!' },
    6: { pergunta: 'Qual presente é o maior? O da esquerda... ou o da direita?', resposta: 'O da esquerda! Que caixona!' },
    7: { pergunta: 'Um destes presentes é diferente! Qual é?', resposta: 'O sem laço! Esqueceram o lacinho dele!' },
    8: {
      pergunta: 'Olha a fila! O que vem depois? O laço... a estrela... ou o presente?',
      perguntaVoz: 'Olha a fila!!... O que vem depois?!... O laço... a estrela... ou o presente?!',
      resposta: 'O laço! Presente, laço, presente, laço!',
    },
    9: { pergunta: 'O que a gente não dá de presente? A bola... a pedra... ou o pião?', resposta: 'A pedra! Ha ha! Ninguém pede pedra de Natal!' },
    10: {
      mostrar: 'Olhe bem onde está o presente da Tuti.',
      pergunta: 'As cartas embaralharam! Onde ele ficou? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas embaralharam!!... Onde ele ficou?!... No um... no dois... ou no três?!',
      resposta: 'No número três! Meu presente!',
    },
    11: { pergunta: 'Quem entrega os presentes na noite de Natal? O Papai Noel... o padeiro... ou o pescador?', resposta: 'O Papai Noel! Ho, ho, ho!' },
    12: {
      mostrar: 'Olhe bem os três brinquedos!',
      pergunta: 'Um deles foi embora! Qual foi? O pião... o tambor... ou o barquinho?',
      perguntaVoz: 'Um deles foi embora!!... Qual foi?!... O pião... o tambor... ou o barquinho?!',
      resposta: 'O pião! Saiu rodando por aí!',
    },
    13: { mostrar: 'Olha os brinquedos chegando, um de cada vez!', pergunta: 'Quem chegou primeiro? A boneca... o trenzinho... ou a bola?', resposta: 'O trenzinho! Chegou apitando!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Tem mais presente pra abrir. Vem!',
    caixas: 'Quanta caixa! Vamos ver as maiores?',
    metade: 'Já abrimos metade! Tem mais surpresa!',
    ultimo: 'Falta um presente... e ele é meu!',
    encerramento: 'Uhuu! Abrimos todos os presentes! O melhor presente é brincar junto com você. Feliz Natal! Um beijo da Tuti!',
  },
};
