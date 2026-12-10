'use strict';
/**
 * Vídeo 38 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v38/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V38 = path.join(ROOT, 'v38-biblico-rainha-ester');
const OUT = path.join(V38, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V38, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças 👑 A Rainha Ester | Você acerta?';
const RESERVAS = ['Quem Está Atrás da Cortina? 👑 Quiz Bíblico para Crianças', 'A História da Rainha Ester 👑 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'rainha ester',
  'história de ester para crianças',
  'ester a rainha corajosa',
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
// no "qual joia sumiu?" (5) e no "quem chegou primeiro?" (10) o capítulo começa na cena que mostra os desenhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd5' && c.cena !== 'd10').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Psiu! Tem alguém atrás da cortina do palácio. Quem será? A ovelhinha Tuti conta a história da rainha Ester.

Ester era uma moça boa e virou rainha. Um dia o povo dela ficou em perigo. Ester ficou com medo, mas respirou fundo, fez um jantar para o rei e pediu: "cuida do meu povo!". O rei ouviu, todo mundo ficou a salvo e fez uma grande festa. São 12 desafios: quem está atrás da cortina, contar as joias da coroa, achar a taça diferente, qual joia sumiu, cumprimentar a rainha, achar o gatinho do palácio, qual cadeira é a maior e uma brincadeira para pensar no final. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está no livro de Ester.

O que a criança aprende:
• Ester virou rainha e morava no palácio
• O povo dela ficou em perigo, e ela foi falar com o rei
• O rei ouviu e todo mundo ficou a salvo
• Coragem é fazer o certo, mesmo com medo

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #RainhaEster #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v38_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
