'use strict';
/**
 * Conferência do vídeo final, antes de entregar:
 *  1. duração, volume (perto de −15,6 LUFS) e pico (abaixo de −0,5 dBFS);
 *  2. nenhuma tela preta (0,5 s) nem imagem parada (3 s);
 *  3. cada fala no instante previsto (compara o envelope do áudio final com o de cada WAV);
 *  4. legendas com o mesmo texto da narração, na mesma ordem.
 *
 * Uso: node ferramentas/conferir.js <vídeo> <pasta do vídeo> <nome do arquivo final>
 *   ex.: node ferramentas/conferir.js v21/video_v2.js v21-biblico-daniel v21_daniel_e_os_leoes_v2
 *
 * O MP4 é lido de _rascunho/video/<nome>.mp4 e a legenda de <pasta>/legendas/<nome>.srt.
 * O que isto não mede: o tom da voz e o gosto da mixagem. Isso é do ouvido do dono.
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const { execFileSync, spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const A = require(path.join(ROOT, 'src/audio'));
const { narr48 } = require(path.join(ROOT, 'src/anim/mix'));
const { emOrdem } = require(path.join(ROOT, 'src/anim/montar'));

const [video, pasta, nome] = process.argv.slice(2);
if (!video || !pasta || !nome) {
  console.error('uso: node ferramentas/conferir.js <vídeo> <pasta do vídeo> <nome do arquivo final>');
  process.exit(2);
}
const NARR = path.join(ROOT, pasta, 'narracao');
const MP4 = path.join(ROOT, '_rascunho', 'video', nome + '.mp4');
let erros = 0;
const ruim = (msg) => {
  erros++;
  console.log('  ATENÇÃO:', msg);
};
const ff = (args) => spawnSync('ffmpeg', ['-nostats', '-hide_banner', ...args], { encoding: 'utf8', maxBuffer: 1 << 28 }).stderr;

// 1 · formato e volume
const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', MP4], { encoding: 'utf8' }));
const eb = ff(['-i', MP4, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
const resumo = eb.slice(eb.lastIndexOf('Summary:'));
const lufs = parseFloat((resumo.match(/I:\s+(-?[\d.]+) LUFS/) || [])[1]);
const pico = parseFloat((resumo.match(/Peak:\s+(-?[\d.]+) dBFS/) || [])[1]);
console.log(`duração ${Math.floor(dur / 60)}:${String(Math.round(dur % 60)).padStart(2, '0')} | volume ${lufs} LUFS | pico ${pico} dBFS`);
if (Math.abs(lufs + 15.6) > 0.6) ruim('volume longe de −15,6 LUFS');
if (pico > -0.5) ruim('pico acima de −0,5 dBFS');

// 2 · tela preta e imagem parada
const det = ff(['-i', MP4, '-vf', 'blackdetect=d=0.5,freezedetect=d=3', '-an', '-f', 'null', '-']);
const achados = det.split('\n').filter((l) => /black_start|freeze_start/.test(l));
console.log(`tela preta ou imagem parada: ${achados.length}`);
achados.forEach((l) => ruim(l.replace(/^\[[^\]]+\]\s*/, '')));

// 3 · sincronia de cada fala
const tmp = path.join(os.tmpdir(), `conferir_${process.pid}.wav`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', MP4, '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', tmp]);
const fin = A.readWav(tmp).data;
fs.unlinkSync(tmp);
const R = 48000;
const H = 48; // passo de 1 ms
const env = (d, a, b) => {
  const o = [];
  for (let i = a; i < b; i += H) {
    let e = 0;
    for (let j = 0; j < 480; j++) {
      const v = d[i + j] || 0;
      e += v * v;
    }
    o.push(Math.sqrt(e / 480));
  }
  return o;
};
const { lista } = emOrdem(require(path.join(ROOT, 'src', video)).roteiro());
let pior = 0;
let nFalas = 0;
for (const c of lista) {
  for (const fl of c.falas) {
    nFalas++;
    const w = narr48(path.join(NARR, fl.id + '.wav'));
    const ew = env(w, 0, w.length);
    const t = c.t0 + fl.t;
    let best = -1;
    let lag = 0;
    for (let L = -300; L <= 300; L++) {
      const i0 = Math.round((t + L / 1000) * R);
      const ef = env(fin, i0, i0 + w.length);
      let s = 0;
      let a = 0;
      let b = 0;
      for (let i = 0; i < ew.length; i += 4) {
        s += ew[i] * ef[i];
        a += ew[i] * ew[i];
        b += ef[i] * ef[i];
      }
      const r = s / Math.sqrt(a * b + 1e-12);
      if (r > best) {
        best = r;
        lag = L;
      }
    }
    pior = Math.max(pior, Math.abs(lag));
    if (Math.abs(lag) > 15 || best < 0.8) ruim(`${c.nome} ${fl.id}: desvio ${lag} ms, correlação ${best.toFixed(2)}`);
  }
}
console.log(`falas: ${nFalas} | maior desvio: ${pior} ms`);

// 4 · legendas x narração
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const srt = fs.readFileSync(path.join(ROOT, pasta, 'legendas', nome + '.srt'), 'utf8');
const blocos = srt.trim().split(/\n\n+/).map((b) => b.split('\n').slice(2).join(' '));
const falas = JSON.parse(fs.readFileSync(path.join(NARR, 'narracao.json'), 'utf8')).falas;
const ordem = [];
for (const c of lista) for (const fl of c.falas) ordem.push(falas[fl.id].texto);
const a = norm(blocos.join(' '));
const b = norm(ordem.join(' '));
console.log(`legendas: ${blocos.length} | texto igual ao da narração: ${a === b}`);
if (a !== b) {
  let i = 0;
  while (a[i] === b[i]) i++;
  ruim(`legenda difere em ${JSON.stringify(a.slice(Math.max(0, i - 30), i + 60))}; narração: ${JSON.stringify(b.slice(Math.max(0, i - 30), i + 60))}`);
}
console.log(erros ? `\n${erros} ponto(s) para olhar` : '\ntudo certo');
process.exit(erros ? 1 : 0);
