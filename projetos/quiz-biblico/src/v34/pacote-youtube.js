'use strict';
/**
 * Vídeo 34 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v34/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V34 = path.join(ROOT, 'v34-biblico-tempestade');
const OUT = path.join(V34, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V34, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz Bíblico para Crianças ⛵ Jesus Acalma a Tempestade | Você acerta?';
const RESERVAS = ['Olha a Onda! ⛵ Quiz Bíblico para Crianças', 'O Barco na Tempestade 🌊 Quiz Bíblico Infantil'];

const TAGS = [
  'quiz bíblico infantil',
  'jesus acalma a tempestade',
  'jesus e a tempestade para crianças',
  'o barco na tempestade',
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
// no "o que o vento levou?" (7) e no "quem chegou primeiro?" (10) o capítulo começa na cena que mostra os desenhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd7' && c.cena !== 'd10').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Olha a onda! O barquinho sobe e desce no meio da chuva, e a ovelhinha Tuti conta a história de quando Jesus acalmou a tempestade.

Jesus e os amigos estavam no barco. Veio um vento forte e ondas grandes, e Jesus dormia tranquilo. Os amigos chamaram, Jesus levantou e disse: "Calma!". O vento parou e o mar ficou quietinho. São 12 desafios: qual onda é a maior, contar os raios, de quem é a sombra na água, balançar igual ao barco, o que o vento levou, achar o remo e descobrir o que falta no céu depois da chuva. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a escola dominical, o culto infantil e para brincar em casa. A história está em Marcos 4.

O que a criança aprende:
• Jesus estava no barco com os amigos
• Veio a tempestade, e Jesus disse: "Calma!"
• O vento parou e o mar ficou quietinho
• Com Jesus por perto, não precisa ter medo

Capítulos:
${capitulos.join('\n')}

#QuizBíblico #JesusAcalmaATempestade #BíbliaParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v34_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
