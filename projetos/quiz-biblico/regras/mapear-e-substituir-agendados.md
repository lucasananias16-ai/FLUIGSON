# Quizzito: mapear e substituir os vídeos agendados no YouTube Studio

> Instrução para o Claude executar no navegador (Claude in Chrome), no canal **Quizzito (@QuizzitoKids)**.
> Etapa 1: só mapear e devolver a lista. Etapa 2: substituir, quando os vídeos novos estiverem prontos na pasta. Etapa 3: ajustar os já publicados.

---

## Etapa 1: Mapear os agendados (somente leitura, não altera nada)

1. Abrir `https://studio.youtube.com` → **Conteúdo**.
2. Na aba **Vídeos**: aplicar o filtro **Visibilidade = Programado** (ou ordenar por data e olhar a coluna "Visibilidade").
3. Repetir na aba **Shorts**.
4. Para cada vídeo programado, abrir **Detalhes** e anotar:
   - Título atual
   - Tipo (Longo / Short)
   - Data e hora de publicação agendada
   - Playlist(s)
   - ID do vídeo (o trecho depois de `/video/` na URL)
   - Número da pasta correspondente no Drive (`G:\Meu Drive\Pv\Nova pasta\<nº>`), cruzando pelo nome do arquivo MP4
   - Se o vídeo longo tem os 3 Shorts dele também agendados
5. **Devolver ao Lucas uma tabela** ordenada pela data agendada:

| # | Data/hora agendada | Tipo | Título atual | Playlist | Pasta Drive | ID do vídeo | Prioridade |
|---|---|---|---|---|---|---|---|

   - **Prioridade 1**: publica nas próximas 72 h. Refazer primeiro.
   - **Prioridade 2**: depois disso.
   - Shorts: marcar "manter" (Shorts não têm a abertura longa; só revisar se o 1º segundo não tiver gancho).
6. **Parar aqui** e esperar o Lucas recriar os vídeos no Claude Code (padrão do arquivo `padrao-novos-videos-quizzito.md`).

---

## Etapa 2: Substituir (quando o Lucas avisar que os novos estão na pasta)

Para cada vídeo da tabela, na ordem de prioridade:

1. Ler na pasta numerada: o novo `*_v2.mp4`, o `.srt` novo, as miniaturas `v?_thumbnail_A/B/C.png` e o `v?_titulo_descricao_tags.txt`.
2. **Subir o novo vídeo** (o Lucas seleciona o MP4 manualmente no Studio e avisa "enviei"; o navegador só envia arquivos de até 3,8 MB):
   - Título **sem numeração** (do .txt)
   - Descrição e tags do .txt
   - Miniatura A como principal e, se disponível, **Testar e comparar** com A, B e C
   - Público: **"Sim, é conteúdo para crianças"**
   - Mesma(s) **playlist(s)** do vídeo antigo
   - Legenda: enviar o `.srt` novo
   - **Programar para a mesma data e hora** do vídeo antigo (regra fixa: longos às 17h; o longo de sábado às 8h)
3. Conferir que o novo ficou com o status "Programado", na data certa e na playlist certa.
4. **Antes de excluir o antigo, confirmar com o Lucas** (mostrar título, data e ID). A exclusão é permanente.
5. Excluir o vídeo antigo agendado: Conteúdo → marcar o vídeo → Mais ações → Excluir permanentemente.
6. Atualizar a tabela com o status "Substituído" e o ID novo.

**Regra de cadência (não quebrar):** tem que haver upload (longo ou Short) **todos os dias**. Longos na segunda, quarta, sexta e sábado. Cada longo tem 3 Shorts: longo de segunda, quarta ou sexta → um Short no dia do longo e um em cada um dos 2 dias seguintes; longo de sábado → os 3 Shorts no mesmo dia. Se um vídeo novo não ficar pronto a tempo, **manter o antigo agendado** e trocar só o título e a miniatura.

---

## Etapa 3: Já publicados com tráfego (Natal 4, 5 e 6)

Não apagar nem reenviar (perde o histórico de visualizações e impressões).

1. **Miniatura e título**: trocar pelo padrão novo (Detalhes → miniatura → Testar e comparar com A, B e C). Isso não zera nada.
2. **Cortar a abertura parada** no **Editor** do Studio (Cortar → remover de 0:00 até o início do desafio 1, cerca de 0:13 a 0:15). O link e as visualizações continuam.
3. Depois que o corte for processado, **reenviar o .srt adiantado** pelo mesmo número de segundos cortados (pedir para o Claude gerar o .srt ajustado a partir do original da pasta).
4. Conferir em 48 h, em Insights → Engajamento: "Ainda assistindo em 0:30" (meta acima de 50%; antes era 25%).
