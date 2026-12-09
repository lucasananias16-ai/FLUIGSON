'use strict';
/**
 * Vídeo 36 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v36/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V36 = path.join(ROOT, 'v36-biblico-jose');
const OUT = path.join(V36, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V36, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças 🌈 José e a Túnica Colorida | Você acerta?';
const RESERVAS = ['Quantas Cores na Túnica? 🌈 Quiz Bíblico para Crianças', 'A História de José do Egito 🐪 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'josé do egito',
  'josé e a túnica colorida',
  'história de josé para crianças',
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
// no "quem chegou primeiro?" (9) o capítulo começa na cena que mostra os desenhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd9').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Quantas cores tem a túnica do José? Conta com a ovelhinha Tuti e descobre a história de José e a túnica colorida.

José ganhou do papai uma túnica toda colorida. Depois foi parar bem longe, no Egito, e lá guardou trigo para todo mundo ter o que comer. Quando os irmãos chegaram com fome, José deu trigo, deu um abraço, e a família ficou junta de novo. São 12 desafios: contar as cores, achar a túnica diferente, descobrir o que vem depois, procurar o José, levantar o saco de trigo bem alto, jogo da memória, quem chegou primeiro e de quem é a sombra. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está em Gênesis, do capítulo 37 ao 45.

O que a criança aprende:
• José ganhou uma túnica colorida do papai
• No Egito, José guardou trigo para todo mundo
• José perdoou os irmãos e abraçou o papai
• Perdoar deixa o coração leve

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #JoséDoEgito #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v36_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
