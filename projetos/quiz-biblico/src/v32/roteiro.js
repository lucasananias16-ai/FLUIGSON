'use strict';
/**
 * Vídeo 32 — Quiz Bíblico: Zaqueu na Árvore. Texto exato da locução, conforme
 * v32-biblico-zaqueu/01-narrativa.md. As opções são faladas na ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 *
 * Estratégia de 09/12/2026: este é o vídeo de teste do cronômetro de 7 s nos
 * desafios 3 a 6 (`contagemRapida`); o desafio 7 é o de participação com o
 * corpo; a última fala chama outro vídeo pelo tema.
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  contagemRapida: 7,
  cortes: {},
  ordem: { 1: 1, 6: 2, 3: 3, 2: 4, 4: 5, 9: 6, 13: 7, 14: 8, 12: 9, 8: 10, 11: 11, 16: 12 },
  desafios: {
    1: { pergunta: 'Cadê o Zaqueu? Aponta pra ele!', resposta: 'Achou! Lá em cima da árvore!' },
    2: { pergunta: 'Quantos figos na árvore? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco... seis... sete!', resposta: 'Sete figos! Que árvore cheia!' },
    3: { pergunta: 'Quem vem passando pela cidade? O rei... Jesus... ou o pastor?', resposta: 'Jesus! Todo mundo quer ver!' },
    4: { pergunta: 'De quem é essa sombra no muro? Do cachorro... do gato... ou da galinha?', resposta: 'Do gato! Olha o rabinho comprido!' },
    6: { pergunta: 'Quem é o baixinho? O da esquerda... ou o da direita?', resposta: 'O da esquerda! É o Zaqueu!' },
    8: {
      pergunta: 'Olha a fila! O que vem agora? A moeda... o pão... ou o figo?',
      perguntaVoz: 'Olha a fila!!... O que vem agora?!... A moeda... o pão... ou o figo?!',
      resposta: 'A moeda! Pão, moeda, pão, moeda!',
    },
    9: { pergunta: 'O que não nasce na árvore? A folha... o figo... ou o chinelo?', resposta: 'O chinelo! Ha ha! Esse nasce é no pé!' },
    11: { pergunta: 'O que o Zaqueu fez com as moedas? Escondeu... dividiu com os amigos... ou jogou no rio?', resposta: 'Dividiu! Quem está feliz reparte!' },
    12: {
      mostrar: 'Olhe bem a mesa do Zaqueu!',
      pergunta: 'Piscou! O que saiu da mesa? O pão... a jarra... ou a uva?',
      perguntaVoz: 'Piscou!!... O que saiu da mesa?!... O pão... a jarra... ou a uva?!',
      resposta: 'A uva! Alguém já comeu!',
    },
    13: {
      pergunta: 'Sobe na árvore com o Zaqueu! Estica os bracinhos lá no alto!',
      contagem: 'Um... dois... três!',
      resposta: 'Subiu! Que alto! Dá pra ver tudo daqui!',
    },
    14: { mostrar: 'Olha quem vem ver Jesus, um de cada vez!', pergunta: 'Quem chegou primeiro? A menina... o cachorrinho... ou a vovó?', resposta: 'O cachorrinho! Chegou abanando o rabinho!' },
    16: {
      pergunta: 'Jesus foi na casa do Zaqueu, e ele ficou emburrado! É verdade... ou é brincadeira?',
      perguntaVoz: 'Jesus foi na casa do Zaqueu, e ele ficou emburrado!!... É verdade?!... Ou é brincadeira?!',
      resposta: 'Brincadeira! Ele ficou foi feliz da vida!',
    },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Ele quer ver Jesus. Vem!',
    agora: 'Tem gente demais na frente! E agora?',
    metade: 'Jesus parou bem embaixo da árvore!',
    ultimo: 'Só falta um! Esse é pra rir!',
    encerramento: 'Uhuu! Jesus viu o Zaqueu lá no alto. E vê você também! Agora vem procurar a ovelhinha perdida!',
  },
};
