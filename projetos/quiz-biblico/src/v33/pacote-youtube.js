'use strict';
/**
 * Vídeo 33 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v33/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V33 = path.join(ROOT, 'v33-biblico-paes-e-peixes');
const OUT = path.join(V33, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V33, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças 🍞 Os Cinco Pães e os Dois Peixinhos | Você acerta?';
const RESERVAS = ['O Que Tem na Cestinha? 🍞 Quiz Bíblico para Crianças', 'A Multiplicação dos Pães 🐟 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'multiplicação dos pães',
  'cinco pães e dois peixinhos',
  'milagre dos pães e peixes para crianças',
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
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Hum! Que cheirinho é esse na cestinha do menino? É assim que começa a história dos cinco pães e dos dois peixinhos, com a ovelhinha Tuti.

Muita gente foi ouvir Jesus e ficou com fome. Um menino tinha uma cestinha com cinco pães e dois peixinhos e quis dividir. Jesus agradeceu, repartiu, e deu para todo mundo comer. Ainda sobrou! São 8 desafios rapidinhos: adivinhar o que tem na cestinha, contar os pães, achar o cesto diferente, procurar o peixinho que pulou, bater palmas para agradecer, jogo da memória e mais. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está em João 6.

O que a criança aprende:
• O menino dividiu o lanche que tinha
• Jesus agradeceu e repartiu o pão
• Deu para todo mundo, e ainda sobrou
• Dividir é uma delícia

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #PãesEPeixes #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v33_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
