'use strict';
/**
 * Vídeo 37 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v37/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V37 = path.join(ROOT, 'v37-biblico-bom-samaritano');
const OUT = path.join(V37, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V37, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças 🩹 O Bom Samaritano | Você acerta?';
const RESERVAS = ['Quem Vai Ajudar? 🩹 Quiz Bíblico para Crianças', 'A História do Bom Samaritano 🫏 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'bom samaritano',
  'o bom samaritano para crianças',
  'parábola do bom samaritano',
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
// no "quem passou primeiro?" (3) e no "o que sumiu?" (9) o capítulo começa na cena que mostra os desenhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd3' && c.cena !== 'd9').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Ai, ai! O moço caiu na estrada e machucou o joelho. Quem vai ajudar? A ovelhinha Tuti conta a história do bom samaritano.

Um moço ia pela estrada, caiu e machucou o joelho. Passou um homem e não parou. Passou outro e também não parou. Aí veio um homem com o seu burrinho: parou, cuidou do dodói e levou o moço para descansar. São 12 desafios: o que falta no joelho, qual pedra é a maior, quem passou primeiro, de quem é a sombra, assoprar o dodói, achar o burrinho, contar as estrelas e jogo da memória. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está em Lucas 10.

O que a criança aprende:
• O moço se machucou e precisava de ajuda
• O homem do burrinho parou e cuidou dele
• Jesus pediu para a gente fazer igual
• Quem ajuda tem um coração bonito

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #BomSamaritano #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v37_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
