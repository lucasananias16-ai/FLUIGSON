'use strict';
/**
 * Vídeo 25 — Quiz de Natal: as Luzes de Natal. Texto exato da locução,
 * conforme v25-natal-luzes/01-narrativa.md. As opções são faladas na ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 1: 1, 2: 2, 9: 3, 3: 4, 7: 5, 10: 6, 5: 7, 8: 8, 4: 9, 11: 10, 6: 11, 12: 12 },
  desafios: {
    1: { pergunta: 'Ih! Qual luz apagou? A vermelha... ou a azul?', perguntaVoz: 'Ih, qual luz apagou?!... A vermelha... ou a azul?!', resposta: 'A azul! Acende, luzinha!' },
    2: { pergunta: 'Quantas luzes acesas? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco... seis... sete!', resposta: 'Sete luzes! Que árvore brilhante!' },
    3: { pergunta: 'Qual enfeite é um triângulo? A bola... o pinheirinho... ou a estrela?', resposta: 'O pinheirinho! Três pontinhas: é um triângulo!' },
    4: { pergunta: 'De quem é essa sombra? Do presente... da árvore de Natal... ou do sino?', resposta: 'Da árvore de Natal! Olha as pontinhas dela!' },
    5: { pergunta: 'O presente está sem uma coisa! O que será? A roda... o laço... ou a asa?', perguntaVoz: 'O presente está sem uma coisa!!... O que será?!... A roda... o laço... ou a asa?!', resposta: 'O laço! Agora sim, que presentão!' },
    6: { pergunta: 'Qual estrela é a menor? A da esquerda... ou a da direita?', resposta: 'A da direita! Pequenina e brilhante!' },
    7: { pergunta: 'Um destes enfeites é diferente! Qual é?', resposta: 'O quadrado! Os outros são redondinhos!' },
    8: {
      pergunta: 'Olha a fila de enfeites! O que vem depois? O triângulo... a estrela... ou o círculo?',
      perguntaVoz: 'Olha a fila de enfeites!!... O que vem depois?!... O triângulo... a estrela... ou o círculo?!',
      resposta: 'O triângulo! Círculo, triângulo, círculo, triângulo!',
    },
    9: { pergunta: 'Qual destes não é enfeite de Natal? A bola... o peixe... ou o sino?', resposta: 'O peixe! Ha ha! Ele quer é água!' },
    10: {
      mostrar: 'Olhe bem onde a luzinha está.',
      pergunta: 'As cartas rodopiaram! Onde ela foi parar? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas rodopiaram!!... Onde ela foi parar?!... No um... no dois... ou no três?!',
      resposta: 'No número um! Peguei a luzinha!',
    },
    11: { pergunta: 'De que cor é a neve? Branca... rosa... ou preta?', resposta: 'Branca! Branquinha como a Tuti!' },
    12: {
      mostrar: 'Olhe bem os três enfeites!',
      pergunta: 'Piscou, sumiu! Qual enfeite saiu daqui? O pirulito... a meia... ou a estrela?',
      perguntaVoz: 'Piscou, sumiu!!... Qual enfeite saiu daqui?!... O pirulito... a meia... ou a estrela?!',
      resposta: 'A estrela! Foi lá pro topo da árvore!',
    },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Boa! Tem mais onze. Bora?',
    formas: 'Quanta cor! Agora vamos brincar com as formas!',
    metade: 'Metade da árvore já brilha! Continua comigo!',
    ultimo: 'Agora o final! Não pisca, hein?',
    encerramento: 'Uhuu! A árvore acendeu inteirinha! Você já sabe as cores e as formas. Feliz Natal! Te espero no próximo!',
  },
};
