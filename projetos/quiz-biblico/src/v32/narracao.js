'use strict';
/**
 * Vídeo 32 — gera a narração com a mesma voz dos outros vídeos.
 *
 * Uso: GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/v32/narracao.js [ids...] [--refazer] [--nova-tomada]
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
  v32_p2_contagem: { partes: 7, pausas: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7], minParte: 0.15 },
  v32_p3_pergunta: TRES_OPCOES,
  v32_p4_pergunta: TRES_OPCOES,
  v32_p6_pergunta: { partes: 3, pausas: [0.9, 1.0] },
  v32_p8_pergunta: DUAS_FRASES,
  v32_p9_pergunta: TRES_OPCOES,
  v32_p11_pergunta: TRES_OPCOES,
  v32_p12_pergunta: DUAS_FRASES,
  v32_p13_contagem: { partes: 3, pausas: [1.1, 1.1], minParte: 0.15 }, // um número por parte, com tempo para a criança esticar os braços
  v32_p14_pergunta: TRES_OPCOES,
  v32_p16_pergunta: { partes: 3, pausas: [0.7, 0.8] }, // a frase, "é verdade?" e "ou é brincadeira?"
};

function falas() {
  const lista = []; // o vídeo começa direto no desafio 1, sem abertura
  for (const n of Object.keys(roteiro.desafios)) {
    const d = roteiro.desafios[n];
    if (d.mostrar) lista.push({ id: `v32_p${n}_mostrar`, texto: d.mostrar, tipo: 'fala' });
    lista.push({ id: `v32_p${n}_pergunta`, texto: d.pergunta, tipo: 'pergunta', vozTexto: d.perguntaVoz });
    if (d.contagem) lista.push({ id: `v32_p${n}_contagem`, texto: d.contagem, tipo: 'fala' });
    lista.push({ id: `v32_p${n}_resposta`, texto: d.resposta, tipo: 'fala', vozTexto: d.respostaVoz });
  }
  // versão 2 (padrão novo): falas a mais, gravadas na mesma pasta
  if (roteiro.v2) for (const [k, texto] of Object.entries(roteiro.v2)) lista.push({ id: `v32_v2_${k}`, texto, tipo: 'fala' });
  for (const [k, texto] of Object.entries(roteiro.shorts || {})) lista.push({ id: `v32_s_${k}`, texto, tipo: 'fala' });
  return lista.map((f) => Object.assign(f, PARTES[f.id] || {}));
}

module.exports = { falas };

if (require.main === module) {
  narrar({
    falas: falas(),
    voz: roteiro.voz,
    outDir: path.join(ROOT, 'v32-biblico-zaqueu', 'narracao'),
    takesDir: path.join(ROOT, '_rascunho', 'narracao'),
    args: process.argv.slice(2),
  }).catch((e) => {
    console.error('ERRO:', e.message);
    process.exit(1);
  });
}
