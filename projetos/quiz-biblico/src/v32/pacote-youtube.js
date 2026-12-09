'use strict';
/**
 * Vídeo 32 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v32/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V32 = path.join(ROOT, 'v32-biblico-zaqueu');
const OUT = path.join(V32, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V32, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças 🌳 Zaqueu na Árvore: Cadê Ele? | Você acerta?';
const RESERVAS = ['Cadê o Zaqueu? 🌳 Quiz Bíblico para Crianças', 'A História de Zaqueu 🌳 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'zaqueu',
  'zaqueu na árvore',
  'história de zaqueu para crianças',
  'histórias bíblicas para crianças',
  'bíblia para crianças',
  'quiz para crianças',
  'quiz infantil',
  'escola dominical',
  'ebd infantil',
  'culto infantil',
  'ministério infantil',
  'ovelhinha Tuti',
];

const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
// no "quem chegou primeiro?" (8) e no "o que saiu da mesa?" (9) o capítulo começa na cena que mostra os desenhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd8' && c.cena !== 'd9').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Cadê o Zaqueu? Ele é baixinho e sumiu no meio das folhas! É assim que começa a história de Zaqueu, com a ovelhinha Tuti.

Zaqueu queria muito ver Jesus, mas tinha gente demais na frente. Então ele subiu numa árvore. Jesus parou, olhou para cima, chamou o Zaqueu pelo nome e foi à casa dele. São 12 desafios: achar o Zaqueu, quem é o baixinho, contar os figos, de quem é a sombra, quem chegou primeiro, o que saiu da mesa, o que vem agora e uma brincadeira com o corpo, de esticar os braços bem alto. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está em Lucas 19.

O que a criança aprende:
• Zaqueu subiu na árvore para ver Jesus
• Jesus viu o Zaqueu e o chamou pelo nome
• Zaqueu ficou feliz e dividiu o que tinha
• Jesus vê cada criança

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #Zaqueu #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v32_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
