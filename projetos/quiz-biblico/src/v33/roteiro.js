'use strict';
/**
 * Vídeo 33 — Quiz Bíblico: os Cinco Pães e os Dois Peixinhos. Texto exato da
 * locução, conforme v33-biblico-paes-e-peixes/01-narrativa.md. As opções são
 * faladas na ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 *
 * Estratégia de 09/12/2026: este é o vídeo de teste dos 8 desafios em cerca
 * de 4 minutos (`total`). O cronômetro é o de sempre.
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  total: 8,
  cortes: {},
  ordem: { 15: 1, 2: 2, 7: 3, 1: 4, 13: 5, 10: 6, 11: 7, 9: 8 },
  desafios: {
    1: { pergunta: 'Ih! Um peixinho pulou da cesta! Cadê ele?', resposta: 'Achou! Atrás da pedra! Peixinho fujão!' },
    2: { pergunta: 'Quantos pães o menino trouxe? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco!', resposta: 'Cinco pães! E dois peixinhos!' },
    7: { pergunta: 'Um destes cestos é diferente! Qual é?', resposta: 'O vazio! Cadê o pão dele?' },
    9: { pergunta: 'O que não tinha no lanche do menino? O pão... a pizza... ou o peixe?', resposta: 'A pizza! Ha ha! Mas sobrou pão em doze cestos!' },
    10: {
      mostrar: 'Olhe bem onde está o peixinho.',
      pergunta: 'As cartas trocaram de casa! Onde ele ficou? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas trocaram de casa!!... Onde ele ficou?!... No um... no dois... ou no três?!',
      resposta: 'No número um! Peixinho esperto!',
    },
    11: { pergunta: 'Quem dividiu o lanche com todo mundo? O rei... o menino... ou o pescador?', resposta: 'O menino! Ele deu tudo o que tinha!' },
    13: {
      pergunta: 'Jesus agradeceu pelo lanche. Bate palmas pra agradecer também!',
      contagem: 'Um... dois... três!',
      resposta: 'Obrigado! Agora tem pra todo mundo!',
    },
    15: { pergunta: 'Hum! O que tem na cestinha? O pão... ou a bola?', perguntaVoz: 'Hum, o que tem na cestinha?!... O pão... ou a bola?!', resposta: 'O pão! Que cheirinho bom!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'O menino vai dividir. Vem ver!',
    ultimo: 'Agora o último! Todo mundo comeu?',
    encerramento: 'Uhuu! O menino dividiu, e Jesus fez dar pra todo mundo! Dividir é uma delícia! Agora vem achar o Zaqueu lá na árvore!',
  },
};
