'use strict';
/**
 * Textos do YouTube de um compilado: título, descrição com um capítulo por
 * quiz (tempos reais do vídeo final), os links dos vídeos originais e as tags.
 *
 * Uso: node src/compilados/pacote-youtube.js <c1|c2|c3>
 */
const fs = require('fs');
const path = require('path');
const { COMPILADOS } = require('./lista');

const k = process.argv[2] || 'c1';
const c = COMPILADOS[k];
const PASTA = path.join(path.resolve(__dirname, '..', '..'), c.pasta);
const mapa = JSON.parse(fs.readFileSync(path.join(PASTA, 'mapa-do-compilado.json'), 'utf8'));
const mmss = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;

// o capítulo de cada quiz começa na vinheta dele (o 1º, logo depois da abertura)
const capitulos = ['0:00 Abertura'];
let n = 0;
mapa.trechos.forEach((t, i) => {
  if (!t.trecho.startsWith('quiz')) return;
  n++;
  const ini = n === 1 ? t.inicio : mapa.trechos[i - 1].inicio;
  capitulos.push(`${mmss(ini)} Quiz ${n} – ${t.titulo}`);
});
const p = c.pacote;
const DESCRICAO = `${p.descricao}

Feito para crianças de 3 a 7 anos. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Capítulos:
${capitulos.join('\n')}

Os quizzes, um por um:
${c.quizzes.map((q, i) => `${i + 1}. ${q.nome}: (cole aqui o link do vídeo)`).join('\n')}

${p.hashtags}`;

const texto = `TÍTULO
${p.titulo}

----------------------------------------------------------------------
DESCRIÇÃO (copie daqui até a linha das hashtags)
----------------------------------------------------------------------
${DESCRICAO}

----------------------------------------------------------------------
TAGS (copie a linha inteira e cole no campo "Tags")
----------------------------------------------------------------------
${p.tags.join(', ')}

----------------------------------------------------------------------
TÍTULOS DE RESERVA
----------------------------------------------------------------------
${p.reservas.map((t, i) => `${i + 1}. ${t}`).join('\n')}
`;
fs.mkdirSync(path.join(PASTA, 'youtube'), { recursive: true });
fs.writeFileSync(path.join(PASTA, 'youtube', `${k}_titulo_descricao_tags.txt`), texto);
console.log(p.titulo, `(${[...p.titulo].length} caracteres)`);
console.log(capitulos.join('\n'));
