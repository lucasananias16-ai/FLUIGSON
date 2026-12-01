'use strict';
/**
 * Vídeo 24 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, então acompanham qualquer
 * mudança de duração.
 *
 * Versão 2 (padrão novo): título sem número e capítulos do vídeo v2.
 *
 * Uso: node src/v24/pacote-youtube_v2.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');

const ROOT = path.resolve(__dirname, '..', '..');
const V24 = path.join(ROOT, 'v24-biblico-ovelha-perdida');
const OUT = path.join(V24, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V24, 'mapa-do-video_v2.json'), 'utf8'));

// Mesmo formato do título escolhido para o Vídeo 1: o termo de busca
// ("quiz bíblico") junto com o desafio. "Todas" = todas as respostas.
// Padrão novo (19/11/2026): sem numeração, no formato "[Tema] para Crianças [emoji] [Gancho] | Você acerta?"
const TITULO = 'Quiz Bíblico para Crianças 🐑 A Ovelhinha Perdida | Você acerta?';
// Reservas, caso a taxa de cliques peça um teste depois de publicar
const RESERVAS = [
  'A Ovelha Perdida para Crianças 🐑 Quiz Bíblico com a ovelhinha Tuti',
  'Parábola da Ovelha Perdida 🐑 12 brincadeiras para crianças',
  'O Bom Pastor e a Ovelhinha 🐑 Quiz Bíblico Infantil',
];

const TAGS = [
  'quiz bíblico infantil',
  'a ovelha perdida',
  'parábola da ovelha perdida',
  'o bom pastor',
  'parábolas de jesus para crianças',
  'histórias bíblicas para crianças',
  'bíblia para crianças',
  'quiz para crianças',
  'quiz infantil',
  'escola dominical',
  'culto infantil',
  'ministério infantil',
  'ovelhinha Tuti',
];

const roteiro = require('./roteiro');
const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
// Versão 2 (regra de variação de 30/11/2026): capítulos na ordem nova (`roteiro.ordemV2`);
// nas brincadeiras de memória (5 e 10) o capítulo começa na cena que mostra os desenhos
const { ordemV2 } = require('./roteiro');
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => !['d5', 'd10'].includes(c.cena)).map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordemV2[x.n] === tela);
  return `${mmss(c.inicio)} Brincadeira ${tela}: ${d.texto}`;
});

const DESCRICAO = `A ovelhinha saiu para passear e sumiu atrás do arbusto! Ajude o pastor a procurar por todo o pasto, até aparecer uma sombra atrás do morro.

É a história da ovelha perdida em 12 brincadeiras com a ovelhinha Tuti: contar as ovelhinhas, quem cuida delas, o engraçadinho no meio do rebanho, quem chegou primeiro, jogo da memória, o que não tem no pasto, quem foi dar uma voltinha e muito mais. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A parábola está em Lucas 15.

O que a criança aprende:
• O pastor ama cada ovelhinha
• Ele procurou a ovelhinha até achar
• Jesus cuida da gente com carinho
• Contar até 5, comparar tamanhos e treinar a memória

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #OvelhaPerdida #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v24_v2_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
