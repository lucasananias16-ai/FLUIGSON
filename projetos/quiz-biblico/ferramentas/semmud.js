'use strict';
/**
 * "Sem mudanças": confere se as cenas dos vídeos já entregues continuam
 * idênticas depois de mexer em código compartilhado (src/anim, src/art,
 * src/kit.js, src/tuti.js, cenas e roteiros).
 *
 * Cada cena tem uma impressão digital (a mesma que `montar` usa para decidir
 * se renderiza de novo). As digitais aprovadas ficam em
 * `ferramentas/digitais.json`, dentro do repositório, então a conferência
 * funciona numa sessão nova, sem os vídeos renderizados.
 *
 * Uso:
 *   node ferramentas/semmud.js                 confere todos os vídeos registrados
 *   node ferramentas/semmud.js v20 v21         confere só esses
 *   node ferramentas/semmud.js --gravar v25/video.js   registra (ou atualiza) um vídeo aprovado
 *
 * Um vídeo é o arquivo de montagem dentro de `src`, como `v20/video_v3.js`;
 * "v20" sozinho quer dizer todos os registrados que começam com `v20/`.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { emOrdem, digest } = require(path.join(ROOT, 'src/anim/montar'));
const ARQ = path.join(__dirname, 'digitais.json');

const base = fs.existsSync(ARQ) ? JSON.parse(fs.readFileSync(ARQ, 'utf8')) : {};
const args = process.argv.slice(2);
const gravar = args.includes('--gravar');
const pedidos = args.filter((a) => !a.startsWith('--'));

function digitais(video) {
  const m = require(path.join(ROOT, 'src', video));
  if (!m.roteiro) throw new Error(`${video} não exporta roteiro()`);
  const out = {};
  for (const c of emOrdem(m.roteiro()).lista) out[c.nome] = digest(c);
  return out;
}

if (gravar) {
  if (!pedidos.length) throw new Error('diga o arquivo do vídeo, como v25/video.js');
  for (const v of pedidos) {
    base[v] = digitais(v);
    console.log(v, 'registrado:', Object.keys(base[v]).length, 'cenas');
  }
  const ordenado = Object.fromEntries(Object.keys(base).sort((a, b) => a.localeCompare(b, 'pt', { numeric: true })).map((k) => [k, base[k]]));
  fs.writeFileSync(ARQ, JSON.stringify(ordenado, null, 1) + '\n');
} else {
  const lista = Object.keys(base).filter((v) => !pedidos.length || pedidos.some((p) => v === p || v.startsWith(p + '/')));
  if (!lista.length) throw new Error('nenhum vídeo registrado com esse nome');
  let mudou = 0;
  for (const v of lista) {
    const agora = digitais(v);
    const nomes = new Set([...Object.keys(base[v]), ...Object.keys(agora)]);
    const dif = [...nomes].filter((n) => base[v][n] !== agora[n]);
    if (dif.length) mudou++;
    console.log(v, dif.length ? 'MUDOU: ' + dif.join(', ') : `sem mudanças (${nomes.size} cenas)`);
  }
  process.exit(mudou ? 1 : 0);
}
