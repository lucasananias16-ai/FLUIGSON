# Quizzito — Padrão novo de vídeos (retenção + miniatura + título)

> Importar no Claude Code (projeto "Youtube - Quiz infantil"). Vale para **todos os vídeos novos** e para **refazer os agendados que ainda não foram publicados**.
> Origem: análise do YouTube Studio em 19/11/2026.

## 1. Por que mudar (dados reais do canal)

- O Quiz de Natal 5 recebeu 32 mil impressões dos vídeos sugeridos, mas **31% das crianças saíram até 0:04, 50% até 0:09 e 75% até 0:30**.
- Motivo: os primeiros ~14 s eram a Tuti parada na cozinha, com placa de título ("A Ceia de Natal") e "Oi, amiguinho! A Tuti voltou!". O primeiro desafio só começava em 0:15.
- Os vídeos que seguram (Davi e Golias 55%, Inglês Festa dos Animais 64%) vão direto para a ação.
- Quem chega pelos sugeridos **não conhece a Tuti**. A abertura tem que conquistar essa criança em 3 segundos.

## 2. Abertura obrigatória (primeiros 15 segundos)

| Tempo | O que acontece na tela | Narração (exemplo do Natal 5) |
|---|---|---|
| **0:00–0:02** | Já começa NO desafio 1, com movimento: o objeto do desafio entra/foge/pula, com efeito sonoro. A Tuti reage (pulo, olhos arregalados). | "Socorro! O biscoito fugiu! Você me ajuda a achar?" |
| **0:02–0:05** | O cronômetro aparece imediatamente. A pergunta é fácil (a criança tem que acertar). | "Rápido, aponta pra ele!" |
| **Após o acerto** | Comemoração (confete, Tuti dançando) e o gancho de promessa. | "Você é demais! São 12 desafios, e o último é o mais difícil de todos. Vamos?" |

**Regras da abertura**
- ❌ Sem placa de título ou nome do vídeo na tela (criança de até 7 anos não lê).
- ❌ Sem "Oi, amiguinho" com a Tuti parada. O cumprimento é curto e vai **dentro** da ação.
- ❌ Sem vinheta, logo animado ou introdução antes do desafio 1.
- ✅ A primeira imagem do vídeo (frame 0) já mostra o objeto do desafio em movimento e a Tuti expressiva.
- ✅ O desafio 1 é sempre o mais fácil do vídeo.

## 3. Regras para o vídeo todo

- **Nenhuma cena parada por mais de 2–3 s**: zoom leve, objetos balançando, brilhos, a Tuti piscando ou se mexendo.
- **Barra de progresso "1/12"** sempre visível no topo, para dar vontade de completar.
- **Reganchos**: por volta de 1:00 ("Agora vem um desafio surpresa!") e na metade ("Metade! Você está indo muito bem!").
- **Cumprir a promessa**: o último desafio é anunciado como "o mais difícil" e tem uma comemoração maior.
- **Final**: comemoração de 2–3 s e um convite para o próximo vídeo ("Vem jogar o próximo quiz comigo!"). Deixar 10–15 s finais compatíveis com tela final (área livre para 2 vídeos e a inscrição).
- **Variar os tipos de interação** (achar, contar, sombra, maior/menor, memória) para não ficar repetitivo.

## 4. Miniatura (thumbnail)

**Problema atual:** texto pequeno, cartinhas pequenas e o mesmo layout em todos os vídeos. Resultado: CTR de 1,2%.

**Padrão novo**
- 1280×720, cores bem saturadas, contraste forte, contorno branco grosso nos personagens.
- **Tuti grande**, com expressão forte (espanto, alegria, olhos arregalados). Nunca neutra.
- **No máximo 1–2 palavras**, enormes (fonte bem pesada, amarelo com contorno escuro grosso).
- **Um objeto do quiz gigante** e reconhecível.
- Cena e cor de fundo **diferentes a cada vídeo** (não repetir layout).
- Selo pequeno "QUIZZITO" no canto inferior direito, no lugar do texto grande "QUIZ".

**3 estilos (gerar os 3 para cada vídeo e subir no "Testar e comparar" do Studio)**

| Arquivo | Estilo | Composição |
|---|---|---|
| `v?_thumbnail_A.png` | **Ação ("FUGIU!")** | Tuti espantada à esquerda, objeto gigante correndo à direita com linhas de movimento, palavra de ação no topo, fundo vermelho/raios. |
| `v?_thumbnail_B.png` | **A ou B?** | Dois cartões grandes (A azul / B laranja) com as opções, "?" amarelo gigante no meio, Tuti comemorando embaixo, cronômetro "5" no topo. |
| `v?_thumbnail_C.png` | **Ache! ("CADÊ?")** | Cena cheia de objetos, com o objeto do desafio meio escondido e uma lupa em cima dele. Tuti grande à esquerda e "CADÊ?" no topo. Fundo azul noite com neve. |

Referência pronta: as 3 miniaturas do Natal 5 (`opcao_A_fugiu.png`, `opcao_B_a_ou_b.png`, `opcao_C_cade.png`).

## 5. Título

- ❌ **Sem numeração** ("Quiz de Natal 5:"). Quem chega pelos sugeridos acha que precisa ver os anteriores.
- ✅ Formato: `[Tema] para Crianças [emoji] [Gancho] | Você acerta?`
  - Ex.: `Quiz de Natal para Crianças 🎄 A Ceia e os Doces | Você acerta?`
  - Ex.: `Quiz Bíblico para Crianças 🐳 Jonas e o Grande Peixe | Você acerta?`
- A ordem da série fica só na playlist e na descrição.

## 6. Formatos que mais rendem (planejar no calendário)

- **Compilações de 15–25 min** (ex.: "Quiz Bíblico Completo: 5 histórias"), juntando vídeos já prontos com transições curtas. É o que mais rende tempo assistido (meta de monetização: 4.000 h) e funciona na TV com reprodução automática.
- **Priorizar bíblico e inglês**, que têm a melhor retenção. Natal até 25/12, depois encerra a série sazonal.

## 7. Refazer os agendados (ainda não publicados)

Não refazer o vídeo inteiro:
1. Reeditar **só os primeiros ~15 s** no padrão da seção 2 (remover a placa de título e o cumprimento parado; começar no desafio 1 com movimento).
2. Exportar o novo MP4 com o mesmo nome e um sufixo `_v2` (ex.: `v14_..._v2.mp4`).
3. **Gerar o .srt de novo**, ajustado ao novo tempo (a legenda antiga fica desalinhada).
4. Gerar as 3 miniaturas (seção 4) e o título novo (seção 5) no `v?_titulo_descricao_tags.txt`.
5. Salvar na mesma pasta numerada do Drive (`G:\Meu Drive\Pv\Nova pasta\<nº>`).

## 8. Checklist antes de exportar

- [ ] Frame 0 com o objeto em movimento e a Tuti expressiva
- [ ] Desafio 1 começa até 0:02
- [ ] Sem placa de título e sem cumprimento parado
- [ ] Gancho "12 desafios… o último é o mais difícil" depois do 1º acerto
- [ ] Barra de progresso visível
- [ ] Nenhum trecho parado com mais de 3 s
- [ ] Reganchos em ~1:00 e na metade
- [ ] .srt gerado com o tempo final
- [ ] 3 miniaturas (A/B/C) + título sem número
