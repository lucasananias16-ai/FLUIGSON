'use strict';
/**
 * Vídeo 25 — textos do pacote do YouTube: título, descrição com capítulos e
 * tags. Os capítulos saem do mapa do vídeo, na ordem real das cenas.
 *
 * Uso: node src/v25/pacote-youtube.js
 */
const fs = require('fs');
const path = require('path');
const desafios = require('./desafios');
const { ordem } = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const V25 = path.join(ROOT, 'v25-natal-luzes');
const OUT = path.join(V25, 'youtube');
const mapa = JSON.parse(fs.readFileSync(path.join(V25, 'mapa-do-video.json'), 'utf8'));

const TITULO = 'Quiz de Natal para Crianças 💡 As Luzes de Natal | Você acerta?';
const RESERVAS = ['Qual Luz Apagou? 💡 Quiz de Natal para Crianças', 'Cores e Formas no Natal 🎄 Quiz para Crianças'];

const TAGS = [
  'quiz de natal',
  'luzes de natal',
  'cores para crianças',
  'formas geométricas para crianças',
  'árvore de natal',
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
// no "quem sumiu?" (12) o capítulo começa na cena que mostra os enfeites
const capitulos = mapa.cenas.filter((c) => /^d\d+a?$/.test(c.cena) || c.cena === 'encerramento').filter((c) => c.cena !== 'd12').map((c) => {
  if (c.cena === 'encerramento') return `${mmss(c.inicio)} Tchau da Tuti`;
  const tela = parseInt(c.cena.slice(1), 10);
  const d = desafios.find((x) => ordem[x.n] === tela);
  return `${mmss(c.inicio)} Desafio ${tela}: ${d.texto}`;
});

const DESCRICAO = `Ih, uma luz apagou! Foi a vermelha ou a azul? Assim começa o quiz das Luzes de Natal, com a ovelhinha Tuti e uma árvore cheia de cor.

São 12 desafios para brincar com cores e formas: contar as sete luzes acesas, achar o enfeite que é um triângulo, descobrir o enfeite diferente, o que falta no presente, o que vem depois na fila, de quem é a sombra, jogo da memória e, no final, qual enfeite sumiu. A criança responde bem alto antes de a resposta aparecer. Não precisa saber ler: tudo é falado e toda opção é um desenho.

Feito para crianças de 3 a 7 anos. Está na playlist Quiz de Natal do canal.

O que a criança treina:
• Cores: vermelho, azul e branco
• Formas: círculo, triângulo, quadrado e estrela
• Contar até 7
• Achar o que é diferente e o que não combina
• Perceber o que está faltando
• Continuar uma sequência
• Comparar tamanhos
• A memória

Capítulos:
${capitulos.join('\n')}

#QuizDeNatal #LuzesDeNatal #CoresEFormas`;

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
fs.writeFileSync(path.join(OUT, 'v25_titulo_descricao_tags.txt'), texto);
console.log(`título: ${TITULO.length} caracteres: ${TITULO}`);
// O YouTube conta cada tag de mais de uma palavra com 2 caracteres a mais (as aspas)
const contagemTags = TAGS.join(',').length + 2 * TAGS.filter((t) => t.includes(' ')).length;
console.log(`descrição: ${DESCRICAO.length} caracteres (limite 5000) | tags: cerca de ${contagemTags} caracteres na conta do YouTube (limite 500)`);
console.log(capitulos.join('\n'));
