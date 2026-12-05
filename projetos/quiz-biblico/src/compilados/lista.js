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

const objetos = require('../art/objetos');
const animais = require('../art/animais');
const sala = require('../art/sala');
const { shadow } = require('../kit');
const natal = (nome, mp4, pasta, cor, cor2, icone) => ({ nome, titulo: nome, mp4, pasta, srt: mp4, mapa: 'mapa-do-video.json', inicio: 'd1', cor, cor2, icone });
Object.assign(QUIZ, {
  noel: natal('O Papai Noel', 'v4_quiz_do_papai_noel', 'v4-papai-noel', '#E5484D', '#F06A6E', { arte: objetos.gorroNoel, fundo: '#CFE6FF' }),
  renas: natal('As Renas e o Trenó', 'v10_renas_e_o_treno', 'v10-natal-renas', '#34498F', '#4A61AE', { arte: () => animais.rena(), fundo: '#FFF1B8' }),
  arvore: natal('A Árvore de Natal', 'v9_arvore_de_natal', 'v9-natal-arvore', '#34A853', '#4CBB69', { arte: () => shadow(500, 900, 300) + sala.arvore(500, 880, 700, { bolas: 5, estrela: true }), fundo: '#FFD9E4' }),
  boneco: natal('O Boneco de Neve', 'v12_boneco_de_neve', 'v12-natal-boneco-neve', '#1FB5B0', '#3CC7C2', { arte: () => animais.bonecoNeve(), fundo: '#E4DAFB' }),
});

const op = require('../art/ovelhaPerdida');
const rio = require('../art/rio');
Object.assign(QUIZ, {
  davi: { nome: 'Davi e Golias', titulo: 'Davi e Golias', mp4: 'v2_desafios_de_davi_e_golias', pasta: 'v2-davi-e-golias', srt: 'v2_desafios_de_davi_e_golias', mapa: 'mapa-do-video.json', inicio: 'd1', cor: '#FF8A3D', cor2: '#FFA05E', icone: { arte: objetos.funda, fundo: '#FFF1B8' } },
  ovelha: { nome: 'A Ovelhinha Perdida', titulo: 'A Ovelhinha Perdida', mp4: 'v24_a_ovelhinha_perdida_v2', pasta: 'v24-biblico-ovelha-perdida', srt: 'v24_a_ovelhinha_perdida_v2', mapa: 'mapa-do-video_v2.json', inicio: 'd1', cor: '#34A853', cor2: '#4CBB69', icone: { arte: op.ovelha, fundo: '#CFF1E0' } },
  moises: { nome: 'O Bebê Moisés no Cestinho', titulo: 'O Bebê Moisés no Cestinho', mp4: 'v26_o_bebe_moises_no_cestinho', pasta: 'v26-biblico-moises', srt: 'v26_o_bebe_moises_no_cestinho', mapa: 'mapa-do-video.json', inicio: 'd1', cor: '#1FB5B0', cor2: '#3CC7C2', icone: { arte: rio.cestoComBebe, fundo: '#CFE6FF' } },
  jesus: { nome: 'O Nascimento de Jesus', titulo: 'O Nascimento de Jesus', mp4: 'v3_desafios_do_natal_de_jesus', pasta: 'v3-nascimento-de-jesus', srt: 'v3_desafios_do_natal_de_jesus', mapa: 'mapa-do-video.json', inicio: 'd1', cor: '#34498F', cor2: '#4A61AE', icone: { arte: objetos.estrela, fundo: '#E4DAFB' } },
});
const C3 = {
  cor: '#4DA3FF',
  cor2: '#74B9FF',
  gorro: false,
  thumb: { cor: '#8ED4FF', cor2: '#A9E0FF' }, // azul-céu
};
const pacoteC3 = (terceiro, tag) => ({
  titulo: 'Quiz Bíblico para Crianças ⭐ Histórias da Bíblia | 4 quizzes em 1',
  reservas: [`Quiz Bíblico Infantil 👑 Davi, Ovelhinha, ${terceiro} e Jesus | Você acerta?`, 'Histórias Bíblicas para Crianças ⭐ 4 Quizzes com a Tuti'],
  descricao: `Um menino corajoso, uma ovelhinha perdida e um bebê muito especial: a ovelhinha Tuti juntou 4 histórias da Bíblia num vídeo só. Tem Davi e Golias, a ovelhinha perdida, ${terceiro === 'Moisés' ? 'o bebê Moisés no cestinho' : 'Jonas e o grande peixe'} e o nascimento de Jesus, com mais de 40 desafios para brincar em casa, na escola dominical ou no culto infantil.`,
  hashtags: '#QuizBíblico #HistóriasDaBíblia #BíbliaParaCrianças',
  tags: ['quiz bíblico infantil', 'histórias da bíblia', 'davi e golias', 'ovelha perdida', tag, 'nascimento de jesus', 'histórias bíblicas para crianças', 'quiz para crianças', 'ovelhinha Tuti', 'quizzito'],
});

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
  c2: {
    nome: 'c2_quiz_de_natal',
    pasta: 'compilados/c2-natal',
    drive: '30. Compilado - Natal',
    quizzes: [QUIZ.noel, QUIZ.renas, QUIZ.arvore, QUIZ.boneco],
    cor: '#E5484D',
    cor2: '#F06A6E',
    gorro: true,
    thumb: { cor: '#E5484D', cor2: '#F06A6E' }, // vermelho
    pacote: {
      titulo: 'Quiz de Natal para Crianças 🎄 4 Quizzes em 1 | Você acerta todas?',
      reservas: ['Quiz de Natal Infantil 🎅 Papai Noel, Renas, Árvore e Boneco de Neve', 'Especial de Natal para Crianças ⛄ 16 Minutos de Quiz com a Tuti'],
      descricao: 'Papai Noel, renas, árvore e boneco de neve: são 4 quizzes de Natal num vídeo só! A ovelhinha Tuti, de gorro, leva a criança da casa do Papai Noel até a brincadeira na neve, com mais de 30 desafios para jogar em família.',
      hashtags: '#QuizDeNatal #NatalParaCrianças #PapaiNoel',
      tags: ['quiz de natal', 'quiz de natal para crianças', 'natal infantil', 'papai noel', 'renas', 'árvore de natal', 'boneco de neve', 'quiz para crianças', 'ovelhinha Tuti', 'quizzito'],
    },
    falas: {
      abertura: 'Papai Noel, renas, árvore e boneco de neve: quatro quizzes de Natal! Preparado?',
      vinhetas: ['Agora as renas vão voar!', 'Vamos montar a árvore!', 'Brrr... último quiz, na neve!'],
      encerramento: 'Você acertou tudo? Escolha o próximo quiz de Natal!',
    },
  },
  // Histórias da Bíblia, como o dono pediu: com o Bebê Moisés (só vale se ele estiver público até 13/12)
  c3: Object.assign({}, C3, {
    nome: 'c3_historias_da_biblia',
    pasta: 'compilados/c3-historias-da-biblia',
    drive: '31. Compilado - Histórias da Bíblia',
    quizzes: [QUIZ.davi, QUIZ.ovelha, QUIZ.moises, QUIZ.jesus],
    pacote: pacoteC3('Moisés', 'bebê moisés'),
    falas: {
      abertura: 'Um menino corajoso, uma ovelhinha perdida e um bebê muito especial... quatro histórias da Bíblia!',
      vinhetas: ['Agora vamos achar a ovelhinha!', 'Olha o cestinho no rio!', 'Último quiz: o nascimento de Jesus!'],
      encerramento: 'Você acertou tudo? Escolha a próxima história!',
    },
  }),
  // A mesma coisa com a reserva (Jonas) no lugar do Moisés. As falas iguais reaproveitam os áudios do c3.
  c3r: Object.assign({}, C3, {
    nome: 'c3_historias_da_biblia_reserva',
    pasta: 'compilados/c3-historias-da-biblia-reserva',
    drive: '31. Compilado - Histórias da Bíblia',
    quizzes: [QUIZ.davi, QUIZ.ovelha, QUIZ.jonas, QUIZ.jesus],
    pacote: pacoteC3('Jonas', 'jonas e a baleia'),
    falas: {
      abertura: 'Um menino corajoso, uma ovelhinha perdida e um bebê muito especial... quatro histórias da Bíblia!',
      vinhetas: ['Agora vamos achar a ovelhinha!', 'Olha o peixão no mar!', 'Último quiz: o nascimento de Jesus!'],
      encerramento: 'Você acertou tudo? Escolha a próxima história!',
    },
  }),
};

module.exports = { COMPILADOS, QUIZ };
