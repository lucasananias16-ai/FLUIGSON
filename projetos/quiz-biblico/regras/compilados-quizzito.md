# Compilados Quizzito (15 a 22 min) — resumo das instruções do dono

O arquivo original, `compilados-quizzito.md`, foi enviado pelo dono em 05/12/2026 e está na raiz da pasta `Pv > Nova pasta` do Drive (id `1syOGfhheVovhEk0mMX8sBwcu8zNDPfrW`). Este é o resumo de trabalho; em caso de dúvida, vale o original.

## Regras gerais

1. Usar só os quizzes listados, sempre a versão mais nova (`_v2`, `_v3`).
2. **Só entra quiz que já esteja público** na data do compilado; senão, usar a reserva.
3. Corte: sem a abertura antiga e sem o encerramento de cada quiz; cada um começa direto no 1º desafio; o encerramento completo fica só no último.
4. Material novo (para não ser conteúdo reutilizado): abertura de até 10 s com a Tuti e o gancho (1º desafio até 0:12); vinheta de 4 a 6 s entre os quizzes, com o cartão "Quiz 2 de 4!", a cor do próximo tema e uma fala nova; encerramento de uns 8 s ("Você acertou tudo? Escolha o próximo quiz!").
5. Duração final de 15 a 22 min. Abaixo de 15, entra a reserva como 5º quiz.
6. Legendas juntas, com os tempos deslocados e as falas novas.
7. Capítulos na descrição, um por quiz, com os tempos reais.
8. Volume igual entre os quizzes.
9. Miniatura: os 4 temas em grade, a Tuti grande, selo "4 QUIZZES" amarelo, fundo diferente das 2 últimas miniaturas, canto de baixo à direita livre, badge QUIZZITO.
10. Publicação: Feito para Crianças, IA = Não, Português (Brasil), Educação, playlist da série. Horários: domingo 9h, terça 16h.

## Os três compilados

| Nº | Pasta no Drive | Publica | Ordem | Reserva | Miniatura |
|---|---|---|---|---|---|
| 1 | `29. Compilado - Animais da Bíblia` | dom 06/12, 9h, Quiz Bíblico Infantil | Arca de Noé, Jonas, Daniel, Criação | Davi e Golias | verde-claro: arca, baleia, leão, sol |
| 2 | `30. Compilado - Natal` | ter 08/12, 16h, Quiz de Natal | Papai Noel, Renas e o Trenó, Árvore de Natal, Boneco de Neve | Oficina dos Duendes | vermelho: gorro, rena, árvore, boneco de neve; Tuti de gorro |
| 3 | `31. Compilado - Histórias da Bíblia` | dom 13/12, 9h, Quiz Bíblico Infantil | Davi e Golias, Ovelhinha Perdida (pública em 09/12), Bebê Moisés (só se público até 13/12), Nascimento de Jesus | Jonas | azul-céu: estilingue, ovelhinha, cestinho, estrela |

As falas da Tuti, os títulos (com reservas) e as tags de cada um estão no original e em `src/compilados/lista.js`.

## Como é feito aqui

`src/compilados/`: `lista.js` (o que entra em cada compilado), `narracao.js` (falas novas), `cartao.js` (abertura, vinhetas, encerramento), `montar.js` (corta, iguala o volume, emenda, junta as legendas), `thumbnail.js` e `pacote-youtube.js`. Tudo o que um compilado produz fica em `compilados/cN-tema/`.

```bash
node src/compilados/montar.js c1
```

O `montar.js` usa os MP4 finais dos quizzes em `_rascunho/video`. Numa sessão nova essa pasta está vazia: antes, renderizar de novo cada quiz com o `video.js` dele.
