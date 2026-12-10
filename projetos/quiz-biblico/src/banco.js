'use strict';
/**
 * Gera `banco-de-perguntas-usadas.md` (regra de variação de 30/11/2026, seção 5):
 * uma linha por desafio de todos os vídeos já feitos, a partir dos roteiros e
 * das listas de desafios. Rode depois de exportar cada vídeo novo.
 *
 * Uso: node src/banco.js
 *
 * `VERSOES` diz qual roteiro vale para cada vídeo (a versão 2 troca a ordem e
 * algumas falas); os vídeos 5, 6 e 7 (inglês) têm outro formato e entram numa
 * nota no fim.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOMES = { 2: 'Davi e Golias', 3: 'Natal de Jesus', 4: 'Papai Noel', 8: 'Oficina dos Duendes', 9: 'Árvore de Natal', 10: 'Renas e o Trenó', 11: 'Ceia e os Doces', 12: 'Boneco de Neve', 13: 'Jonas', 14: 'Jogo da Memória', 15: 'Cartinha', 16: 'Criação do Mundo', 17: 'Natal na Floresta', 18: 'Estações do Ano', 19: 'Natal no Verão', 20: 'Polo Norte', 21: 'Daniel e os Leões', 22: 'Véspera de Natal', 23: 'Reis Magos', 24: 'Ovelhinha Perdida', 25: 'Luzes de Natal', 26: 'Bebê Moisés', 27: 'Presentes de Natal', 28: 'Bandinha de Natal', 32: 'Zaqueu na Árvore', 33: 'Cinco Pães e Dois Peixinhos', 34: 'Jesus Acalma a Tempestade', 35: 'Bichos da Fazenda', 36: 'José e a Túnica Colorida', 37: 'Bom Samaritano', 38: 'Rainha Ester', 39: 'Meios de Transporte' };
const TIPO = { achar: 'T01 achar', contar: 'T02 contar', escolher: 'T03 3 opções', sombra: 'T04 sombra', falta: 'T05 o que falta', falta2: 'T05 o que falta (2 opções)', comparar: 'T06 maior/menor', diferente: 'T07 diferente', sequencia: 'T08 sequência', intruso: 'T09 intruso', memoria: 'T10 cartas', aparece: 'T11 quem chegou primeiro', sumiu: 'T12 quem sumiu', cor: 'memória: de que cor era', qualCor: 'T15 cor', forma: 'T15 forma', quem: 'T03 2 opções', embrulho: 'T04 sombra (embrulho ou cortina, 2 opções)', rabinho: 'T04 pela parte do bicho (2 opções)', som: 'T13 que som é esse', verdade: 'T18 verdade ou brincadeira', corpo: 'T19 faça igual à Tuti', quantos: 'memória: quantos eram' };
const limpa = (s) => String(s || '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();

const linhas = [];
const ligacoes = [];
for (const v of Object.keys(NOMES).map(Number)) {
  const dir = path.join(__dirname, `v${v}`);
  let roteiro;
  let desafios;
  try {
    roteiro = require(path.join(dir, 'roteiro'));
    desafios = require(path.join(dir, 'desafios'));
  } catch (e) {
    continue;
  }
  // posição na tela: `ordemV3`/`ordemV2` (versões reordenadas), `ordem` (vídeos 23 e 24) ou o próprio número
  const ordem = roteiro.ordemV3 || roteiro.ordemV2 || roteiro.ordem || null;
  const lig0 = roteiro.r2 || (roteiro.ordemV3 && roteiro.v3) || roteiro.v2 || {};
  const nova = Boolean(roteiro.r2 || roteiro.ordemV3); // versão refeita pela regra de 30/11
  const itens = desafios.map((d) => ({ d, pos: ordem ? ordem[d.n] : d.n })).filter((x) => x.pos).sort((a, b) => a.pos - b.pos);
  for (const { d, pos } of itens) {
    const r = Object.assign({}, roteiro.desafios[d.n], (roteiro.v2falas || {})[d.n]);
    // falas trocadas na versão nova, guardadas como `p<posição>_pergunta` / `p<posição>_resposta`
    for (const k of ['pergunta', 'resposta']) if (lig0[`p${pos}_${k}`]) r[k] = lig0[`p${pos}_${k}`];
    const opcoes = (d.opcoes || []).map((o) => (o.certa ? `**${o.rotulo}**` : o.rotulo)).join(', ');
    linhas.push(`| ${v} ${NOMES[v]} | ${pos} | ${TIPO[d.tipo] || d.tipo} | ${limpa(r.pergunta)} | ${opcoes || '(cena)'} | ${limpa(r.resposta)} |`);
  }
  const lig = Object.assign(nova ? {} : { abertura: roteiro.abertura, encerramento: roteiro.encerramento }, lig0);
  for (const k of Object.keys(lig)) if (/^p\d+_/.test(k) && nova) delete lig[k];
  ligacoes.push(`| ${v} ${NOMES[v]} | ${Object.entries(lig).filter(([, t]) => t).map(([k, t]) => `*${k}:* ${limpa(t)}`).join(' · ')} |`);
}

const texto = `# Banco de perguntas usadas

Gerado por \`node src/banco.js\` a partir dos roteiros (não editar à mão). Regra de variação de 30/11/2026, seção 5: antes de fechar um roteiro, conferir os 12 desafios e as falas de ligação aqui; depois de exportar, rodar o script de novo.

A opção certa está em negrito. A piada ou fala-chave é o que vem depois do primeiro "!" da resposta.

## Desafios

| Vídeo | Posição | Tipo | Pergunta | Opções | Resposta (com a fala-chave ou piada) |
|---|---|---|---|---|---|
${linhas.join('\n')}

## Falas de ligação

| Vídeo | Falas |
|---|---|
${ligacoes.join('\n')}

## Fora do formato

- Vídeo 1 (Arca de Noé): 8 desafios, roteiro antigo em \`v1-arca-de-noe/\`.
- Vídeos 5, 6 e 7 (inglês: animais, números e cores): aulas com "sua vez", não quizzes de 12 desafios; ver \`src/v5\`, \`src/v6\` e \`src/v7\`.
`;
fs.writeFileSync(path.join(ROOT, 'banco-de-perguntas-usadas.md'), texto);
console.log(`${linhas.length} desafios de ${ligacoes.length} vídeos`);
