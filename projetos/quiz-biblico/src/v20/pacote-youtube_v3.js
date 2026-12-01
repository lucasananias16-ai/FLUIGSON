'use strict';
/**
 * Vídeo 20 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, então acompanham qualquer
 * mudança de duração.
 *
 * Versão 3 (regra de variação de 30/11/2026): capítulos na ordem nova
 * (`roteiro.ordemV3`) e primeiro parágrafo só deste vídeo.
 *
 * Uso: node src/v20/pacote-youtube_v3.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordemV3 } = require('./roteiro');
const TEXTO_V3 = { 6: 'Qual é o maior?' };

const ROOT = path.resolve(__dirname, '..', '..');
const V20 = path.join(ROOT, 'v20-natal-polo-norte');
const OUT = path.join(V20, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V20, 'mapa-do-video_v3.json'), 'utf8'));

// Título com o termo de busca ("quiz de natal") e o desafio. "Todas" = todas as respostas.
// Padrão novo (19/11/2026): sem numeração, no formato "[Tema] para Crianças [emoji] [Gancho] | Você acerta?"
const TITULO = 'Quiz de Natal para Crianças 🐧 O Natal no Polo Norte | Você acerta?';
// Reservas, caso a taxa de cliques peça um teste depois de publicar
const RESERVAS = [
  'A casa do Papai Noel no Polo Norte: quiz de Natal com a ovelhinha Tuti',
  'Pinguim, urso-polar e aurora: quiz de Natal para crianças',
  'Quiz de Natal no Polo Norte para crianças de 3 a 7 anos',
];

const TAGS = [
  'quiz de natal',
  'polo norte',
  'casa do papai noel',
  'pinguim',
  'urso polar',
  'animais do frio',
  'papai noel para crianças',
  'natal para crianças',
  'jogos de natal para crianças',
  'desafios de natal',
  'quiz para crianças',
  'quiz infantil',
  'brincadeira de natal',
  'desenho infantil de natal',
  'ovelhinha Tuti',
];

const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
const capitulos = mapa.cenas.filter((c) => /^d\d+$/.test(c.cena) || c.cena === 'encerramento').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = Number(c.cena.slice(1));
  const d = desafios.find((x) => ordemV3[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${TEXTO_V3[d.n] || d.texto}`;
});

const DESCRICAO = `Dois ursos-polares no gelo: um grandão e um pequenininho. Qual é o maior? É assim que começa o passeio da Tuti pelo Polo Norte!

São 12 brincadeiras de Natal no frio: contar os peixinhos do pinguim, achar o pinguim diferente, escolher a roupa quentinha, adivinhar de quem é a sombra, descobrir quem não mora no gelo, continuar a fila, ver o que falta na casinha do Papai Noel, jogo da memória e, no fim, procurar o pinguim que se escondeu. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Está na playlist Quiz de Natal do canal.

O que a criança treina:
• Observar e achar o que está escondido
• Contar até 4
• Perceber o que está faltando
• Reconhecer um desenho pela sombra
• Comparar tamanhos
• Achar o que é diferente
• Continuar uma sequência
• A memória
• E conhece os bichinhos do frio: pinguim, urso-polar e foca

Capítulos:
${capitulos.join('\n')}

#QuizDeNatal #PoloNorte #NatalParaCrianças`;

const texto = `TÍTULO
${TITULO}

----------------------------------------------------------------------
DESCRIÇÃO (copie daqui até a linha das hashtags)
----------------------------------------------------------------------
${DESCRICAO}

----------------------------------------------------------------------
TAGS (copie a linha inteira e cole no campo "Tags")
----------------------------------------------------------------------
${TAGS.join(', ')}

----------------------------------------------------------------------
TÍTULOS DE RESERVA (para testar depois, se a taxa de cliques ficar baixa)
----------------------------------------------------------------------
${RESERVAS.map((t, i) => `${i + 1}. ${t}`).join('\n')}
`;

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'v20_v3_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
