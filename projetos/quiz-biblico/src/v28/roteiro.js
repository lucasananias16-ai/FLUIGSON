'use strict';
/**
 * Vídeo 28 — Quiz de Natal: a Bandinha de Natal. Texto exato da locução,
 * conforme v28-natal-bandinha/01-narrativa.md. As opções são faladas na ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela).
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 14: 1, 2: 2, 8: 3, 7: 4, 1: 5, 4: 6, 12: 7, 6: 8, 9: 9, 13: 10, 10: 11, 15: 12 },
  desafios: {
    1: { pergunta: 'A flauta se escondeu! Cadê ela?', resposta: 'Achou! Estava atrás do tambor!' },
    2: { pergunta: 'Quantos sinos na bandinha? Conta comigo!', contagem: 'Um... dois... três... quatro!', resposta: 'Quatro sinos! Que som lindo!' },
    4: { pergunta: 'De quem é essa sombra? Do tambor... da harpa... ou da flauta?', resposta: 'Da harpa! Olha as cordinhas dela!' },
    6: { pergunta: 'Qual tambor é o menor? O da esquerda... ou o da direita?', resposta: 'O da direita! Um tamborzinho!' },
    7: { pergunta: 'Um destes instrumentos é diferente! Qual é?', resposta: 'A harpa! Os outros são tambores!' },
    8: {
      pergunta: 'Olha a fila da bandinha! O que vem depois? A flauta... o sino... ou o tambor?',
      perguntaVoz: 'Olha a fila da bandinha!!... O que vem depois?!... A flauta... o sino... ou o tambor?!',
      resposta: 'O tambor! Flauta, tambor, flauta, tambor!',
    },
    9: { pergunta: 'O que não faz música? A flauta... o sapato... ou o sino?', resposta: 'O sapato! Ha ha! Ele só faz toc, toc!' },
    10: {
      mostrar: 'Olhe bem onde a flauta está.',
      pergunta: 'As cartas deram um giro! Onde ela ficou? No um... no dois... ou no três?',
      perguntaVoz: 'As cartas deram um giro!!... Onde ela ficou?!... No um... no dois... ou no três?!',
      resposta: 'No número um! A flauta não escapa!',
    },
    12: {
      mostrar: 'Olhe bem os três instrumentos!',
      pergunta: 'Um saiu do palco! Qual foi? O sino... a flauta... ou o tambor?',
      perguntaVoz: 'Um saiu do palco!!... Qual foi?!... O sino... a flauta... ou o tambor?!',
      resposta: 'A flauta! Foi tomar um arzinho!',
    },
    13: { mostrar: 'Olha quem vem entrando no palco, um de cada vez!', pergunta: 'Quem chegou primeiro? A harpa... o tambor... ou o sino?', resposta: 'A harpa! Chegou bem devagarinho!' },
    14: { pergunta: 'Escuta! Que som é esse? O sino... ou o tambor?', perguntaVoz: 'Escuta, que som é esse?!... O sino... ou o tambor?!', resposta: 'É o sino! Tocou pra você!' },
    15: { pergunta: 'Escuta de novo! Quem está tocando? A flauta... ou a harpa?', perguntaVoz: 'Escuta de novo, quem está tocando?!... A flauta... ou a harpa?!', resposta: 'A harpa! Que som de anjinho!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Hoje tem bandinha de Natal. Vem tocar!',
    mais: 'Que bandinha animada! Tem mais som chegando!',
    metade: 'Metade da música já tocou! Não para!',
    ultimo: 'Abre bem o ouvido: é o último som!',
    encerramento: 'Uhuu! Você tem um ouvido de ouro! Agora a bandinha toca todinha. Feliz Natal com muita música!',
  },
};
