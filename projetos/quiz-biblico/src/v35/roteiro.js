'use strict';
/**
 * Vídeo 35 — Aprendendo com a Tuti: os Bichos da Fazenda. Texto exato da
 * locução, conforme v35-fazenda/01-narrativa.md. As opções são faladas na
 * ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 *
 * Estratégia de 09/12/2026: segundo vídeo de teste dos 8 desafios (`total`).
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  total: 8,
  cortes: {},
  ordem: { 15: 1, 6: 2, 3: 3, 2: 4, 13: 5, 8: 6, 1: 7, 16: 8 },
  desafios: {
    1: { pergunta: 'O pintinho foi brincar de esconder! Cadê ele?', resposta: 'Achou! Atrás do feno! Piu, piu!' },
    2: { pergunta: 'Quantos ovos no ninho? Conta comigo!', contagem: 'Um... dois... três... quatro!', resposta: 'Quatro ovos! A galinha caprichou!' },
    3: { pergunta: 'Quem dá o leite? O cachorro... a vaca... ou o pato?', resposta: 'A vaca! Muuu! Que leite gostoso!' },
    6: { pergunta: 'Quem é o maior? O da esquerda... ou o da direita?', resposta: 'O da esquerda! Que cavalão!' },
    8: {
      pergunta: 'Que filinha! O que vem agora? O ovo... o pintinho... ou o porquinho?',
      perguntaVoz: 'Que filinha!!... O que vem agora?!... O ovo... o pintinho... ou o porquinho?!',
      resposta: 'O pintinho! Ovo, pintinho, ovo, pintinho!',
    },
    13: { pergunta: 'Bate as asas igual à galinha!', contagem: 'Có... có... có!', resposta: 'Voou! Quase que você botou um ovo!' },
    15: { pergunta: 'Olha o rabinho! De quem é? Do porquinho... ou do cavalo?', perguntaVoz: 'Olha o rabinho, de quem é?!... Do porquinho... ou do cavalo?!', resposta: 'Do porquinho! Oinc, oinc!' },
    16: {
      pergunta: 'A vaca sabe voar! É verdade... ou é brincadeira?',
      perguntaVoz: 'A vaca sabe voar!!... É verdade?!... Ou é brincadeira?!',
      resposta: 'Brincadeira! Ha ha! A vaca gosta é de pastar!',
    },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'A fazenda acordou. Vem ver os bichos!',
    ultimo: 'Chegou o último! Prepara a risada!',
    encerramento: 'Uhuu! Você conhece todos os bichos da fazenda! O porquinho, a vaca, o cavalo e a galinha. Agora vem ver as estações do ano!',
  },
};
