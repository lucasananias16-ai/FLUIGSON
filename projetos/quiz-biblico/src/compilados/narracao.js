'use strict';
/**
 * Compilados — grava as falas novas da Tuti (abertura, vinhetas e encerramento)
 * de cada compilado, com a mesma voz dos outros vídeos.
 *
 * Uso: GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/compilados/narracao.js <c1|c2|c3> [ids...] [--nova-tomada]
 */
const path = require('path');
const { narrar } = require('../narrar');
const { COMPILADOS } = require('./lista');

const ROOT = path.resolve(__dirname, '..', '..');
const VOZ = { nome: 'pt-BR-Chirp3-HD-Leda', velocidade: 0.94, estilo: 'animada' };

function falas(k) {
  const c = COMPILADOS[k];
  return [{ id: `${k}_abertura`, texto: c.falas.abertura, tipo: 'fala' }]
    .concat(c.falas.vinhetas.map((texto, i) => ({ id: `${k}_vinheta${i + 2}`, texto, tipo: 'fala' })))
    .concat([{ id: `${k}_encerramento`, texto: c.falas.encerramento, tipo: 'fala' }]);
}

module.exports = { falas };

if (require.main === module) {
  const [k, ...args] = process.argv.slice(2);
  if (!COMPILADOS[k]) throw new Error('diga o compilado: ' + Object.keys(COMPILADOS).join(', '));
  narrar({ falas: falas(k), voz: VOZ, outDir: path.join(ROOT, COMPILADOS[k].pasta, 'narracao'), takesDir: path.join(ROOT, '_rascunho', 'narracao'), args }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
