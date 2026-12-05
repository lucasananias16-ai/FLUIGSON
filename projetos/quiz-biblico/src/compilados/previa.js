'use strict';
/** Roteiro só com as cenas novas de um compilado, para as folhas de conferência: COMP=c1 node ferramentas/folha.js compilados/previa.js abertura "0,3,6" */
const path = require('path');
const { criarCartao } = require('./cartao');
const { COMPILADOS } = require('./lista');
const k = process.env.COMP || 'c1';
const c = COMPILADOS[k];
const NARR = path.resolve(__dirname, '..', '..', c.pasta, 'narracao');
const N = c.quizzes.length;
const tutiOpts = c.gorro ? { gorro: true } : {};
const base = { narrDir: NARR, tutiOpts };
module.exports = {
  roteiro: () =>
    [{ nome: 'abertura', criar: () => criarCartao(Object.assign({ nome: 'abertura', id: `${k}_abertura`, titulo: `${N} QUIZZES!`, cor: c.cor, cor2: c.cor2, icones: c.quizzes.map((q) => q.icone) }, base)) }]
      .concat(c.quizzes.slice(1).map((q, i) => ({ nome: `vinheta${i + 2}`, criar: () => criarCartao(Object.assign({ nome: 'v', id: `${k}_vinheta${i + 2}`, titulo: `QUIZ ${i + 2} DE ${N}!`, sub: q.titulo, cor: q.cor, cor2: q.cor2, icones: [q.icone], extra: 2.6 }, base)) })))
      .concat([{ nome: 'encerramento', criar: () => criarCartao(Object.assign({ nome: 'e', id: `${k}_encerramento`, titulo: 'ESCOLHA O PRÓXIMO!', cor: c.cor, cor2: c.cor2, icones: c.quizzes.map((q) => q.icone), extra: 4.2 }, base)) }]),
};
