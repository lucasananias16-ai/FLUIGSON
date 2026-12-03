'use strict';
/**
 * Folha de conferência de uma cena: fotos em instantes escolhidos, lado a
 * lado, para olhar a cena sem renderizar o vídeo.
 *
 * Uso: node ferramentas/folha.js <vídeo> <cena> <tempos> [saida.png] [colunas] [largura]
 *   <vídeo>   arquivo de montagem dentro de `src`, como v21/video_v2.js
 *   <cena>    nome da cena no roteiro do vídeo (d1, gancho, encerramento...)
 *   <tempos>  separados por vírgula, em segundos ou pelos nomes da linha do
 *             tempo da cena: "0,pergunta+1,contagem+3,revela+1.5,numeros[2]+0.3,fim-0.5";
 *             ou "auto:6" para seis fotos espalhadas pela cena
 *
 * Sem `saida.png`, grava em _rascunho/folhas/<vídeo>_<cena>.png. Imprime a
 * linha do tempo (T) da cena, que diz quais nomes existem.
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const { stills } = require(path.join(ROOT, 'src/anim/render'));

(async () => {
  const [video, nome, tempos, saida, colunas = '3', largura = '640'] = process.argv.slice(2);
  if (!video || !nome || !tempos) throw new Error('uso: node ferramentas/folha.js <vídeo> <cena> <tempos> [saida.png] [colunas] [largura]');
  const item = require(path.join(ROOT, 'src', video)).roteiro().find((x) => x.nome === nome);
  if (!item) throw new Error(`o vídeo ${video} não tem a cena ${nome}`);
  const s = item.criar(0);
  let ts;
  if (tempos.startsWith('auto:')) {
    const n = +tempos.slice(5);
    ts = Array.from({ length: n }, (_, i) => ((i + 0.5) * s.dur) / n);
  } else {
    ts = tempos.split(',').map((x) => {
      const m = x.match(/^([a-zA-Z]\w*)(?:\[(\d+)\])?([+-][\d.]+)?$/);
      if (!m) return parseFloat(x);
      let base = m[1] === 'fim' ? s.dur : s.T[m[1]];
      if (m[2] !== undefined) base = base[+m[2]];
      if (base === undefined) throw new Error('tempo desconhecido: ' + x);
      return base + (m[3] ? parseFloat(m[3]) : 0);
    });
  }
  const out = path.resolve(saida || path.join(ROOT, '_rascunho', 'folhas', `${video.replace(/[\/.]/g, '_')}_${nome}.png`));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const dir = path.join(path.dirname(out), 'folha_' + path.basename(out, '.png'));
  fs.rmSync(dir, { recursive: true, force: true });
  const files = await stills(s, ts, dir, nome);
  const cols = Math.min(+colunas, files.length);
  const rows = Math.ceil(files.length / cols);
  const w = +largura;
  const h = Math.round((w * 9) / 16);
  const lst = path.join(dir, 'lista.txt');
  fs.writeFileSync(lst, files.map((f) => `file '${f}'\nduration 1`).join('\n') + '\n');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-vf', `scale=${w}:${h},tile=${cols}x${rows}:padding=6:margin=6:color=white`, '-frames:v', '1', out]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(nome, 'dur', s.dur.toFixed(2), 'tempos', ts.map((t) => t.toFixed(2)).join(' '));
  console.log('T', JSON.stringify(s.T, (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v)));
  console.log(out);
})().catch((e) => {
  console.error('ERRO', e.message);
  process.exit(1);
});
