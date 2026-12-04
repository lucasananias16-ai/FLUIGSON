'use strict';
/**
 * Vídeo 28 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v28/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V28 = path.join(ROOT, 'v28-natal-bandinha');
const OUT = path.join(V28, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V28, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz de Natal para Crianças 🔔 A Bandinha de Natal | Você acerta?';
const RESERVAS = ['Que Som é Esse? 🔔 Quiz de Natal para Crianças', 'Sino, Tambor e Flauta 🎵 Quiz de Natal Infantil'];

const TAGS = [
  'quiz de natal',
  'que som é esse',
  'instrumentos musicais para crianças',
  'música de natal para crianças',
  'bandinha',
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
// no "quem sumiu?" (7) e no "quem chegou primeiro?" (10) o capítulo começa na cena que mostra os brinquedos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => !['d7', 'd10'].includes(c.cena)).map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Escuta! Que som é esse? Um instrumento toca escondido atrás da cortina, e a criança descobre qual é só de ouvir. Ligue o som!

A ovelhinha Tuti montou uma bandinha de Natal com o sino, o tambor, a flauta e a harpa. São 12 desafios: contar os sinos (cada um toca a sua nota), o que vem depois na fila, o instrumento diferente, achar a flauta escondida, de quem é a sombra, qual instrumento sumiu, qual tambor é o menor, jogo da memória e, no fim, a bandinha toca toda junta. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Está na playlist Quiz de Natal do canal.

O que a criança treina:
• Reconhecer um som pelo ouvido
• Os instrumentos: sino, tambor, flauta e harpa
• Contar até 4
• Continuar uma sequência
• Comparar tamanhos
• Achar o que é diferente e o que não combina
• A memória

Capítulos:
${capitulos.join('\n')}

#QuizDeNatal #QueSomÉEsse #NatalParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v28_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
