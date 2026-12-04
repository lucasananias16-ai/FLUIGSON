'use strict';
/**
 * Vídeo 27 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v27/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V27 = path.join(ROOT, 'v27-natal-presentes');
const OUT = path.join(V27, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V27, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz de Natal para Crianças 🎁 Os Presentes de Natal | Você acerta?';
const RESERVAS = ['O Que Tem no Presente? 🎁 Quiz de Natal para Crianças', 'Adivinhe o Presente 🎁 Quiz de Natal Infantil'];

const TAGS = [
  'quiz de natal',
  'presentes de natal',
  'adivinhe o presente',
  'brinquedos de natal',
  'papai noel para crianças',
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
// no "quem sumiu?" (8) e no "quem chegou primeiro?" (9) o capítulo começa na cena que mostra os brinquedos
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => !['d8', 'd9'].includes(c.cena)).map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Opa! O que tem nesse presente? Um embrulho redondinho pula sozinho na sala, e a criança adivinha o que está lá dentro só pelo formato.

São 12 desafios de Natal com a ovelhinha Tuti: achar o presente diferente, contar os presentes embaixo da árvore, qual caixa é a maior, o que vem depois na fila, qual brinquedo sumiu, quem chegou primeiro, o que falta no carrinho e, no final, descobrir onde está o presente da Tuti. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Está na playlist Quiz de Natal do canal.

O que a criança treina:
• Reconhecer um objeto pelo formato
• Contar até 5
• Comparar tamanhos
• Achar o que é diferente e o que não combina
• Continuar uma sequência
• Perceber o que está faltando
• A memória

Capítulos:
${capitulos.join('\n')}

#QuizDeNatal #PresentesDeNatal #NatalParaCrianças`;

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
fs.writeFileSync(path.join(OUT, 'v27_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
