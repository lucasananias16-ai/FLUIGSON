'use strict';
/**
 * Vídeo 37 — gera a narração com a mesma voz dos outros vídeos.
 *
 * Uso: GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/v37/narracao.js [ids...] [--refazer] [--nova-tomada]
 *
 * O funcionamento está em src/narrar.js. As perguntas com opções são cortadas
 * em partes (pergunta e cada opção); as contagens, um número por parte.
 */
const path = require('path');
const { narrar } = require('../narrar');
const roteiro = require('./roteiro');

const ROOT = path.resolve(__dirname, '..', '..');
const TRES_OPCOES = { partes: 4, pausas: [0.9, 1.0, 1.0] };
const DUAS_FRASES = { partes: 5, pausas: [0.5, 0.9, 1.0, 1.0] }; // duas frases e as três opções
const PARTES = {
  v37_p2_contagem: { partes: 6, pausas: [0.7, 0.7, 0.7, 0.7, 0.7], minParte: 0.15 },
  v37_p3_pergunta: TRES_OPCOES,
  v37_p4_pergunta: TRES_OPCOES,
  v37_p6_pergunta: { partes: 3, pausas: [0.7, 0.9] }, // a pergunta, "a da esquerda" e "ou a da direita?"
  v37_p9_pergunta: TRES_OPCOES,
  v37_p10_pergunta: { partes: 5, pausas: [0.5, 0.8, 0.9, 0.9] },
  v37_p11_pergunta: TRES_OPCOES,
  v37_p12_pergunta: DUAS_FRASES,
  v37_p13_contagem: { partes: 3, pausas: [1.0, 1.0], minParte: 0.15 }, // um "fuu" por sopro
  v37_p14_pergunta: TRES_OPCOES,
  v37_p15_pergunta: { partes: 3, pausas: [0.5, 0.6] }, // a pergunta e as duas opções
};

function falas() {
  const lista = []; // o vídeo começa direto no desafio 1, sem abertura
  for (const n of Object.keys(roteiro.desafios)) {
    const d = roteiro.desafios[n];
    if (d.mostrar) lista.push({ id: `v37_p${n}_mostrar`, texto: d.mostrar, tipo: 'fala' });
    lista.push({ id: `v37_p${n}_pergunta`, texto: d.pergunta, tipo: 'pergunta', vozTexto: d.perguntaVoz });
    if (d.contagem) lista.push({ id: `v37_p${n}_contagem`, texto: d.contagem, tipo: 'fala' });
    lista.push({ id: `v37_p${n}_resposta`, texto: d.resposta, tipo: 'fala', vozTexto: d.respostaVoz });
  }
  // versão 2 (padrão novo): falas a mais, gravadas na mesma pasta
  if (roteiro.v2) for (const [k, texto] of Object.entries(roteiro.v2)) lista.push({ id: `v37_v2_${k}`, texto, tipo: 'fala' });
  for (const [k, texto] of Object.entries(roteiro.shorts || {})) lista.push({ id: `v37_s_${k}`, texto, tipo: 'fala' });
  return lista.map((f) => Object.assign(f, PARTES[f.id] || {}));
}

module.exports = { falas };

if (require.main === module) {
  narrar({
    falas: falas(),
    voz: roteiro.voz,
    outDir: path.join(ROOT, 'v37-biblico-bom-samaritano', 'narracao'),
    takesDir: path.join(ROOT, '_rascunho', 'narracao'),
    args: process.argv.slice(2),
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
