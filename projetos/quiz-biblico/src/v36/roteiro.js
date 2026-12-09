'use strict';
/**
 * Vídeo 36 — Quiz Bíblico: José e a Túnica Colorida. Texto exato da locução,
 * conforme v36-biblico-jose/01-narrativa.md. As opções são faladas na ordem
 * da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela). `calmo` (o nome vem do Vídeo 34) são
 * os desafios que acontecem no Egito; os outros são na casa do José.
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 2: 1, 7: 2, 3: 3, 8: 4, 1: 5, 9: 6, 13: 7, 10: 8, 14: 9, 6: 10, 11: 11, 4: 12 },
  calmo: [1, 9, 13, 10, 14, 6, 11, 4],
  desafios: {
    1: { pergunta: 'Chegamos no Egito! Cadê o José?', resposta: 'Achou! Atrás da palmeira!' },
    2: { pergunta: 'Quantas cores na túnica? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco!', resposta: 'Cinco cores! Que túnica linda!' },
    3: { pergunta: 'Quem deu a túnica pro José? O rei... o papai... ou o pescador?', resposta: 'O papai! Ele amava muito o José!' },
    4: { pergunta: 'De quem é essa sombra? Do rei... do camelo... ou do papai?', resposta: 'Do papai! A família ficou juntinha de novo!' },
    6: { pergunta: 'Qual saco de trigo é o menor? O da esquerda... ou o da direita?', resposta: 'O da direita! Um saquinho!' },
    7: { pergunta: 'Uma destas túnicas é diferente! Qual é?', resposta: 'A colorida! É a do José!' },
    8: {
      pergunta: 'O José sonhou! O que vem agora? O trigo... a estrela... ou a lua?',
      perguntaVoz: 'O José sonhou!!... O que vem agora?!... O trigo... a estrela... ou a lua?!',
      resposta: 'A estrela! Trigo, estrela, trigo, estrela!',
    },
    9: { pergunta: 'O que não tem no deserto? A pirâmide... o camelo... ou o pinguim?', resposta: 'O pinguim! Ha ha! Ele ia derreter de calor!' },
    10: {
      mostrar: 'Olhe bem onde está o saco de trigo.',
      pergunta: 'As cartas fizeram uma dança! Onde ele ficou? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas fizeram uma dança!!... Onde ele ficou?!... No um... no dois... ou no três?!',
      resposta: 'No número três! Olho de águia!',
    },
    11: {
      pergunta: 'Os irmãos chegaram com fome! O que o José deu pra eles? Pedras... trigo... ou sapatos?',
      perguntaVoz: 'Os irmãos chegaram com fome!!... O que o José deu pra eles?!... Pedras... trigo... ou sapatos?!',
      resposta: 'Trigo! E um abraço bem apertado!',
    },
    13: { pergunta: 'Ajuda o José! Levanta o saco de trigo bem alto!', contagem: 'Um... dois... três!', resposta: 'Ufa! Que força! Tá guardado!' },
    14: { mostrar: 'Olha quem vem chegando no Egito, um de cada vez!', pergunta: 'Quem chegou primeiro? O camelo... o burrinho... ou o irmão?', resposta: 'O burrinho! Devagar e sempre!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'É a túnica nova do José. Vem ver!',
    viagem: 'O José foi parar bem longe. Lá no Egito!',
    metade: 'O José guardou trigo pra todo mundo comer!',
    ultimo: 'Falta só um! Tem mais alguém chegando...',
    encerramento: 'Uhuu! O José perdoou os irmãos e abraçou o papai! Perdoar deixa o coração leve. Agora vem ver Jesus acalmar a tempestade!',
  },
};
