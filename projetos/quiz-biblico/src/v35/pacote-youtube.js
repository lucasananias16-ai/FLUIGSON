'use strict';
/**
 * Vídeo 35 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v35/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V35 = path.join(ROOT, 'v35-fazenda');
const OUT = path.join(V35, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V35, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Bichos da Fazenda para Crianças 🐷 De Quem É o Rabinho? | Você acerta?';
const RESERVAS = ['Animais da Fazenda para Crianças 🐮 Quiz com a Tuti', 'De Quem É o Rabinho? 🐷 Quiz dos Bichos da Fazenda'];

const TAGS = [
  'animais da fazenda',
  'bichos da fazenda',
  'animais da fazenda para crianças',
  'quiz para crianças',
  'quiz infantil',
  'vídeo educativo infantil',
  'educação infantil',
  'aprender os animais',
  'porquinho vaca cavalo galinha',
  'pré-escola',
  'ovelhinha Tuti',
];

const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Olha o rabinho saindo da porta do celeiro! De quem será? A ovelhinha Tuti leva a criança para conhecer os bichos da fazenda.

São 8 desafios rapidinhos: adivinhar de quem é o rabinho, quem é o maior, quem dá o leite, contar os ovos do ninho, bater as asas igual à galinha, descobrir o que vem depois, achar o pintinho escondido e uma brincadeira para rir no final. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Bom para a pré-escola, a educação infantil e para brincar em casa.

O que a criança aprende:
• O nome dos bichos da fazenda: porquinho, vaca, cavalo, galinha, pintinho e pato
• Quem dá o leite e de onde vem o ovo
• Contar até 4
• Grande e pequeno, e o que vem depois numa sequência

Capítulos:
${capitulos.join('\n')}

#AnimaisDaFazenda #QuizInfantil #EducaçãoInfantil`;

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
fs.writeFileSync(path.join(OUT, 'v35_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
