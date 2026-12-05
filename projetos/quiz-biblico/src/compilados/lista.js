'use strict';
/**
 * Os compilados do canal (`regras/compilados-quizzito.md`): quais quizzes entram,
 * em que ordem, as falas novas da Tuti e as cores de cada cartão.
 *
 * Cada quiz: { nome (como aparece nos capítulos), mp4 (em _rascunho/video),
 * pasta, srt, mapa, inicio (cena onde o corte começa), cor, cor2, icone }.
 * O corte vai do começo de `inicio` até o começo do encerramento; o último
 * quiz do compilado fica com o encerramento dele inteiro.
 */
const cenario = require('../art/cenario');
const mar = require('../art/mar');
const dn = require('../art/daniel');
const ceuNatal = require('../art/ceuNatal');

const arca = () => `<g transform="translate(40,150) scale(0.92)">${cenario.arca()}</g>`;

const QUIZ = {
  arca: { nome: 'A Arca de Noé', mp4: 'v1_quiz_arca_de_noe', pasta: 'v1-arca-de-noe', srt: 'v1_quiz_arca_de_noe', mapa: 'mapa-do-video.json', inicio: 'p1', cor: '#4DA3FF', cor2: '#74B9FF', icone: { arte: arca, fundo: '#CFE6FF' }, titulo: 'Quiz da Arca de Noé' },
  jonas: { nome: 'Jonas e o Grande Peixe', mp4: 'v13_jonas_e_o_grande_peixe', pasta: 'v13-biblico-jonas', srt: 'v13_jonas_e_o_grande_peixe', mapa: 'mapa-do-video.json', inicio: 'd1', cor: '#1FB5B0', cor2: '#3CC7C2', icone: { arte: mar.grandePeixe, fundo: '#BDE5FF' }, titulo: 'Jonas e o Grande Peixe' },
  daniel: { nome: 'Daniel e os Leões', mp4: 'v21_daniel_e_os_leoes_v2', pasta: 'v21-biblico-daniel', srt: 'v21_daniel_e_os_leoes_v2', mapa: 'mapa-do-video_v2.json', inicio: 'd1', cor: '#FF8A3D', cor2: '#FFA05E', icone: { arte: dn.leao('feliz'), fundo: '#FFF1B8' }, titulo: 'Daniel e os Leões' },
  criacao: { nome: 'A Criação do Mundo', mp4: 'v16_a_criacao_do_mundo_v2', pasta: 'v16-biblico-criacao', srt: 'v16_a_criacao_do_mundo_v2', mapa: 'mapa-do-video_v2.json', inicio: 'd1', cor: '#7B5CE0', cor2: '#8E73EA', icone: { arte: ceuNatal.solCard, fundo: '#CFE6FF' }, titulo: 'A Criação do Mundo' },
};

const COMPILADOS = {
  c1: {
    nome: 'c1_os_animais_da_biblia',
    pasta: 'compilados/c1-animais-da-biblia',
    drive: '29. Compilado - Animais da Bíblia',
    quizzes: [QUIZ.arca, QUIZ.jonas, QUIZ.daniel, QUIZ.criacao],
    cor: '#5DBB7A',
    cor2: '#7CCB93',
    gorro: false,
    thumb: { cor: '#A8E6B0', cor2: '#BDEFC3' }, // verde-claro
    pacote: {
      titulo: 'Quiz Bíblico para Crianças 🐾 Os Animais da Bíblia | 4 quizzes em 1',
      reservas: ['Quiz Bíblico Infantil 🦁 Noé, Jonas, Daniel e a Criação | Você acerta?', 'Animais da Bíblia para Crianças 🐳 4 Quizzes com a Tuti'],
      descricao: 'Hoje tem bicho da Bíblia! A ovelhinha Tuti juntou 4 quizzes num vídeo só, com os animais das histórias que as crianças mais gostam: a arca de Noé, Jonas e o grande peixe, Daniel e os leões e a criação do mundo. São mais de 40 desafios para brincar em casa, na escola dominical ou no culto infantil.',
      hashtags: '#QuizBíblico #AnimaisDaBíblia #BíbliaParaCrianças',
      tags: ['quiz bíblico infantil', 'animais da bíblia', 'arca de noé', 'jonas e a baleia', 'daniel na cova dos leões', 'criação do mundo', 'histórias bíblicas para crianças', 'quiz para crianças', 'ovelhinha Tuti', 'quizzito'],
    },
    falas: {
      abertura: 'Hoje tem bicho da Bíblia! Leão, baleia, girafa... vamos jogar quatro quizzes?',
      vinhetas: ['Agora vamos pro mar!', 'Cuidado com os leões!', 'Último quiz: como Deus criou tudo!'],
      encerramento: 'Você acertou tudo? Escolha o próximo quiz!',
    },
  },
};

module.exports = { COMPILADOS, QUIZ };
