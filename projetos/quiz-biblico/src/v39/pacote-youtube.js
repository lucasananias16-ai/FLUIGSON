'use strict';
/**
 * Vídeo 39 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v39/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V39 = path.join(ROOT, 'v39-transportes');
const OUT = path.join(V39, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V39, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Meios de Transporte para Crianças 🚗 Qual Não Tem Roda? | Você acerta?';
const RESERVAS = ['Qual Não Tem Roda? 🚗 Quiz dos Meios de Transporte para Crianças', 'Carro, Avião, Trem e Barco 🚗 Quiz Infantil dos Transportes'];

const TAGS = [
  'meios de transporte para crianças',
  'meios de transporte educação infantil',
  'transportes para crianças',
  'quiz infantil',
  'quiz para crianças',
  'carro avião trem barco',
  'vídeo educativo infantil',
  'educação infantil',
  'aprender brincando',
  'atividade para pré-escola',
  'ovelhinha Tuti',
];

const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
// no "quem foi embora?" (10) e no "quem chegou primeiro?" (12) o capítulo começa na cena que mostra os desenhos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd10' && c.cena !== 'd12').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Bi-bi! O carro, o ônibus, o barco e a bicicleta. Um deles não tem roda. Qual é? A ovelhinha Tuti passeia pela rua, pelo céu e pelo mar para conhecer os meios de transporte.

São 12 desafios: qual não tem roda, qual é o maior, o que o carro faz no sinal vermelho, contar as rodas do caminhão, de quem é a sombra, voar como o avião, quem não voa, achar o balão no céu, o vagão que falta no trem, quem foi embora, por onde anda o trem e quem chegou primeiro. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a educação infantil, a pré-escola e para brincar em casa.

O que a criança aprende:
• Os transportes da rua, do céu e da água
• O trem anda no trilho, o barco na água e o avião no céu
• No sinal vermelho, o carro para
• Contar até 5, comparar tamanhos e completar uma sequência

Capítulos:
${capitulos.join('\n')}

#MeiosDeTransporte #QuizInfantil #EducaçãoInfantil`;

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
fs.writeFileSync(path.join(OUT, 'v39_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
