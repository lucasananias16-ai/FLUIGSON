'use strict';
/**
 * Vídeo 39 — Aprendendo com a Tuti: os Meios de Transporte. Texto exato da
 * locução, conforme v39-transportes/01-narrativa.md. As opções são faladas na
 * ordem da tela.
 *
 * Os números daqui são os "de dentro" (os que as cenas usam nos nomes dos
 * áudios); a ordem no vídeo e o número mostrado na tela estão em `ordem`
 * (número de dentro → número na tela). `lugar` diz onde acontece cada
 * desafio: na rua, no céu ou no mar (com o trilho).
 */
module.exports = {
  voz: { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' },
  contagem: 10,
  cortes: {},
  ordem: { 7: 1, 6: 2, 3: 3, 2: 4, 4: 5, 13: 6, 9: 7, 1: 8, 8: 9, 12: 10, 11: 11, 14: 12 },
  lugar: { 7: 'rua', 6: 'rua', 3: 'rua', 2: 'rua', 14: 'rua', 4: 'ceu', 13: 'ceu', 9: 'ceu', 1: 'ceu', 8: 'mar', 12: 'mar', 11: 'mar' },
  desafios: {
    1: { pergunta: 'O balão se escondeu no céu! Cadê ele?', resposta: 'Achou! Atrás da nuvem!' },
    2: { pergunta: 'Quantas rodas tem o caminhão? Conta comigo!', contagem: 'Um... dois... três... quatro... cinco!', resposta: 'Cinco rodas! Como ele é comprido!' },
    3: {
      pergunta: 'O sinal ficou vermelho! O que o carro faz? Para... corre... ou voa?',
      perguntaVoz: 'O sinal ficou vermelho!!... O que o carro faz?!... Para... corre... ou voa?!',
      resposta: 'Para! Vermelho é pra esperar!',
    },
    4: { pergunta: 'De quem é essa sombra no céu? Do avião... do helicóptero... ou do balão?', resposta: 'Do helicóptero! Olha a hélice girando!' },
    6: { pergunta: 'Qual é o maior? O da esquerda... ou o da direita?', resposta: 'O da esquerda! Que caminhãozão!' },
    7: { pergunta: 'Bi-bi! Um destes não tem roda! Qual é?', resposta: 'O barco! Ele anda é na água!' },
    8: {
      pergunta: 'Olha os vagões do trem! O que vem agora? O azul... o vermelho... ou o verde?',
      perguntaVoz: 'Olha os vagões do trem!!... O que vem agora?!... O azul... o vermelho... ou o verde?!',
      resposta: 'O vermelho! Azul, vermelho, azul, vermelho!',
    },
    9: { pergunta: 'Quem não voa? O avião... o trem... ou o balão?', resposta: 'O trem! Ele anda é no trilho! Piuí!' },
    11: { pergunta: 'Por onde anda o trem? Na água... no trilho... ou no céu?', resposta: 'No trilho! Tchuc, tchuc, tchuc!' },
    12: {
      mostrar: 'Olhe bem quem está no porto!',
      pergunta: 'Um foi embora! Qual foi? O barco... o navio... ou o bote?',
      perguntaVoz: 'Um foi embora!!... Qual foi?!... O barco... o navio... ou o bote?!',
      resposta: 'O navio! Foi viajar pra bem longe!',
    },
    13: { pergunta: 'Abre os braços igual ao avião!', contagem: 'Voa pra um lado... e pro outro!', contagemVoz: 'Voa pra um lado...!! e pro outro!', resposta: 'Vruuum! Que piloto! Pousou direitinho!' },
    14: { mostrar: 'Olha a corrida, um de cada vez!', pergunta: 'Quem chegou primeiro? A bicicleta... o carro... ou o ônibus?', resposta: 'A bicicleta! Pedalou bem ligeiro!' },
  },
  // falas de ligação (o nome `v2` vem do padrão novo de 19/11/2026, que as cenas esperam)
  v2: {
    gancho: 'Hoje tudo anda, voa e navega. Vem!',
    ceu: 'Agora olha pra cima! Lá no céu!',
    metade: 'Metade da viagem! Aperta o cinto!',
    mar: 'Agora a gente vai pro mar e pro trilho!',
    ultimo: 'Agora o último! É uma corrida!',
    encerramento: 'Uhuu! Você conhece todos os transportes! Na rua, no céu, no mar e no trilho. Agora vem conhecer os bichos da fazenda!',
  },
};
