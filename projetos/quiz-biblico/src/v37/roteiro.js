'use strict';
/**
 * Vídeo 37 — Quiz Bíblico: o Bom Samaritano. Texto exato da locução, conforme
 * v37-biblico-bom-samaritano/01-narrativa.md. As opções são faladas na ordem
 * da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela). `calmo` (o nome vem do Vídeo 34) são
 * os desafios que acontecem na pousada, de tardinha; os outros são na estrada.
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 15: 1, 6: 2, 14: 3, 3: 4, 9: 5, 4: 6, 13: 7, 1: 8, 12: 9, 2: 10, 11: 11, 10: 12 },
  calmo: [2, 11, 10],
  desafios: {
    1: { pergunta: 'O burrinho foi comer capim! Cadê ele?', resposta: 'Achou! Atrás da árvore! Burrinho comilão!' },
    2: { pergunta: 'Chegaram na pousada! Quantas estrelas no céu? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco... seis!', resposta: 'Seis estrelas! Boa noite, moço!' },
    3: { pergunta: 'Quem parou pra ajudar? O rei... o moço do burrinho... ou o gato?', resposta: 'O moço do burrinho! Ele tem bom coração!' },
    4: { pergunta: 'De quem é essa sombra na estrada? Do camelo... do burrinho... ou da galinha?', resposta: 'Do burrinho! Olha as orelhonas!' },
    6: { pergunta: 'Ele tropeçou numa pedra! Qual é a maior? A da esquerda... ou a da direita?', perguntaVoz: 'Ele tropeçou numa pedra, qual é a maior?!... A da esquerda... ou a da direita?!', resposta: 'A da direita! Que pedrona!' },
    9: { pergunta: 'O que não cuida do dodói? O curativo... a água... ou o tambor?', resposta: 'O tambor! Ha ha! Ele só faz barulho!' },
    10: {
      mostrar: 'Olhe bem onde está o coração.',
      pergunta: 'As cartas deram um pulo! Onde ele ficou? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas deram um pulo!!... Onde ele ficou?!... No um... no dois... ou no três?!',
      resposta: 'No número dois! Coração de ouro!',
    },
    11: { pergunta: 'O que Jesus pediu pra gente fazer? Correr... ajudar... ou dormir?', resposta: 'Ajudar! Igual ao moço do burrinho!' },
    12: {
      mostrar: 'Olhe bem o que ele levou pra cuidar!',
      pergunta: 'Sumiu um! Qual foi? O curativo... a garrafa... ou o cobertor?',
      perguntaVoz: 'Sumiu um!!... Qual foi?!... O curativo... a garrafa... ou o cobertor?!',
      resposta: 'O cobertor! Já está cobrindo o moço!',
    },
    13: { pergunta: 'Ajuda a cuidar! Assopra o dodói bem devagar!', contagem: 'Fuu... fuu... fuu!', resposta: 'Passou! Seu sopro é mágico!' },
    14: { mostrar: 'Olha quem passa pela estrada, um de cada vez!', pergunta: 'Quem passou primeiro? O de chapéu... o burrinho... ou o de capa?', resposta: 'O de chapéu! E ele nem parou...' },
    15: { pergunta: 'Ai, ai! O joelho dele dói! O que falta? O curativo... ou o chapéu?', perguntaVoz: 'Ai, ai, o joelho dele dói! O que falta?!... O curativo... ou o chapéu?!', resposta: 'O curativo! Já, já passa!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Mas quem vai cuidar dele? Vem ver!',
    parou: 'Ele parou, desceu e foi cuidar!',
    metade: 'Ele pôs o moço no burrinho. Upa!',
    ultimo: 'Agora o último! Guarda no coração!',
    encerramento: 'Uhuu! Ele parou, cuidou e levou pra descansar! Quem ajuda tem um coração bonito. Agora vem contar as cores da túnica do José!',
  },
};
