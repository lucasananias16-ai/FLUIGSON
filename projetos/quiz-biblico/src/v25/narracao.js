'use strict';
/**
 * Vídeo 25 — gera a narração com a mesma voz dos outros vídeos.
 *
 * Uso: GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/v25/narracao.js [ids...] [--refazer] [--nova-tomada]
 *
 * O funcionamento está em src/narrar.js. Falas cortadas em partes: as
 * perguntas com opções, a contagem até sete e a pergunta de abertura (duas cores).
 */
const path = require('path');
const { narrar } = require('../narrar');
const roteiro = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const TRES_OPCOES = { partes: 4, pausas: [0.9, 1.0, 1.0] };
const DUAS_FRASES = { partes: 5, pausas: [0.5, 0.9, 1.0, 1.0] }; // duas frases e as três opções
const PARTES = {
  v25_p1_pergunta: { partes: 4, pausas: [0.2, 0.5, 0.6], minParte: 0.15 }, // "Ih!", a pergunta e as duas cores
  v25_p2_contagem: { partes: 7, pausas: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7], minParte: 0.15 },
  v25_p3_pergunta: TRES_OPCOES,
  v25_p4_pergunta: TRES_OPCOES,
  v25_p5_pergunta: DUAS_FRASES,
  v25_p6_pergunta: { partes: 3, pausas: [0.9, 1.0] },
  v25_p8_pergunta: DUAS_FRASES,
  v25_p9_pergunta: TRES_OPCOES,
  v25_p10_pergunta: { partes: 5, pausas: [0.5, 0.8, 0.9, 0.9] },
  v25_p11_pergunta: TRES_OPCOES,
  v25_p12_pergunta: DUAS_FRASES,
};

function falas() {
  const lista = []; // o vídeo começa direto no desafio 1, sem abertura
  for (const n of Object.keys(roteiro.desafios)) {
    const d = roteiro.desafios[n];
    if (d.mostrar) lista.push({ id: `v25_p${n}_mostrar`, texto: d.mostrar, tipo: 'fala' });
    lista.push({ id: `v25_p${n}_pergunta`, texto: d.pergunta, tipo: 'pergunta', vozTexto: d.perguntaVoz });
    if (d.contagem) lista.push({ id: `v25_p${n}_contagem`, texto: d.contagem, tipo: 'fala' });
    lista.push({ id: `v25_p${n}_resposta`, texto: d.resposta, tipo: 'fala', vozTexto: d.respostaVoz });
  }
  // versão 2 (padrão novo): falas a mais, gravadas na mesma pasta
  if (roteiro.v2) for (const [k, texto] of Object.entries(roteiro.v2)) lista.push({ id: `v25_v2_${k}`, texto, tipo: 'fala' });
  for (const [k, texto] of Object.entries(roteiro.shorts || {})) lista.push({ id: `v25_s_${k}`, texto, tipo: 'fala' });
  return lista.map((f) => Object.assign(f, PARTES[f.id] || {}));
}

module.exports = { falas };

if (require.main === module) {
  narrar({
    falas: falas(),
    voz: roteiro.voz,
    outDir: path.join(ROOT, 'v25-natal-luzes', 'narracao'),
    takesDir: path.join(ROOT, '_rascunho', 'narracao'),
    args: process.argv.slice(2),
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
