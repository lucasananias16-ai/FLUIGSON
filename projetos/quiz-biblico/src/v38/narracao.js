'use strict';
/**
 * Vídeo 38 — gera a narração com a mesma voz dos outros vídeos.
 *
 * Uso: GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/v38/narracao.js [ids...] [--refazer] [--nova-tomada]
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
  v38_p2_contagem: { partes: 4, pausas: [0.7, 0.7, 0.7], minParte: 0.15 },
  v38_p3_pergunta: TRES_OPCOES,
  v38_p6_pergunta: { partes: 3, pausas: [0.9, 1.0] },
  v38_p8_pergunta: DUAS_FRASES,
  v38_p11_pergunta: TRES_OPCOES,
  v38_p12_pergunta: DUAS_FRASES,
  v38_p13_contagem: { partes: 4, pausas: [1.0, 0.7, 1.0], minParte: 0.15 }, // abaixa, levanta, abaixa, levanta
  v38_p14_pergunta: TRES_OPCOES,
  v38_p15_pergunta: { partes: 3, pausas: [0.5, 0.6] }, // a pergunta e as duas opções
  v38_p16_pergunta: { partes: 3, pausas: [0.7, 0.8] }, // a frase, "é verdade?" e "ou é brincadeira?"
};

function falas() {
  const lista = []; // o vídeo começa direto no desafio 1, sem abertura
  for (const n of Object.keys(roteiro.desafios)) {
    const d = roteiro.desafios[n];
    if (d.mostrar) lista.push({ id: `v38_p${n}_mostrar`, texto: d.mostrar, tipo: 'fala' });
    lista.push({ id: `v38_p${n}_pergunta`, texto: d.pergunta, tipo: 'pergunta', vozTexto: d.perguntaVoz });
    if (d.contagem) lista.push({ id: `v38_p${n}_contagem`, texto: d.contagem, tipo: 'fala', vozTexto: d.contagemVoz });
    lista.push({ id: `v38_p${n}_resposta`, texto: d.resposta, tipo: 'fala', vozTexto: d.respostaVoz });
  }
  // versão 2 (padrão novo): falas a mais, gravadas na mesma pasta
  if (roteiro.v2) for (const [k, texto] of Object.entries(roteiro.v2)) lista.push({ id: `v38_v2_${k}`, texto, tipo: 'fala' });
  for (const [k, texto] of Object.entries(roteiro.shorts || {})) lista.push({ id: `v38_s_${k}`, texto, tipo: 'fala' });
  return lista.map((f) => Object.assign(f, PARTES[f.id] || {}));
}

module.exports = { falas };

if (require.main === module) {
  narrar({
    falas: falas(),
    voz: roteiro.voz,
    outDir: path.join(ROOT, 'v38-biblico-rainha-ester', 'narracao'),
    takesDir: path.join(ROOT, '_rascunho', 'narracao'),
    args: process.argv.slice(2),
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
