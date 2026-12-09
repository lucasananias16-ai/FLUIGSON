# Quizzito — instruções para o Claude

Este é o projeto do canal **Quizzito (@QuizzitoKids)**: quiz infantil no YouTube, para crianças de 3 a 7 anos, com a mascote **Tuti** (uma ovelhinha de lenço azul). Os vídeos são feitos **inteiramente em código** nesta pasta: desenho vetorial, voz sintética, animação quadro a quadro, trilha, legendas, miniatura e textos do YouTube.

Leia este arquivo inteiro antes de qualquer coisa. Ele é curto de propósito e aponta para o resto.

## Onde está cada coisa

| Preciso de... | Arquivo |
|---|---|
| O passo a passo para fazer um vídeo, um Short ou refazer um vídeo | `COMO-FAZER-UM-NOVO-VIDEO.md` |
| Como o código monta um vídeo (cenas, narração, montagem, Shorts) | `ESTRUTURA-DO-CODIGO.md` |
| As regras do canal em vigor (roteiro, variação, Shorts, miniatura) | `regras/README.md` e os arquivos de `regras/`. A mais nova, que vale sobre as outras, é a `estrategia-de-criacao-quizzito-2026-12-09.md` |
| O que já foi feito, datas, pastas do Drive e o que está pendente | `ESTADO-ATUAL.md` |
| Todas as perguntas, opções, respostas e falas já usadas | `banco-de-perguntas-usadas.md` (gerado por `node src/banco.js`) |
| Dias e horários de publicação | `ROTINA-DE-UPLOAD.md` |
| História de cada vídeo e regras de desenho | `README.md` |

## Como falar com o dono do canal

- Responda sempre em **português do Brasil**. Ele costuma ditar por voz: frases soltas ou meio truncadas são normais; interprete pelo contexto.
- Ele não é programador. Fale do vídeo (cena, fala, miniatura), não do código.
- Seja direto: o que ficou pronto, o que mudou em relação ao pedido e o que falta ele fazer.

## Frases combinadas

| Ele diz | O que fazer |
|---|---|
| "bora pro próximo vídeo" | Escolher o tema, escrever `vNN-tema/01-narrativa.md`, fazer commit e apresentar a proposta. Parar e esperar. |
| "executa todas as etapas" | Produzir tudo sem pedir aprovação a cada etapa: roteiro, narração, arte, cenas, conferência, vídeo, miniatura, textos, guia, 3 Shorts, Drive e envio dos arquivos. |
| "pode refazer o VNN" / "pode" | Fazer a versão nova daquele vídeo (ver "Refazer um vídeo" no guia). |

## Regras que não mudam

1. **Chave do Google Cloud.** A voz usa uma chave de conta de serviço. Ela **nunca** é impressa, copiada para o repositório ou incluída em commit. É usada só pela variável `GOOGLE_APPLICATION_CREDENTIALS`. Numa sessão nova a chave não existe: peça ao dono para anexar o arquivo de novo.
2. **Publicação é do dono.** O Claude não acessa o YouTube Studio e não publica. Nunca pedir senha. Entregar o pacote pronto e o guia.
3. **Trocar um vídeo agendado:** o dono sobe o novo e programa; depois mostra título, data e ID do antigo; o Claude confirma **antes** da exclusão, que não tem volta (`regras/mapear-e-substituir-agendados.md`).
4. **Vídeo entregue não muda.** Depois de mexer em código compartilhado, rodar `node ferramentas/semmud.js`: todos têm de sair "sem mudanças". Uma versão nova de um vídeo é sempre um arquivo novo (`video_v2.js`, falas novas com outro prefixo), nunca uma alteração do antigo.
5. **Áudio aprovado não é regravado sem motivo.** A voz é generativa e cada gravação sai diferente.
6. **Olhar todas as cenas** nas folhas de conferência antes de renderizar, inclusive a da sombra e as que "não mudaram".
7. **Dados do dono são privados.** E-mail, conteúdo do Drive e detalhes pessoais não vão para serviços de fora. No Drive, mexer só nas pastas de vídeo dentro de `Pv > Nova pasta`.
8. **Git:** commit e push só no branch de trabalho da sessão. Sem pull request, a não ser que o dono peça. Nada de nome de modelo em commit, código ou arquivo.
9. **Sem personagens de marca** (nomes ou figuras registradas).
10. **Relatar com honestidade:** dizer o que foi medido e o que só o ouvido e o olho do dono confirmam.

## O canal em uma tela

- **Público:** 3 a 7 anos. Não precisa saber ler: tudo é falado e toda opção é um desenho. Sempre elogiar, nunca dizer "errou".
- **Tuti:** ovelhinha de lenço azul. De gorro nos vídeos de Natal (`gorro: true`), sem gorro nos bíblicos e educativos.
- **Voz:** Google TTS, `pt-BR-Chirp3-HD-Leda`, estilo "animada", velocidade 0,94.
- **Tom:** leve e brincalhão.
- **Vídeo longo:** 12 desafios, 5 a 6 minutos, 1920 × 1080, 30 quadros por segundo. Publica às **16h**.
- **Short:** "3 em 1", em pé (1080 × 1920), 15 a 25 s, cronômetro de 3 s, termina em loop. **Um por dia, às 17h.** Três Shorts por vídeo longo, com o nome `vNN_short1`, `vNN_short2`, `vNN_short3`.
- **Título:** `[Tema] para Crianças [emoji] [Gancho] | Você acerta?`, sem número de série.
- **Miniatura:** uma só por vídeo, mostrando o desafio que abre o vídeo.
- **Número do vídeo:** é o número da pasta do Drive (`NN. Tema`), a pedido do dono. Os compilados também ocupam números.
- **Playlists:** Quiz Bíblico Infantil, Quiz de Natal, Aprendendo com a Tuti.

## Ambiente

- Node com Playwright (Chromium já instalado; não instalar outro) e `ffmpeg`/`ImageMagick` na linha de comando.
- Tudo o que é rascunho ou vídeo renderizado fica em `_rascunho/`, que **não entra no repositório**. Numa sessão nova essa pasta começa vazia: os MP4 antigos não existem mais ali, só o que está no Drive e no computador do dono.
- O Drive aceita daqui arquivos de até uns 3 MB. O MP4 vai para o dono pela conversa e ele arrasta para a pasta.
