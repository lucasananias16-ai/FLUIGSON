'use strict';
/**
 * Vídeo 26 — Quiz Bíblico: o Bebê Moisés no Cestinho. Texto exato da locução,
 * conforme v26-biblico-moises/01-narrativa.md. As opções são faladas na ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 15: 1, 6: 2, 14: 3, 16: 4, 7: 5, 2: 6, 4: 7, 9: 8, 5: 9, 10: 10, 11: 11, 1: 12 },
  desafios: {
    1: { pergunta: 'A irmã do bebê ficou escondida, vigiando! Cadê a Miriã?', resposta: 'Achou! Ela cuidou do irmãozinho o tempo todo!' },
    2: { pergunta: 'Quantos patinhos nadam atrás do cestinho? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco... seis!', resposta: 'Seis patinhos! Quá, quá, quá!' },
    4: { pergunta: 'De quem é essa sombra na água? Da tartaruga... do pato... ou do peixe?', resposta: 'Do pato! Olha o biquinho dele!' },
    5: { pergunta: 'O bebê está com frio! O que falta no cestinho? A coroa... o cobertor... ou o tambor?', perguntaVoz: 'O bebê está com frio!!... O que falta no cestinho?!... A coroa... o cobertor... ou o tambor?!', resposta: 'O cobertor! Agora ele dorme quentinho!' },
    6: { pergunta: 'Qual peixinho é o maior? O da esquerda... ou o da direita?', resposta: 'O da direita! Que peixão!' },
    7: { pergunta: 'Um destes bichinhos é diferente! Qual é?', resposta: 'O sapinho! Os outros são patinhos!' },
    9: { pergunta: 'Quem não nada no rio? O peixe... a girafa... ou o pato?', resposta: 'A girafa! Ha ha! O pescoção ia ficar de fora!' },
    10: {
      mostrar: 'Olhe bem onde o bebê está.',
      pergunta: 'As cartas deram a volta! Onde ele ficou? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas deram a volta!!... Onde ele ficou?!... No um... no dois... ou no três?!',
      resposta: 'No número dois! Achei você, bebê!',
    },
    11: { pergunta: 'Quem achou o cestinho no rio? A princesa... o pastor... ou o rei?', resposta: 'A princesa! Ela cuidou do bebê com carinho!' },
    14: { mostrar: 'Olha quem vem ver o bebê, um de cada vez!', pergunta: 'Quem chegou primeiro? A borboleta... o sapo... ou a pata?', resposta: 'O sapo! Chegou pulando!' },
    15: { pergunta: 'Psiu! Quem está no cestinho? O bebê... ou o patinho?', perguntaVoz: 'Psiu, quem está no cestinho?!... O bebê... ou o patinho?!', resposta: 'O bebê! Oi, bebê Moisés!' },
    16: {
      pergunta: 'O cestinho saiu voando pelo céu! É verdade... ou é brincadeira?',
      perguntaVoz: 'O cestinho saiu voando pelo céu!!... É verdade?!... Ou é brincadeira?!',
      resposta: 'Brincadeira! Ha ha! Ele ficou foi balançando na água!',
    },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Vem cuidar dele comigo!',
    rio: 'O rio vai levando o cestinho. Segue ele!',
    metade: 'Meio caminho no rio! O bebê está sorrindo!',
    ultimo: 'Chegou o último! Quem ficou de olho no bebê?',
    encerramento: 'Uhuu! A irmã vigiou e a princesa cuidou do bebê Moisés! Deus não tirou os olhos dele. E não tira os olhos de você! Tchau, tchau!',
  },
};
