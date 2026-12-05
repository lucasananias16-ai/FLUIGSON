'use strict';
/**
 * Monta um compilado (`regras/compilados-quizzito.md`): junta os quizzes já
 * prontos, sem a abertura e o encerramento de cada um, com a abertura, as
 * vinhetas e o encerramento novos no meio.
 *
 * Uso: node src/compilados/montar.js <c1|c2|c3>
 *
 * Precisa dos MP4 finais dos quizzes em _rascunho/video (se faltar algum,
 * rode antes o `video.js` dele). Passos:
 *  1. renderiza as cenas novas (um vídeo só, com a trilha contínua) e corta cada uma;
 *  2. corta cada quiz do começo do 1º desafio até o começo do encerramento
 *     (o último quiz fica com o encerramento inteiro);
 *  3. iguala o volume de todos os trechos e emenda;
 *  4. junta as legendas, com os tempos deslocados, e grava o mapa do compilado.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const { montar } = require('../anim/montar');
const { criarCartao } = require('./cartao');
const { COMPILADOS } = require('./lista');

const ROOT = path.resolve(__dirname, '..', '..');
const VID = path.join(ROOT, '_rascunho', 'video');
const ALVO = -15.6; // volume de todos os trechos, em LUFS
const FPS = 30;

const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]);
const duracao = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));
function lufs(f, ini, dur) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-ss', String(ini), '-t', String(dur), '-i', f, '-vn', '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
  return parseFloat([...r.stderr.matchAll(/I:\s+(-?[0-9.]+) LUFS/g)].pop()[1]);
}
/** Corta [ini, ini+dur] de `src`, iguala o volume e grava num trecho com o mesmo formato dos outros. */
function trecho(src, ini, dur, out) {
  const quadros = Math.round(dur * FPS);
  const d = quadros / FPS;
  const ganho = ALVO - lufs(src, ini, d);
  ff(['-ss', ini.toFixed(3), '-t', d.toFixed(3), '-i', src,
    '-vf', `fps=${FPS},format=yuv420p`, '-frames:v', String(quadros),
    '-af', `volume=${ganho.toFixed(2)}dB,afade=t=in:d=0.12,afade=t=out:st=${(d - 0.2).toFixed(3)}:d=0.2,alimiter=limit=0.84:level=false,apad`, '-t', d.toFixed(3),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-video_track_timescale', '15360', out]);
  return { d, ganho };
}

// ---- legendas
const tempo = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
const segundos = (t) => {
  const [h, m, s] = t.replace(',', '.').split(':');
  return +h * 3600 + +m * 60 + parseFloat(s);
};
function lerSrt(file) {
  return fs.readFileSync(file, 'utf8').trim().split(/\r?\n\r?\n+/).map((b) => {
    const l = b.split(/\r?\n/);
    const [a, z] = l[1].split(' --> ');
    return { ini: segundos(a), fim: segundos(z), texto: l.slice(2).join('\n') };
  });
}

async function compilar(k) {
  const c = COMPILADOS[k];
  if (!c) throw new Error('compilado desconhecido: ' + k);
  const PASTA = path.join(ROOT, c.pasta);
  const NARR = path.join(PASTA, 'narracao');
  const TMP = path.join(VID, `trechos-${k}`);
  fs.mkdirSync(TMP, { recursive: true });
  const N = c.quizzes.length;
  const tutiOpts = c.gorro ? { gorro: true } : {};

  // 1. as cenas novas
  const cartao = (nome, id, o) => ({ nome, criar: (t0) => criarCartao(Object.assign({ nome, narrDir: NARR, id, tutiOpts, tGlobal0: t0 }, o)) });
  const fala = (id) => JSON.parse(fs.readFileSync(path.join(NARR, 'narracao.json'), 'utf8')).falas[id].dur;
  const novas = [cartao('abertura', `${k}_abertura`, { titulo: `${N} QUIZZES!`, cor: c.cor, cor2: c.cor2, icones: c.quizzes.map((q) => q.icone) })];
  c.quizzes.slice(1).forEach((q, i) => {
    const id = `${k}_vinheta${i + 2}`;
    novas.push(cartao(`vinheta${i + 2}`, id, { titulo: `QUIZ ${i + 2} DE ${N}!`, sub: q.titulo, cor: q.cor, cor2: q.cor2, icones: [q.icone], extra: Math.max(0.9, 4.6 - 0.5 - fala(id)) }));
  });
  novas.push(cartao('encerramento', `${k}_encerramento`, { titulo: 'ESCOLHA O PRÓXIMO!', cor: c.cor, cor2: c.cor2, icones: c.quizzes.map((q) => q.icone), extra: 8 - 0.5 - fala(`${k}_encerramento`) }));
  const r = await montar({ nome: `${c.nome}_novas`, pasta: c.pasta, roteiro: novas, trechos: `trechos-${k}-novas`, mapa: 'mapa-das-cenas-novas.json' });
  const srcNovas = r.final;
  const cena = (nome) => r.lista.find((x) => x.nome === nome);
  const srtNovas = lerSrt(path.join(PASTA, 'legendas', `${c.nome}_novas.srt`));

  // 2. a ordem dos trechos
  const plano = [{ tipo: 'nova', nome: 'abertura' }];
  c.quizzes.forEach((q, i) => {
    if (i > 0) plano.push({ tipo: 'nova', nome: `vinheta${i + 1}` });
    plano.push({ tipo: 'quiz', q, ultimo: i === N - 1, n: i + 1 });
  });
  plano.push({ tipo: 'nova', nome: 'encerramento' });

  // 3. corta, iguala o volume e anota as legendas
  let t = 0;
  const arquivos = [];
  const legendas = [];
  const mapa = [];
  plano.forEach((p, i) => {
    const out = path.join(TMP, `${String(i).padStart(2, '0')}.mp4`);
    let src, ini, dur, cues, rotulo;
    if (p.tipo === 'nova') {
      const s = cena(p.nome);
      [src, ini, dur, cues, rotulo] = [srcNovas, s.t0, s.dur, srtNovas, p.nome];
    } else {
      const m = JSON.parse(fs.readFileSync(path.join(ROOT, p.q.pasta, p.q.mapa), 'utf8'));
      const a = m.cenas.find((x) => x.cena === p.q.inicio).inicio;
      const z = p.ultimo ? m.duracao : m.cenas.find((x) => x.cena === 'encerramento').inicio;
      [src, ini, dur, cues, rotulo] = [path.join(VID, `${p.q.mp4}.mp4`), a, z - a, lerSrt(path.join(ROOT, p.q.pasta, 'legendas', `${p.q.srt}.srt`)), `quiz${p.n}`];
      if (!fs.existsSync(src)) throw new Error(`falta o vídeo ${src}`);
    }
    const { d, ganho } = trecho(src, ini, dur, out);
    for (const cu of cues) if (cu.ini >= ini - 0.01 && cu.ini < ini + d - 0.05) legendas.push({ ini: t + cu.ini - ini, fim: Math.min(t + d, t + cu.fim - ini), texto: cu.texto });
    mapa.push({ trecho: rotulo, titulo: p.q ? p.q.nome : null, inicio: +t.toFixed(3), duracao: +d.toFixed(3), ganho: +ganho.toFixed(2) });
    console.log(`${rotulo.padEnd(13)} ${d.toFixed(2).padStart(7)} s  ganho ${ganho.toFixed(1)} dB`);
    arquivos.push(out);
    t += d;
  });

  // 4. emenda (os trechos têm todos o mesmo formato)
  const lst = path.join(TMP, 'lista.txt');
  fs.writeFileSync(lst, arquivos.map((f) => `file '${f}'`).join('\n') + '\n');
  const final = path.join(VID, `${c.nome}.mp4`);
  ff(['-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', final]);

  fs.mkdirSync(path.join(PASTA, 'legendas'), { recursive: true });
  fs.writeFileSync(path.join(PASTA, 'legendas', `${c.nome}.srt`), legendas.map((l, i) => `${i + 1}\n${tempo(l.ini)} --> ${tempo(l.fim)}\n${l.texto}\n`).join('\n'));
  fs.writeFileSync(path.join(PASTA, 'mapa-do-compilado.json'), JSON.stringify({ duracao: +t.toFixed(3), duracaoReal: +duracao(final).toFixed(3), trechos: mapa }, null, 2) + '\n');
  const mm = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  console.log(`\n${final}\nduração ${mm(t)} (arquivo: ${duracao(final).toFixed(2)} s) | ${legendas.length} legendas`);
  return { final, t };
}

module.exports = { compilar };

if (require.main === module) {
  compilar(process.argv[2]).catch((e) => {
    console.error('ERRO:', e.stack);
    process.exit(1);
  });
}
