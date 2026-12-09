'use strict';
/**
 * Vídeo 34 — Quiz Bíblico: Jesus Acalma a Tempestade. Texto exato da locução,
 * conforme v34-biblico-tempestade/01-narrativa.md. As opções são faladas na
 * ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 *
 * Estratégia de 09/12/2026: segundo vídeo de teste do cronômetro de 7 s nos
 * desafios 3 a 6 (`contagemRapida`). `calmo` são os desafios (número de
 * dentro) que acontecem depois que o mar acalmou.
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  contagemRapida: 7,
  cortes: {},
  ordem: { 6: 1, 2: 2, 3: 3, 4: 4, 9: 5, 13: 6, 12: 7, 8: 8, 1: 9, 14: 10, 11: 11, 5: 12 },
  calmo: [1, 14, 11, 5],
  desafios: {
    1: { pergunta: 'O remo caiu na água! Cadê ele?', resposta: 'Achou! Pertinho da pedra!' },
    2: { pergunta: 'Quantos raios no céu? Conta comigo!', contagem: 'Um... dois... três!', resposta: 'Três raios! Cabrum!' },
    3: { pergunta: 'Quem está dormindo no barco? O urso... Jesus... ou o gato?', resposta: 'Jesus! Dormindo bem tranquilo!' },
    4: { pergunta: 'De quem é essa sombra na água? Da baleia... do polvo... ou da gaivota?', resposta: 'Do polvo! Olha quanto bracinho!' },
    5: {
      pergunta: 'A chuva passou! O que falta no céu? O guarda-chuva... a pipa... ou o arco-íris?',
      perguntaVoz: 'A chuva passou!!... O que falta no céu?!... O guarda-chuva... a pipa... ou o arco-íris?!',
      resposta: 'O arco-íris! Que céu mais lindo!',
    },
    6: { pergunta: 'Olha a onda! Qual é a maior? A da esquerda... ou a da direita?', perguntaVoz: 'Olha a onda, qual é a maior?!... A da esquerda... ou a da direita?!', resposta: 'A da direita! Que ondona!' },
    8: {
      pergunta: 'Que fila engraçada! O que vem agora? A nuvem... o raio... ou a gota?',
      perguntaVoz: 'Que fila engraçada!!... O que vem agora?!... A nuvem... o raio... ou a gota?!',
      resposta: 'A nuvem! Raio, nuvem, raio, nuvem!',
    },
    9: { pergunta: 'O que não vai no barco? A vela... o remo... ou a bicicleta?', resposta: 'A bicicleta! Ha ha! Ela não sabe nadar!' },
    11: { pergunta: 'Como o mar ficou quando Jesus falou? Bravo... calminho... ou congelado?', resposta: 'Calminho! Igual a um espelho!' },
    12: {
      mostrar: 'Olhe bem o que tem no barco!',
      pergunta: 'O vento levou um! Qual foi? O chapéu... a rede... ou o balde?',
      perguntaVoz: 'O vento levou um!!... Qual foi?!... O chapéu... a rede... ou o balde?!',
      resposta: 'O chapéu! Saiu voando!',
    },
    13: { pergunta: 'Balança igual ao barco!', contagem: 'Pra lá... pra cá... pra lá!', resposta: 'Ufa! Que balanço! Ninguém caiu!' },
    14: { mostrar: 'Olha quem apareceu depois da chuva, um de cada vez!', pergunta: 'Quem chegou primeiro? O sol... a gaivota... ou o peixinho?', resposta: 'A gaivota! Chegou voando baixinho!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'O barco balança! Segura firme!',
    vento: 'O vento está soprando forte! Fuuu!',
    metade: 'Os amigos chamaram: Jesus, acorda!',
    calma: 'Jesus falou: calma! E o mar ficou quietinho.',
    ultimo: 'Falta só um! Olha lá no céu!',
    encerramento: 'Uhuu! O vento parou e o mar dormiu! Com Jesus no barco, não precisa ter medo. Agora vem dividir o lanche com o menino dos cinco pães!',
  },
};
