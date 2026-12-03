'use strict';
/**
 * Vídeo 26 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v26/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V26 = path.join(ROOT, 'v26-biblico-moises');
const OUT = path.join(V26, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V26, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças 🧺 O Bebê Moisés no Cestinho | Você acerta?';
const RESERVAS = ['Quem Está no Cestinho? 🧺 Quiz Bíblico para Crianças', 'A História do Bebê Moisés 👶 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'bebê moisés',
  'moisés no cestinho',
  'história de moisés para crianças',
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
// no "quem chegou primeiro?" (3) o capítulo começa na cena que mostra os bichinhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd3').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Psiu! Tem alguém no cestinho, balançando no rio. Quem será? É assim que começa a história do bebê Moisés, com a ovelhinha Tuti.

A mamãe escondeu o bebê num cestinho, entre as plantas do rio. A irmã ficou de longe, vigiando, e a princesa achou o cestinho e cuidou dele com carinho. São 12 desafios: qual peixinho é o maior, quem chegou primeiro, contar os patinhos, de quem é a sombra, o que falta no cestinho, jogo da memória e uma brincadeira nova, "é verdade ou é brincadeira?". A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está em Êxodo 2.

O que a criança aprende:
• A mamãe escondeu o bebê Moisés num cestinho
• A irmã ficou vigiando o irmãozinho
• A princesa achou o bebê e cuidou dele
• Deus cuida de cada criança

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #BebêMoisés #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v26_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
