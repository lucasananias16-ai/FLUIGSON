'use strict';
/**
 * Efeitos sonoros sintetizados (48 kHz, mono). Suaves de propósito: a voz da
 * Tuti é sempre o som principal.
 */
const RATE = 48000;
const TAU = Math.PI * 2;

const buf = (seconds) => new Float32Array(Math.round(seconds * RATE));

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Nota de sininho: fundamental e dois harmônicos, com queda exponencial. */
function bell(freq, dur, { decay = 5, gain = 1 } = {}) {
  const out = buf(dur);
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    const env = Math.min(1, t / 0.004) * Math.exp(-decay * t);
    out[i] = gain * env * (Math.sin(TAU * freq * t) + 0.35 * Math.sin(TAU * freq * 2.01 * t) + 0.12 * Math.sin(TAU * freq * 3.02 * t));
  }
  return out;
}

function add(dest, src, at = 0, gain = 1) {
  const off = Math.round(at * RATE);
  for (let i = 0; i < src.length && off + i < dest.length; i++) dest[off + i] += src[i] * gain;
  return dest;
}

/** Ruído filtrado com frequência de corte que varia no tempo (para sopros). */
function swish(dur, cutoff, envelope, seed = 1) {
  const out = buf(dur);
  const rnd = seeded(seed);
  let lo = 0;
  let hi = 0;
  for (let i = 0; i < out.length; i++) {
    const k = i / out.length;
    const a = Math.min(0.95, (TAU * cutoff(k)) / RATE);
    const x = rnd() * 2 - 1;
    lo += a * (x - lo);
    hi += a * 0.5 * (lo - hi);
    out[i] = (lo - hi) * envelope(k) * 2.4;
  }
  return out;
}

/** "Plim" do selo da pergunta. */
function plim() {
  const out = buf(0.5);
  add(out, bell(1318.5, 0.45, { decay: 9, gain: 0.5 }));
  add(out, bell(1975.5, 0.4, { decay: 10, gain: 0.3 }), 0.07);
  return out;
}

/** Card pousando. */
function pouso() {
  const out = buf(0.16);
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    const f = 190 - 90 * Math.min(1, t / 0.1);
    out[i] = 0.7 * Math.exp(-26 * t) * Math.sin(TAU * f * t);
  }
  return out;
}

/** Card virando. */
const virada = (seed = 1) =>
  swish(
    0.22,
    (k) => 900 + 2600 * Math.sin(Math.PI * k),
    (k) => Math.pow(Math.sin(Math.PI * k), 1.4) * 0.5,
    seed
  );

/** Tique e taque do relógio. */
function tique(agudo, forte = 1) {
  const out = buf(0.12);
  const f = agudo ? 1150 : 860;
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    out[i] = 0.5 * forte * Math.exp(-48 * t) * (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2.4 * t));
  }
  return out;
}

/** Fim do tempo. */
const fimDoTempo = () => add(add(buf(0.9), bell(880, 0.9, { decay: 4.5, gain: 0.4 })), bell(1320, 0.8, { decay: 5, gain: 0.25 }), 0.02);

/** Acerto: arpejo que sobe, com brilho no final. */
function acerto() {
  const out = buf(1.6);
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => add(out, bell(f, 1.0, { decay: 4.2, gain: 0.34 }), i * 0.1));
  add(out, bell(1568, 0.9, { decay: 5, gain: 0.16 }), 0.4);
  const rnd = seeded(7);
  for (let i = 0; i < 9; i++) add(out, bell(2100 + rnd() * 1900, 0.25, { decay: 16, gain: 0.07 }), 0.45 + i * 0.07);
  return out;
}

/** Sopro de transição. */
const sopro = () =>
  swish(
    0.6,
    (k) => 500 + 3200 * k,
    (k) => Math.pow(Math.sin(Math.PI * k), 1.6) * 0.45,
    11
  );

// ------------------------------------------------------------ instrumentos (Vídeo 28, a Bandinha de Natal)
// Sons mais altos que os efeitos: aqui o som é a pergunta. Todos em dó maior, como a trilha.
const NOTA = { C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5, E6: 1318.51, G6: 1567.98 };

/** Uma badalada de sino: parciais desafinados de propósito, que é o que dá o timbre de metal. */
function badalada(freq, dur = 1.3, gain = 1) {
  const out = buf(dur);
  const parciais = [[1, 1, 3.2], [2.0, 0.55, 4.5], [2.76, 0.4, 5.5], [5.4, 0.22, 8], [8.9, 0.1, 11]];
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    let v = 0;
    for (const [r, g, d] of parciais) v += g * Math.exp(-d * t) * Math.sin(TAU * freq * r * t);
    out[i] = gain * 0.42 * Math.min(1, t / 0.002) * v;
  }
  return out;
}
/** Uma batida de tambor: um "tum" grave que desce de tom, com um estalo de ruído no começo. */
function batida(gain = 1, semente = 3) {
  const out = buf(0.5);
  const rnd = seeded(semente);
  let fase = 0;
  let lo = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    const f = 70 + 90 * Math.exp(-28 * t);
    fase += (TAU * f) / RATE;
    lo += 0.25 * (rnd() * 2 - 1 - lo);
    out[i] = gain * (0.95 * Math.exp(-9 * t) * Math.sin(fase) + 0.5 * Math.exp(-45 * t) * lo) * Math.min(1, t / 0.002);
  }
  return out;
}
/** Uma nota de flauta: quase só a fundamental, com um vibrato leve e um sopro por baixo. */
function notaFlauta(freq, dur, gain = 1, semente = 5) {
  const out = buf(dur + 0.12);
  const rnd = seeded(semente);
  let fase = 0;
  let lo = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    const vib = 1 + 0.006 * Math.sin(TAU * 5.2 * t) * Math.min(1, t / 0.15);
    fase += (TAU * freq * vib) / RATE;
    const env = Math.min(1, t / 0.02) * (t < dur ? 1 : Math.max(0, 1 - (t - dur) / 0.12));
    lo += 0.06 * (rnd() * 2 - 1 - lo); // sopro bem abafado, só para a nota não soar como apito
    out[i] = gain * env * (0.5 * Math.sin(fase) + 0.07 * Math.sin(2 * fase) + 0.03 * Math.sin(3 * fase) + 0.04 * lo);
  }
  return out;
}
/** Uma corda de harpa dedilhada: ataque na hora e os harmônicos sumindo mais depressa que a fundamental. */
function corda(freq, dur = 1.4, gain = 1) {
  const out = buf(dur);
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    let v = 0;
    for (let h = 1; h <= 6; h++) v += (1 / h) * Math.exp(-(1.6 + 1.3 * h) * t) * Math.sin(TAU * freq * h * t);
    out[i] = gain * 0.5 * Math.min(1, t / 0.003) * v;
  }
  return out;
}

/** O sino: "blim, blém". */
const somSino = () => add(add(buf(1.9), badalada(NOTA.E6, 1.2)), badalada(NOTA.C6, 1.4), 0.45);
/** O tambor: "tum, tum-tum". */
const somTambor = () => add(add(add(buf(1.4), batida(1, 3)), batida(0.8, 4), 0.42), batida(1, 5), 0.62);
/** A flauta: três notas subindo, "tu, tu, tuuu". */
const somFlauta = () => add(add(add(buf(1.7), notaFlauta(NOTA.G5, 0.24)), notaFlauta(NOTA.A5, 0.24), 0.32), notaFlauta(NOTA.C6, 0.7), 0.64);
/** A harpa: as cordas dedilhadas de baixo para cima. */
const somHarpa = () => {
  const out = buf(2.2);
  [NOTA.C4, NOTA.E4, NOTA.G4, NOTA.C5, NOTA.E5, NOTA.G5, NOTA.C6].forEach((f, i) => add(out, corda(f, 1.3, 0.8), i * 0.11));
  return out;
};

/**
 * A musiquinha da bandinha no encerramento: 4 compassos a 96 batidas por
 * minuto. Os quatro instrumentos tocam do começo ao fim, todos em cima da
 * batida (nenhuma nota fora do tempo):
 *  - o tambor bate em todas as batidas, mais forte na 1 e na 3;
 *  - a harpa toca o acorde do compasso em todas as batidas (dó, fá, sol, dó);
 *  - a flauta leva a melodia, uma nota por batida;
 *  - o sino dobra a melodia, uma oitava acima, na 1 e na 3 de cada compasso.
 * A melodia só usa notas do acorde de cada compasso.
 */
function bandinha() {
  const B = 60 / 96;
  const F = { F4: 349.23, B4: 493.88, F5: 698.46, B5: 987.77, D6: 1174.66 };
  const hz = (n) => NOTA[n] || F[n];
  const out = buf(16 * B + 2);
  const acordes = [['C4', 'E4', 'G4'], ['F4', 'A4', 'C5'], ['G4', 'B4', 'D5'], ['C4', 'E4', 'G4']];
  // uma nota por batida; a última dura duas
  const melodia = ['E5', 'G5', 'E5', 'C5', 'F5', 'A5', 'F5', 'C5', 'G5', 'B5', 'G5', 'D5', 'E5', 'G5', 'C6', null];
  for (let b = 0; b < 16; b++) {
    const t = b * B;
    const forte = b % 2 === 0;
    add(out, batida(forte ? 0.8 : 0.5, 3 + b), t);
    for (const n of acordes[Math.floor(b / 4)]) add(out, corda(hz(n), 0.9, forte ? 0.4 : 0.3), t);
    const n = melodia[b];
    if (n) {
      add(out, notaFlauta(hz(n), (b === 14 ? 2 : 1) * B * 0.9, 0.7), t);
      if (forte) add(out, badalada(hz(n) * 2, 0.9, 0.42), t);
    }
  }
  // o acorde final, com todos juntos
  const fim = 16 * B;
  add(out, batida(0.8, 30), fim);
  for (const n of ['C4', 'E4', 'G4', 'C5']) add(out, corda(hz(n), 1.6, 0.4), fim);
  add(out, badalada(NOTA.C6, 1.6, 0.5), fim);
  return out;
}

module.exports = { RATE, plim, pouso, virada, tique, fimDoTempo, acerto, sopro, bell, add, buf, somSino, somTambor, somFlauta, somHarpa, bandinha, badalada, batida, notaFlauta, corda, NOTA };
