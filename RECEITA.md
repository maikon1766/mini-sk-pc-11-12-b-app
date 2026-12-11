# 🧬 Receita para recriar: Mini SK

_Gerada sem IA, lendo 154 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Mini SK
- **Partes de código:** 137 (33 tela, 102 logica, 1 servidor, 0 dados, 1 estilo)
- **Tem servidor (rotas /api):** sim — veja o passo do servidor
- **Peças de fora (bibliotecas):**  + JSON.stringify(principal) + ,  + q + u + q + , child_process, crypto, electron, fs, http, msedge-tts, net, os, path, react, react-dom, sk-mod:, url, wouter, ws

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-00c-ferr-dentro.js← Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LU (era app/js/00c-ferr-dentro.js)
js/15-conta.js        ← Mini SK — 04-conta.js SEM login, SEM nuvem, SEM banco de dados. Tudo f (era app/js/04-conta.js)
js/20-fs.js           ← Mini SK — 10-fs.js Projetos e arquivos. Cada projeto fica salvo no nav (era app/js/10-fs.js)
js/25-zip.js          ← Mini SK — 20-zip.js Lê e cria arquivos .zip SEM biblioteca externa (fu (era app/js/20-zip.js)
js/30-highlight.js    ← Mini SK — 30-highlight.js Cores do código (realce de sintaxe) para HTM (era app/js/30-highlight.js)
js/35-editor.js       ← Mini SK — 40-editor.js O editor de código: abas, cores, números de lin (era app/js/40-editor.js)
js/40-tree.js         ← Mini SK — 50-tree.js Árvore de arquivos: pastas dentro de pastas, cria (era app/js/50-tree.js)
js/45-preview.js      ← Mini SK — 60-preview.js Preview ao vivo, sempre na parte de baixo (pod (era app/js/60-preview.js)
js/50-tsx.js          ← Mini SK — 61-tsx.js ⚛️ Prévia de UM componente .tsx / .jsx (do jeito d (era app/js/61-tsx.js)
js/55-search.js       ← Mini SK — 70-search.js Buscar (e trocar) em todos os arquivos do proje (era app/js/70-search.js)
js/60-ai.js           ← Mini SK — 80-ai.js IA para ajudar a escrever código. - Chaves: cole qu (era app/js/80-ai.js)
js/65-80b-web.js      ← 🌐 Internet para a IA do Mini SK: pesquisar (DuckDuckGo, grátis, sem c (era app/js/80b-web.js)
js/70-gasto.js        ← Mini SK — 81-gasto.js 💰 Quanto a IA está gastando. - Depois de cada r (era app/js/81-gasto.js)
js/75-81b-pronto.js   ← Mini SK — 81b-pronto.js · 🔔 AVISO DE "PRONTO" (18/11) A IA demorou (O (era app/js/81b-pronto.js)
js/80-81c-saldo-voz.js← Mini SK — 81c-saldo-voz.js (05/12) 💳 CRÉDITO: cada resposta da IA já  (era app/js/81c-saldo-voz.js)
js/85-voz.js          ← Mini SK — 83-voz.js 🗣️ Voz e modo conversa (igual ao jurídico): - Voz (era app/js/83-voz.js)
js/90-ponte.js        ← Mini SK — 84-ponte.js 🔗 Ponte com os outros apps (cada um continua se (era app/js/84-ponte.js)
js/91-checkpoints.js  ← Mini SK — 85-checkpoints.js Pontos de volta. Uma "foto" de todos os ar (era app/js/85-checkpoints.js)
js/92-terminal.js     ← Mini SK — 86-terminal.js ⌨️ Terminal leve, ligado à ÁRVORE do projeto. (era app/js/86-terminal.js)
js/93-86b-node.js     ← logica (era app/js/86b-node.js)
js/94-86c-termux.js   ← logica (era app/js/86c-termux.js)
js/95-86d-kits.js     ← logica (era app/js/86d-kits.js)
js/96-86e-atalhos.js  ← Mini SK — 86e-atalhos.js ⚡ Comandos prontos para os terminais (⚡ Node  (era app/js/86e-atalhos.js)
js/97-86f-pasta-viva.js← Mini SK — 86f-pasta-viva.js   (SÓ no Mini SK para PC) 📁 PASTA VIVA: i (era app/js/86f-pasta-viva.js)
js/98-86g-largura.js  ← Mini SK — 86g-largura.js ↔ Arraste a borda esquerda do painel (🤖 IA,  (era app/js/86g-largura.js)
js/98-86g-saude-pc.js ← 🩺 Saúde do computador (só no Mini SK para PC). Um toque: mostra disco (era app/js/86g-saude-pc.js)
js/98-86h-navegador.js← 🌐 Navegador de verdade — abre QUALQUER site sem sair do Mini SK (YouT (era app/js/86h-navegador.js)
js/98-86h-node-extra.js← Mini SK — 86h-node-extra.js Botões a mais no ⚡ Node (peça separada: se (era app/js/86h-node-extra.js)
js/98-86i-comandos-cb.js← Mini SK — 86i-comandos-cb.js · ⚡ OS BOTÕES DO CAÇA-BUG DENTRO DO MINI  (era app/js/86i-comandos-cb.js)
js/98-86i-node-rodar.js← Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BI (era app/js/86i-node-rodar.js)
js/98-banco.js        ← 🗄 Banco de Dados (Neon) dentro do Mini SK (17/11 · 05/12) Duas portas (era app/js/87-banco.js)
js/98-links.js        ← Mini SK — 87-links.js 🔗 Meus Links: guarda os endereços dos seus PWAs (era app/js/87-links.js)
js/98-87b-esquema.js  ← Mini SK — 87b-esquema.js · 📐 ESQUEMA DO PROJETO + 🏷 TECNOLOGIAS (20/ (era app/js/87b-esquema.js)
js/98-87c-ferramentas.js← Mini SK — 87c-ferramentas.js · 🧰 FERRAMENTAS SEM IA (20/11) As ferram (era app/js/87c-ferramentas.js)
js/98-87d-ferr-projeto.js← Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABER (era app/js/87d-ferr-projeto.js)
js/98-87e-ligar.js    ← Mini SK — 87e-ligar.js · 🔗 LIGAR O PROJETO AO BANCO (05/12) O jeito n (era app/js/87e-ligar.js)
js/98-87f-cofre-gh.js ← Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): cha (era app/js/87f-cofre-gh.js)
js/98-inventario.js   ← logica (era app/js/88-inventario.js)
js/98-config.js       ← Mini SK — 89-config.js ⚙️ Configuração: 🔑 Cofre de chaves (IA, GitHub (era app/js/89-config.js)
js/98-89b-cacador.js  ← Mini SK — 89b-cacador.js 🐞 CAÇADOR DE ERROS (para qualquer app que vo (era app/js/89b-cacador.js)
js/98-github.js       ← Mini SK — 90-github.js Repositório no GitHub, direto do navegador (sem (era app/js/90-github.js)
js/98-acoes.js        ← Mini SK — 91-acoes.js ⚙️ Execuções no GitHub (Actions) — dentro do pai (era app/js/91-acoes.js)
js/98-91b-publicar.js ← Mini SK — 91b-publicar.js 🚀 PUBLICAR — um botão para cada coisa (igua (era app/js/91b-publicar.js)
js/98-91c-projetos-gh.js← Mini SK — 91c-projetos-gh.js 🐙 PROJETOS NO GITHUB — igual ao SK da Re (era app/js/91c-projetos-gh.js)
js/98-playground.js   ← Mini SK — 92-playground.js ▶️ Playground isolado, que abre ao lado (nã (era app/js/92-playground.js)
js/98-92c-importar.js ← Mini SK — 92c-importar.js 📥 IMPORTAR TUDO / ✂️ PICOTAR — o Picotador  (era app/js/92c-importar.js)
js/98-conversa.js     ← Mini SK — 93-conversa.js 🧩 Desembaralhar conversa: lê uma conversa co (era app/js/93-conversa.js)
js/98-fatiador.js     ← logica (era app/js/94-fatiador.js)
js/98-pwa.js          ← logica (era app/js/95-pwa.js)
js/98-apk.js          ← logica (era app/js/96-apk.js)
js/98-96b-eas.js      ← logica (era app/js/96b-eas.js)
js/98-96c-preparar.js ← logica (era app/js/96c-preparar.js)
js/98-96d-exe-minisk.js← Mini SK — 96d-exe-minisk.js Quando o projeto aberto é o PRÓPRIO Mini S (era app/js/96d-exe-minisk.js)
js/98-96e-exe-python.js← Mini SK — 96e-exe-python.js 🪶 Programa .exe LEVE (Python, um arquivo  (era app/js/96e-exe-python.js)
js/98-analise.js      ← logica (era app/js/97-analise.js)
js/98-97b-cacabug.js  ← Mini SK — 97b-cacabug.js 🔬 Caça-Bug — DENTRO do Mini SK (não é um app (era app/js/97b-cacabug.js)
js/98-97c-modularizar.js← logica (era app/js/97c-modularizar.js)
js/98-97d-faxina.js   ← Mini SK — 97d-faxina.js  ·  🧹 Faxina do projeto (antes de importar) P (era app/js/97d-faxina.js)
js/98-97f-faxina-pc.js← logica (era app/js/97f-faxina-pc.js)
js/98-api.js          ← Mini SK — 98-api.js 🧪 Testador da API do próprio projeto (o servidor  (era app/js/98-api.js)
js/98-98c-montar.js   ← logica (era app/js/98c-montar.js)
js/98-98d-montar-painel.js← Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12) O 🧩 M (era app/js/98d-montar-painel.js)
js/98-98e-tocar-mudar.js← 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12) Abre o (era app/js/98e-tocar-mudar.js)
js/98-98f-simular.js  ← Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12) Sem manda (era app/js/98f-simular.js)
js/98-98g-tudo.js     ← Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12) Um painel só, com um (era app/js/98g-tudo.js)
js/98-98h-suas.js     ← Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI  (era app/js/98h-suas.js)
js/98-98i-oficina.js  ← Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B) Tudo num lugar, DENTRO (era app/js/98i-oficina.js)
js/98-banco-kit.js    ← Kit do banco que o Mini SK põe nos projetos (banco/conta.js e banco/en (era app/js/lib/banco-kit.js)
js/98-cofre-arquivo.js← 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Ch (era app/js/lib/cofre-arquivo.js)
js/98-expo-core.js    ← expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Us (era app/js/lib/expo-core.js)
js/98-ferr-embutidas.js← Ferramentas do Mini SK embutidas (gerado). Só é carregado quando o Min (era app/js/lib/ferr-embutidas.js)
js/98-guia-maikon.js  ← 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mi (era app/js/lib/guia-maikon.js)
js/98-analise.js      ← Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou  (era app/js/lib/lab/30-analise.js)
js/98-comparar.js     ← Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não fun (era app/js/lib/lab/50-comparar.js)
js/98-oficina-motor.js← Mini SK — oficina-motor.js (gerado): o motor do processo da Oficina SK (era app/js/lib/oficina-motor.js)
js/98-base.js         ← Picotador — 00-base.js: peças comuns (tela, avisos, baixar, tamanhos) (era app/js/lib/picotador/00-base.js)
js/98-ler.js          ← Picotador — 10-ler.js: descobre o que é o arquivo e transforma tudo nu (era app/js/lib/picotador/10-ler.js)
js/98-projetos.js     ← Picotador — 20-projetos.js: backup de tudo / projeto .zip → escolher p (era app/js/lib/picotador/20-projetos.js)
js/98-mensagens.js    ← Picotador — 30-mensagens.js: escolher a conversa, marcar só o pedaço q (era app/js/lib/picotador/30-mensagens.js)
js/98-plano-core.js   ← logica (era app/js/lib/plano-core.js)
js/98-receita-core.js ← receita-core.js — 🧬 Receita para recriar um projeto (sem IA). Lê os a (era app/js/lib/receita-core.js)
js/98-receitas-prontas.js← Mini SK — receitas prontas (dados) (era app/js/lib/receitas-prontas.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era app/js/lib/saldo-comum.js)
js/98-selar.js        ← Mini SK — js/lib/selar.js "Tranca" um segredo do jeito que o GitHub ex (era app/js/lib/selar.js)
js/98-comparador.js   ← logica (era app/js/lib/suas/comparador.js)
js/98-corretor.js     ← logica (era app/js/lib/suas/corretor.js)
js/98-faxina.js       ← logica (era app/js/lib/suas/faxina.js)
js/98-laboratorio.js  ← logica (era app/js/lib/suas/laboratorio.js)
js/98-lista.js        ← logica (era app/js/lib/suas/lista.js)
js/98-organizador.js  ← logica (era app/js/lib/suas/organizador.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era app/js/lib/voz-conversa.js)
js/98-tema.js         ← 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os  (era app/js/tema.js)
js/98-faxina.js       ← 🧹 faxina.cjs — o motor do Faxina PC, já DENTRO do programa (sem Pytho (era electron/faxina.cjs)
js/98-ponte.js        ← Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celu (era electron/ponte.cjs)
js/98-terminal.js     ← Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd  (era electron/terminal.cjs)
js/98-saude.js        ← 🩺 Saúde do computador — para o Mini SK para PC. Mostra, em português  (era electron/saude.cjs)
js/98-voz.js          ← 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não  (era electron/voz.cjs)
js/98-preload-nav.js  ← 🌐 o Navegador do Mini SK só pode pedir uma coisa ao programa: abrir a (era electron/preload-nav.cjs)
js/98-preload.js      ← Conta para o Mini SK que ele está no PC (terminal e ponte já ligados p (era electron/preload.cjs)
js/98-98b-rotas.js    ← Mini SK — 98b-rotas.js  ·  🧭 Mapa de Rotas (tela × servidor × manual) (era app/js/98b-rotas.js)
js/98-banco-neon.js   ← Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 (era app/ferramentas/banco-neon.html)
js/98-analisador-v2.js← Analisador Local de Projetos — V2 — Analisador Local de Projetos — V2 (era app/ferramentas/cloud/analisador-v2.html)
js/98-analisador.js   ← Analisador de Projetos — 🔍 Analisador (era app/ferramentas/cloud/analisador.html)
js/98-caca-sql.js     ← 🔍 Caça Esquema SQL — 🔍 Caça Esquema SQL (era app/ferramentas/cloud/caca-sql.html)
js/98-cofre-config.js ← ⚖️ Cofre de Configurações — 🔐 Cofre de Configurações (era app/ferramentas/cloud/cofre-config.html)
js/98-colecionador-codigo.js← Colecionador de Código — 📦 Colecionador de Código (era app/ferramentas/cloud/colecionador-codigo.html)
js/98-comandos-termux.js← 📦 Banco de Comandos Termux — 📦 Banco de Comandos Termux (era app/ferramentas/cloud/comandos-termux.html)
js/98-conversor-imagem.js← Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico (era app/ferramentas/cloud/conversor-imagem.html)
js/98-desmontador-backup.js← Restaurador Universal — ♻️ Restaurador Universal v21/11-A (era app/ferramentas/cloud/desmontador-backup.html)
js/98-destravar-html.js← 🔓 Destravar HTML — 🔓 Destravar HTML (era app/ferramentas/cloud/destravar-html.html)
js/98-detector-api.js ← Detector e Corretor de API — 🔍 Detector de Problemas de API (era app/ferramentas/cloud/detector-api.html)
js/98-divisor-html.js ← Divisor de HTML — ✂️ Divisor de HTML Gigante (era app/ferramentas/cloud/divisor-html.html)
js/98-juntador-plus.js← Juntador de Projetos — Plus — 🔧 Juntador de Projetos — Plus (era app/ferramentas/cloud/juntador-plus.html)
js/98-juntador.js     ← Juntador de Projetos HTML — 🔧 Juntador de Projetos HTML (era app/ferramentas/cloud/juntador.html)
js/98-leitor-universal.js← 📂 Leitor Universal de Arquivos — Leitor Universal de Arquivos (era app/ferramentas/cloud/leitor-universal.html)
js/98-monica-guia.js  ← API Monica — Guia Visual — 🤖 API Monica — Guia Visual (era app/ferramentas/cloud/monica-guia.html)
js/98-monica-passo.js ← Guia Monica API - Passo a Passo — 🔑 Guia Monica API (era app/ferramentas/cloud/monica-passo.html)
js/98-monta-projeto.js← Monta Projeto — 🧩 Monta Projeto (era app/ferramentas/cloud/monta-projeto.html)
js/98-montador-modulos.js← 🧩 Montador de Módulos — PWA Jurídico — 🧩 Montador de Módulos PWA JUR (era app/ferramentas/cloud/montador-modulos.html)
js/98-oficina-processo.js← Oficina SK — 📂 ' + e(titulo(r, nome)) + ' (era app/ferramentas/cloud/oficina-processo.html)
js/98-procurar-substituir.js← Procurar e Substituir — 🔍 Procurar e Substituir (era app/ferramentas/cloud/procurar-substituir.html)
js/98-raio-x-pasta.js ← Raio-X da Pasta — 🗂 Raio-X da Pasta (era app/ferramentas/cloud/raio-x-pasta.html)
js/98-receitas-prontas.js← Receitas Prontas — 📜 Receitas Prontas (era app/ferramentas/cloud/receitas-prontas.html)
js/98-sem-chiclete.js ← Sem Chiclete — tira o esticar sem travar — 🫧 Sem Chiclete (era app/ferramentas/cloud/sem-chiclete.html)
js/98-tsx-para-html.js← TSX para HTML — ⚛️ TSX → HTML (teste) (era app/ferramentas/cloud/tsx-para-html.html)
js/98-dissecador.js   ← 🔬 Dissecador de Código — 🔬 Dissecador de Código (era app/ferramentas/dissecador.html)
js/98-dividir-juntar.js← ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar (era app/ferramentas/dividir-juntar.html)
js/98-laboratorio-visual.js← 🎯 Tocar e mudar (era app/ferramentas/laboratorio-visual.html)
js/98-mapeador.js     ← 🗺 Mapeador de Projeto (era app/ferramentas/mapeador.html)
js/98-meu-projeto.js  ← 🚀 Meu Projeto — 🚀 Meu Projeto (era app/ferramentas/meu-projeto.html)
js/98-passo-a-passo-neon.js← Passo a passo do Neon — 📖 Ligar um projeto ao Neon (passo a passo) (era app/ferramentas/passo-a-passo-neon.html)
js/98-app.js          ← Mini SK (era app/index.html)
js/98-navegador.js    ← 🌐 Navegador — Mini SK (era electron/navegador.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `app/js/00-core.js` | css/app.css | logica | Mini SK — 00-core.js Base de tudo: atalhos, eventos, avisos, janelas de confirmação e o ba | — |
| 2 | `app/js/00c-ferr-dentro.js` | `js/10-00c-ferr-dentro.js` | logica | Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LUGAR (05/12) Quando o | ferr-embutidas.js |
| 3 | `app/js/04-conta.js` | `js/15-conta.js` | logica | Mini SK — 04-conta.js SEM login, SEM nuvem, SEM banco de dados. Tudo fica só neste aparelh | — |
| 4 | `app/js/10-fs.js` | `js/20-fs.js` | logica | Mini SK — 10-fs.js Projetos e arquivos. Cada projeto fica salvo no navegador (IndexedDB).  | — |
| 5 | `app/js/20-zip.js` | `js/25-zip.js` | logica | Mini SK — 20-zip.js Lê e cria arquivos .zip SEM biblioteca externa (funciona offline). Usa | — |
| 6 | `app/js/30-highlight.js` | `js/30-highlight.js` | logica | Mini SK — 30-highlight.js Cores do código (realce de sintaxe) para HTML, CSS, JavaScript/T | — |
| 7 | `app/js/40-editor.js` | `js/35-editor.js` | logica | Mini SK — 40-editor.js O editor de código: abas, cores, números de linha, Tab/Enter inteli | — |
| 8 | `app/js/50-tree.js` | `js/40-tree.js` | logica | Mini SK — 50-tree.js Árvore de arquivos: pastas dentro de pastas, criar, renomear, duplica | — |
| 9 | `app/js/60-preview.js` | `js/45-preview.js` | logica | Mini SK — 60-preview.js Preview ao vivo, sempre na parte de baixo (pode aumentar, diminuir | — |
| 10 | `app/js/61-tsx.js` | `js/50-tsx.js` | logica | Mini SK — 61-tsx.js ⚛️ Prévia de UM componente .tsx / .jsx (do jeito dos sites de "playgro | — |
| 11 | `app/js/70-search.js` | `js/55-search.js` | logica | Mini SK — 70-search.js Buscar (e trocar) em todos os arquivos do projeto. Cada resultado m | — |
| 12 | `app/js/80-ai.js` | `js/60-ai.js` | logica | Mini SK — 80-ai.js IA para ajudar a escrever código. - Chaves: cole qualquer chave, o prov | — |
| 13 | `app/js/80b-web.js` | `js/65-80b-web.js` | logica | 🌐 Internet para a IA do Mini SK: pesquisar (DuckDuckGo, grátis, sem chave) e ler links. O | — |
| 14 | `app/js/81-gasto.js` | `js/70-gasto.js` | logica | Mini SK — 81-gasto.js 💰 Quanto a IA está gastando. - Depois de cada resposta: tokens de e | — |
| 15 | `app/js/81b-pronto.js` | `js/75-81b-pronto.js` | logica | Mini SK — 81b-pronto.js · 🔔 AVISO DE "PRONTO" (18/11) A IA demorou (Ollama, código grande | — |
| 16 | `app/js/81c-saldo-voz.js` | `js/80-81c-saldo-voz.js` | logica | Mini SK — 81c-saldo-voz.js (05/12) 💳 CRÉDITO: cada resposta da IA já mostrava o custo; ag | — |
| 17 | `app/js/83-voz.js` | `js/85-voz.js` | logica | Mini SK — 83-voz.js 🗣️ Voz e modo conversa (igual ao jurídico): - Voz: Francisca (neural) | — |
| 18 | `app/js/84-ponte.js` | `js/90-ponte.js` | logica | Mini SK — 84-ponte.js 🔗 Ponte com os outros apps (cada um continua separado, sem bagunça) | — |
| 19 | `app/js/85-checkpoints.js` | `js/91-checkpoints.js` | logica | Mini SK — 85-checkpoints.js Pontos de volta. Uma "foto" de todos os arquivos do projeto. - | — |
| 20 | `app/js/86-terminal.js` | `js/92-terminal.js` | logica | Mini SK — 86-terminal.js ⌨️ Terminal leve, ligado à ÁRVORE do projeto. Funciona no celular | — |
| 21 | `app/js/86b-node.js` | `js/93-86b-node.js` | logica | ehSite, lacreLigado, registrarSW, ligarLacre | — |
| 22 | `app/js/86c-termux.js` | `js/94-86c-termux.js` | logica | telaCheia, sair, tecla, volta | — |
| 23 | `app/js/86d-kits.js` | `js/95-86d-kits.js` | logica | juntar, ler, css, img | — |
| 24 | `app/js/86e-atalhos.js` | `js/96-86e-atalhos.js` | logica | Mini SK — 86e-atalhos.js ⚡ Comandos prontos para os terminais (⚡ Node e 📱 Termux): um toq | — |
| 25 | `app/js/86f-pasta-viva.js` | `js/97-86f-pasta-viva.js` | logica | Mini SK — 86f-pasta-viva.js   (SÓ no Mini SK para PC) 📁 PASTA VIVA: igual ao VS Code. Cad | — |
| 26 | `app/js/86g-largura.js` | `js/98-86g-largura.js` | logica | Mini SK — 86g-largura.js ↔ Arraste a borda esquerda do painel (🤖 IA, 💻 Terminal…) para d | — |
| 27 | `app/js/86g-saude-pc.js` | `js/98-86g-saude-pc.js` | logica | 🩺 Saúde do computador (só no Mini SK para PC). Um toque: mostra discos, memória, quem est | — |
| 28 | `app/js/86h-navegador.js` | `js/98-86h-navegador.js` | logica | 🌐 Navegador de verdade — abre QUALQUER site sem sair do Mini SK (YouTube, GitHub, npm, Ne | — |
| 29 | `app/js/86h-node-extra.js` | `js/98-86h-node-extra.js` | logica | Mini SK — 86h-node-extra.js Botões a mais no ⚡ Node (peça separada: se der problema, o Nod | — |
| 30 | `app/js/86i-comandos-cb.js` | `js/98-86i-comandos-cb.js` | logica | Mini SK — 86i-comandos-cb.js · ⚡ OS BOTÕES DO CAÇA-BUG DENTRO DO MINI SK (20/11) Os mesmos | — |
| 31 | `app/js/86i-node-rodar.js` | `js/98-86i-node-rodar.js` | logica | Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BIBLIOTECA (05/12) Fic | — |
| 32 | `app/js/87-banco.js` | `js/98-banco.js` | logica | 🗄 Banco de Dados (Neon) dentro do Mini SK (17/11 · 05/12) Duas portas: 🗄 Ver e mexer — a | — |
| 33 | `app/js/87-links.js` | `js/98-links.js` | logica | Mini SK — 87-links.js 🔗 Meus Links: guarda os endereços dos seus PWAs e sites num lugar s | — |
| 34 | `app/js/87b-esquema.js` | `js/98-87b-esquema.js` | logica | Mini SK — 87b-esquema.js · 📐 ESQUEMA DO PROJETO + 🏷 TECNOLOGIAS (20/11) Lê o projeto abe | — |
| 35 | `app/js/87c-ferramentas.js` | `js/98-87c-ferramentas.js` | logica | Mini SK — 87c-ferramentas.js · 🧰 FERRAMENTAS SEM IA (20/11) As ferramentas que o outro Cl | — |
| 36 | `app/js/87d-ferr-projeto.js` | `js/98-87d-ferr-projeto.js` | logica | Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABERTO (30/11) Entram no | — |
| 37 | `app/js/87e-ligar.js` | `js/98-87e-ligar.js` | logica | Mini SK — 87e-ligar.js · 🔗 LIGAR O PROJETO AO BANCO (05/12) O jeito novo, sem "porteiro"  | — |
| 38 | `app/js/87f-cofre-gh.js` | `js/98-87f-cofre-gh.js` | logica | Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): chaves trancadas com a  | — |
| 39 | `app/js/88-inventario.js` | `js/98-inventario.js` | logica | texto, limpaTag, familia, analisar | — |
| 40 | `app/js/89-config.js` | `js/98-config.js` | logica | Mini SK — 89-config.js ⚙️ Configuração: 🔑 Cofre de chaves (IA, GitHub e "Minhas chaves"). | — |
| 41 | `app/js/89b-cacador.js` | `js/98-89b-cacador.js` | logica | Mini SK — 89b-cacador.js 🐞 CAÇADOR DE ERROS (para qualquer app que você rodar aqui) Junta | — |
| 42 | `app/js/90-github.js` | `js/98-github.js` | logica | Mini SK — 90-github.js Repositório no GitHub, direto do navegador (sem servidor, sem Repli | — |
| 43 | `app/js/91-acoes.js` | `js/98-acoes.js` | logica | Mini SK — 91-acoes.js ⚙️ Execuções no GitHub (Actions) — dentro do painel 🐙 GitHub. Antes | — |
| 44 | `app/js/91b-publicar.js` | `js/98-91b-publicar.js` | logica | Mini SK — 91b-publicar.js 🚀 PUBLICAR — um botão para cada coisa (igual ao APK Builder): ? | — |
| 45 | `app/js/91c-projetos-gh.js` | `js/98-91c-projetos-gh.js` | logica | Mini SK — 91c-projetos-gh.js 🐙 PROJETOS NO GITHUB — igual ao SK da Replit: - Com o token  | — |
| 46 | `app/js/92-playground.js` | `js/98-playground.js` | logica | Mini SK — 92-playground.js ▶️ Playground isolado, que abre ao lado (não é a primeira tela) | — |
| 47 | `app/js/92c-importar.js` | `js/98-92c-importar.js` | logica | Mini SK — 92c-importar.js 📥 IMPORTAR TUDO / ✂️ PICOTAR — o Picotador dentro do Mini SK. A | — |
| 48 | `app/js/93-conversa.js` | `js/98-conversa.js` | logica | Mini SK — 93-conversa.js 🧩 Desembaralhar conversa: lê uma conversa copiada do app de IA ( | — |
| 49 | `app/js/94-fatiador.js` | `js/98-fatiador.js` | logica | lineStates, nameOfJs, splitByStarts, pullComments | — |
| 50 | `app/js/95-pwa.js` | `js/98-pwa.js` | logica | gradFill, shapePath, hexA, content | favicon.ico, icon.svg, apple-touch-icon.png |
| 51 | `app/js/96-apk.js` | `js/98-apk.js` | logica | wfNome, receitas, MainActivity, Voz | package.json |
| 52 | `app/js/96b-eas.js` | `js/98-96b-eas.js` | logica | versaoBase, majorExpo, lerJson, conferir | app.json |
| 53 | `app/js/96c-preparar.js` | `js/98-96c-preparar.js` | logica | lerJSON, raizPkg, permissoes, analisar | — |
| 54 | `app/js/96d-exe-minisk.js` | `js/98-96d-exe-minisk.js` | logica | Mini SK — 96d-exe-minisk.js Quando o projeto aberto é o PRÓPRIO Mini SK, o .exe sai como o | ponte.cjs, terminal.cjs, saude.cjs, voz.cjs |
| 55 | `app/js/96e-exe-python.js` | `js/98-96e-exe-python.js` | logica | Mini SK — 96e-exe-python.js 🪶 Programa .exe LEVE (Python, um arquivo só) — igual ao do ju | — |
| 56 | `app/js/97-analise.js` | `js/98-analise.js` | logica | explain, scriptHelp, parseCatalog, analyze | — |
| 57 | `app/js/97b-cacabug.js` | `js/98-97b-cacabug.js` | logica | Mini SK — 97b-cacabug.js 🔬 Caça-Bug — DENTRO do Mini SK (não é um app separado): - 🔍 lê  | — |
| 58 | `app/js/97c-modularizar.js` | `js/98-97c-modularizar.js` | logica | dirDe, normalizar, juntarCaminho, relativo | ,  |
| 59 | `app/js/97d-faxina.js` | `js/98-97d-faxina.js` | logica | Mini SK — 97d-faxina.js  ·  🧹 Faxina do projeto (antes de importar) Para projetos grandes | — |
| 60 | `app/js/97f-faxina-pc.js` | `js/98-97f-faxina-pc.js` | logica | chamar, diagnosticar, somaLixo, somaNM | — |
| 61 | `app/js/98-api.js` | `js/98-api.js` | logica | Mini SK — 98-api.js 🧪 Testador da API do próprio projeto (o servidor rodando no seu PC, e | — |
| 62 | `app/js/98c-montar.js` | `js/98-98c-montar.js` | logica | slug, noFimDoBody, achar, receitaAuto | — |
| 63 | `app/js/98d-montar-painel.js` | `js/98-98d-montar-painel.js` | logica | Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12) O 🧩 Montar (o montar.py d | <id>.js |
| 64 | `app/js/98e-tocar-mudar.js` | `js/98-98e-tocar-mudar.js` | logica | 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12) Abre o HTML do projeto, vo | — |
| 65 | `app/js/98f-simular.js` | `js/98-98f-simular.js` | logica | Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12) Sem mandar para o GitHub e se | — |
| 66 | `app/js/98g-tudo.js` | `js/98-98g-tudo.js` | logica | Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12) Um painel só, com um botão para cada coi | — |
| 67 | `app/js/98h-suas.js` | `js/98-98h-suas.js` | logica | Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI PARA ELAS As ferrame | — |
| 68 | `app/js/98i-oficina.js` | `js/98-98i-oficina.js` | logica | Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B) Tudo num lugar, DENTRO do Mini SK (sem jan | — |
| 69 | `app/js/99-app.js` | css/app.css | logica | Mini SK — 99-app.js Junta tudo: barra de cima, gavetas (Arquivos à esquerda; IA, Busca, Ch | estilo.css, app.js |
| 70 | `app/js/lib/banco-kit.js` | `js/98-banco-kit.js` | logica | Kit do banco que o Mini SK põe nos projetos (banco/conta.js e banco/entrar.js). Gerado em  | — |
| 71 | `app/js/lib/cofre-arquivo.js` | `js/98-cofre-arquivo.js` | logica | 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier dep | — |
| 72 | `app/js/lib/expo-core.js` | `js/98-expo-core.js` | logica | expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Usado pelo Caça-Bug (D | app.json |
| 73 | `app/js/lib/ferr-embutidas.js` | `js/98-ferr-embutidas.js` | logica | Ferramentas do Mini SK embutidas (gerado). Só é carregado quando o Mini SK abre fora de um | — |
| 74 | `app/js/lib/guia-maikon.js` | `js/98-guia-maikon.js` | logica | 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A | — |
| 75 | `app/js/lib/lab/30-analise.js` | `js/98-analise.js` | logica | Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou um HTML só) e descob | — |
| 76 | `app/js/lib/lab/50-comparar.js` | `js/98-comparar.js` | logica | Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não funciona), lado a lado. | — |
| 77 | `app/js/lib/oficina-motor.js` | `js/98-oficina-motor.js` | logica | Mini SK — oficina-motor.js (gerado): o motor do processo da Oficina SK (ler PDF/Word + sep | — |
| 78 | `app/js/lib/picotador/00-base.js` | `js/98-base.js` | logica | Picotador — 00-base.js: peças comuns (tela, avisos, baixar, tamanhos) | — |
| 79 | `app/js/lib/picotador/10-ler.js` | `js/98-ler.js` | logica | Picotador — 10-ler.js: descobre o que é o arquivo e transforma tudo num formato só. Conver | — |
| 80 | `app/js/lib/picotador/20-projetos.js` | `js/98-projetos.js` | logica | Picotador — 20-projetos.js: backup de tudo / projeto .zip → escolher projetos, refazer o . | — |
| 81 | `app/js/lib/picotador/30-mensagens.js` | `js/98-mensagens.js` | logica | Picotador — 30-mensagens.js: escolher a conversa, marcar só o pedaço que quer, dividir em  | — |
| 82 | `app/js/lib/plano-core.js` | `js/98-plano-core.js` | logica | ext, uniq, normRota, arvore | — |
| 83 | `app/js/lib/receita-core.js` | `js/98-receita-core.js` | logica | receita-core.js — 🧬 Receita para recriar um projeto (sem IA). Lê os arquivos, descobre o  | a.js, …, app.css |
| 84 | `app/js/lib/receitas-prontas.js` | `js/98-receitas-prontas.js` | logica | Mini SK — receitas prontas (dados) | — |
| 85 | `app/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 86 | `app/js/lib/selar.js` | `js/98-selar.js` | logica | Mini SK — js/lib/selar.js "Tranca" um segredo do jeito que o GitHub exige para guardar em  | — |
| 87 | `app/js/lib/suas/comparador.js` | `js/98-comparador.js` | logica | init, switchTab, setupDragDrop, loadZip | — |
| 88 | `app/js/lib/suas/corretor.js` | `js/98-corretor.js` | logica | carregarArquivo, analisarECorrigir, injetarNoStyle, log | — |
| 89 | `app/js/lib/suas/faxina.js` | `js/98-faxina.js` | logica | — | — |
| 90 | `app/js/lib/suas/laboratorio.js` | `js/98-laboratorio.js` | logica | esc, msg, nome, resumo | — |
| 91 | `app/js/lib/suas/lista.js` | `js/98-lista.js` | logica | — | — |
| 92 | `app/js/lib/suas/organizador.js` | `js/98-organizador.js` | logica | fmtB, esc, u16, bytes | — |
| 93 | `app/js/lib/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 94 | `app/js/tema.js` | `js/98-tema.js` | logica | 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escu | — |
| 95 | `electron/faxina.cjs` | `js/98-faxina.js` | logica | 🧹 faxina.cjs — o motor do Faxina PC, já DENTRO do programa (sem Python, sem baixar nada). | — |
| 96 | `electron/ponte.cjs` | `js/98-ponte.js` | logica | Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celular, roda no Termux) | — |
| 97 | `electron/terminal.cjs` | `js/98-terminal.js` | logica | Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd (o do Termux), então | — |
| 98 | `electron/saude.cjs` | `js/98-saude.js` | logica | 🩺 Saúde do computador — para o Mini SK para PC. Mostra, em português simples: espaço nos  | — |
| 99 | `electron/voz.cjs` | `js/98-voz.js` | logica | 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não precisa de Python).  | — |
| 100 | `electron/main.cjs` | css/app.css | logica | Mini SK para PC — abre o Mini SK numa janela própria e liga, por dentro: - o 💻 Terminal d | ponte.cjs, terminal.cjs, saude.cjs, voz.cjs |
| 101 | `electron/preload-nav.cjs` | `js/98-preload-nav.js` | logica | 🌐 o Navegador do Mini SK só pode pedir uma coisa ao programa: abrir a página no navegador | — |
| 102 | `electron/preload.cjs` | `js/98-preload.js` | logica | Conta para o Mini SK que ele está no PC (terminal e ponte já ligados pelo programa) | — |
| 103 | `app/js/98b-rotas.js` | `js/98-98b-rotas.js` | servidor | Mini SK — 98b-rotas.js  ·  🧭 Mapa de Rotas (tela × servidor × manual) Para o "Failed to f | plano-b.js |
| 104 | `app/ferramentas/banco-neon.html` | `js/98-banco-neon.js` | tela | Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 | — |
| 105 | `app/ferramentas/cloud/analisador-v2.html` | `js/98-analisador-v2.js` | tela | Analisador Local de Projetos — V2 — Analisador Local de Projetos — V2 | — |
| 106 | `app/ferramentas/cloud/analisador.html` | `js/98-analisador.js` | tela | Analisador de Projetos — 🔍 Analisador | — |
| 107 | `app/ferramentas/cloud/caca-sql.html` | `js/98-caca-sql.js` | tela | 🔍 Caça Esquema SQL — 🔍 Caça Esquema SQL | — |
| 108 | `app/ferramentas/cloud/cofre-config.html` | `js/98-cofre-config.js` | tela | ⚖️ Cofre de Configurações — 🔐 Cofre de Configurações | — |
| 109 | `app/ferramentas/cloud/colecionador-codigo.html` | `js/98-colecionador-codigo.js` | tela | Colecionador de Código — 📦 Colecionador de Código | — |
| 110 | `app/ferramentas/cloud/comandos-termux.html` | `js/98-comandos-termux.js` | tela | 📦 Banco de Comandos Termux — 📦 Banco de Comandos Termux | — |
| 111 | `app/ferramentas/cloud/conversor-imagem.html` | `js/98-conversor-imagem.js` | tela | Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico | — |
| 112 | `app/ferramentas/cloud/desmontador-backup.html` | `js/98-desmontador-backup.js` | tela | Restaurador Universal — ♻️ Restaurador Universal v21/11-A | — |
| 113 | `app/ferramentas/cloud/destravar-html.html` | `js/98-destravar-html.js` | tela | 🔓 Destravar HTML — 🔓 Destravar HTML | — |
| 114 | `app/ferramentas/cloud/detector-api.html` | `js/98-detector-api.js` | tela | Detector e Corretor de API — 🔍 Detector de Problemas de API | — |
| 115 | `app/ferramentas/cloud/divisor-html.html` | `js/98-divisor-html.js` | tela | Divisor de HTML — ✂️ Divisor de HTML Gigante | — |
| 116 | `app/ferramentas/cloud/juntador-plus.html` | `js/98-juntador-plus.js` | tela | Juntador de Projetos — Plus — 🔧 Juntador de Projetos — Plus | — |
| 117 | `app/ferramentas/cloud/juntador.html` | `js/98-juntador.js` | tela | Juntador de Projetos HTML — 🔧 Juntador de Projetos HTML | — |
| 118 | `app/ferramentas/cloud/leitor-universal.html` | `js/98-leitor-universal.js` | tela | 📂 Leitor Universal de Arquivos — Leitor Universal de Arquivos | — |
| 119 | `app/ferramentas/cloud/monica-guia.html` | `js/98-monica-guia.js` | tela | API Monica — Guia Visual — 🤖 API Monica — Guia Visual | — |
| 120 | `app/ferramentas/cloud/monica-passo.html` | `js/98-monica-passo.js` | tela | Guia Monica API - Passo a Passo — 🔑 Guia Monica API | — |
| 121 | `app/ferramentas/cloud/monta-projeto.html` | `js/98-monta-projeto.js` | tela | Monta Projeto — 🧩 Monta Projeto | — |
| 122 | `app/ferramentas/cloud/montador-modulos.html` | `js/98-montador-modulos.js` | tela | 🧩 Montador de Módulos — PWA Jurídico — 🧩 Montador de Módulos PWA JURÍDICO — MAIKON CALDE | — |
| 123 | `app/ferramentas/cloud/oficina-processo.html` | `js/98-oficina-processo.js` | tela | Oficina SK — 📂 ' + e(titulo(r, nome)) + ' | — |
| 124 | `app/ferramentas/cloud/procurar-substituir.html` | `js/98-procurar-substituir.js` | tela | Procurar e Substituir — 🔍 Procurar e Substituir | — |
| 125 | `app/ferramentas/cloud/raio-x-pasta.html` | `js/98-raio-x-pasta.js` | tela | Raio-X da Pasta — 🗂 Raio-X da Pasta | — |
| 126 | `app/ferramentas/cloud/receitas-prontas.html` | `js/98-receitas-prontas.js` | tela | Receitas Prontas — 📜 Receitas Prontas | — |
| 127 | `app/ferramentas/cloud/sem-chiclete.html` | `js/98-sem-chiclete.js` | tela | Sem Chiclete — tira o esticar sem travar — 🫧 Sem Chiclete | — |
| 128 | `app/ferramentas/cloud/tsx-para-html.html` | `js/98-tsx-para-html.js` | tela | TSX para HTML — ⚛️ TSX → HTML (teste) | — |
| 129 | `app/ferramentas/dissecador.html` | `js/98-dissecador.js` | tela | 🔬 Dissecador de Código — 🔬 Dissecador de Código | jszip.min.js |
| 130 | `app/ferramentas/dividir-juntar.html` | `js/98-dividir-juntar.js` | tela | ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar | jszip.min.js |
| 131 | `app/ferramentas/laboratorio-visual.html` | `js/98-laboratorio-visual.js` | tela | 🎯 Tocar e mudar | — |
| 132 | `app/ferramentas/mapeador.html` | `js/98-mapeador.js` | tela | 🗺 Mapeador de Projeto | jszip.min.js |
| 133 | `app/ferramentas/meu-projeto.html` | `js/98-meu-projeto.js` | tela | 🚀 Meu Projeto — 🚀 Meu Projeto | jszip.min.js, estilo.css, app.js |
| 134 | `app/ferramentas/passo-a-passo-neon.html` | `js/98-passo-a-passo-neon.js` | tela | Passo a passo do Neon — 📖 Ligar um projeto ao Neon (passo a passo) | — |
| 135 | `app/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 136 | `app/index.html` | `js/98-app.js` | tela | Mini SK | manifest.json, icon-192.png, app.css, 00c-ferr-dentro.js |
| 137 | `electron/navegador.html` | `js/98-navegador.js` | tela | 🌐 Navegador — Mini SK | — |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Mini SK" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-00c-ferr-dentro.js` (era `app/js/00c-ferr-dentro.js`, 45 linhas)

```text
Crie js/10-00c-ferr-dentro.js. Ele faz: Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LUGAR (05/12) Quando o Mini SK abre FORA de um site (direto do arquivo, ou dentro desses programas que "viram app"), o Android/Chrome proíbe uma página HTML de falar com outra — as ferramentas (🗄 Banco, 🎯 Tocar e mudar, 🧰…) ficavam brancas.
No app original ele tinha estas funções/partes: baixar, tenta, trocar, olhar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-conta.js` (era `app/js/04-conta.js`, 25 linhas)

```text
Crie js/15-conta.js. Ele faz: Mini SK — 04-conta.js SEM login, SEM nuvem, SEM banco de dados. Tudo fica só neste aparelho. Este arquivo só existe para os outros módulos continuarem funcionando: ele diz "não há nuvem" e limpa qualquer ligação antiga com o Supabase.
No app original ele tinha estas funções/partes: nada.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-fs.js` (era `app/js/10-fs.js`, 290 linhas)

```text
Crie js/20-fs.js. Ele faz: Mini SK — 10-fs.js Projetos e arquivos. Cada projeto fica salvo no navegador (IndexedDB). - Reconhece o tipo do arquivo pela extensão (HTML, CSS, JS, JSON, Python…) - Reconhece a codificação (UTF-8, UTF-8 com BOM, UTF-16, Windows-1252/Latin-1).
No app original ele tinha estas funções/partes: extOf, baseName, dirName, norm, typeOf, decodeBytes, looksBinary, toBase64, fromBase64, recordFromBytes, saveNow, touch, getDir, sort, ensureParents, commonRoot.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-zip.js` (era `app/js/20-zip.js`, 219 linhas)

```text
Crie js/25-zip.js. Ele faz: Mini SK — 20-zip.js Lê e cria arquivos .zip SEM biblioteca externa (funciona offline). Usa o descompactador que já vem no navegador (DecompressionStream).
No app original ele tinha estas funções/partes: CRC_TABLE, crc32, streamThrough, read, write, tipoPorBytes, tarCabecalhoOk, ehCompactado, nomeSemExt, formatoNaoAbre, lerTar, str, readAny.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-highlight.js` (era `app/js/30-highlight.js`, 127 linhas)

```text
Crie js/30-highlight.js. Ele faz: Mini SK — 30-highlight.js Cores do código (realce de sintaxe) para HTML, CSS, JavaScript/TypeScript, JSON, Python, Markdown, SQL, YAML/.env e Shell. Sem biblioteca externa.
No app original ele tinha estas funções/partes: esc, span, lex, html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-editor.js` (era `app/js/40-editor.js`, 261 linhas)

```text
Crie js/35-editor.js. Ele faz: Mini SK — 40-editor.js O editor de código: abas, cores, números de linha, Tab/Enter inteligentes, ir para linha, selecionar um trecho (usado pela busca e pela IA). Imagens abrem como imagem; outros binários mostram tamanho e "Baixar".
No app original ele tinha estas funções/partes: build, applyPrefs, paint, paintSoon, syncScroll, renderTabs, updateStatus, open, close, showEmpty, onInput, insertText, onKey, goToLinePrompt, reveal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-tree.js` (era `app/js/50-tree.js`, 240 linhas)

```text
Crie js/40-tree.js. Ele faz: Mini SK — 50-tree.js Árvore de arquivos: pastas dentro de pastas, criar, renomear, duplicar, mover (arrastando ou digitando o caminho), apagar, baixar, analisar com IA. Importa arquivos soltos, pasta inteira ou .zip.
No app original ele tinha estas funções/partes: build, render, walk, targetDir, onClick, toolbar, newFile, newDir, starter, expandTo, rename, moveAsk, move, remove, downloadNode, openMenu, popup, outside.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-preview.js` (era `app/js/60-preview.js`, 380 linhas)

```text
Crie js/45-preview.js. Ele faz: Mini SK — 60-preview.js Preview ao vivo, sempre na parte de baixo (pode aumentar, diminuir ou esconder arrastando a barrinha). Monta a página com TODOS os arquivos do projeto: CSS, JS, imagens, módulos (import/export) e até fetch('dados.json').
No app original ele tinha estas funções/partes: build, onClick, applySize, setupGrip, end, htmlFiles, pickTarget, fillSelect, isExternal, resolve, revokeAll, mkPage, fileURL, rewriteCss, rewriteModule, fix, consoleShim, buildHtml.
O original usava as bibliotecas  + q + u + q + : em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: dados.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-tsx.js` (era `app/js/61-tsx.js`, 133 linhas)

```text
Crie js/50-tsx.js. Ele faz: Mini SK — 61-tsx.js ⚛️ Prévia de UM componente .tsx / .jsx (do jeito dos sites de "playground"): - traduz o TSX para JavaScript (Babel, baixado uma vez da internet); - segue os imports do próprio projeto (./x, ../x, @/x) e traduz também;.
No app original ele tinha estas funções/partes: carregarBabel, acharArquivo, tentar, deFora, montar, urlDe, mostrarErro, Guarda.
O original usava as bibliotecas react, react-dom,  + JSON.stringify(principal) + : em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-search.js` (era `app/js/70-search.js`, 119 linhas)

```text
Crie js/55-search.js. Ele faz: Mini SK — 70-search.js Buscar (e trocar) em todos os arquivos do projeto. Cada resultado mostra arquivo e linha com o trecho DESTACADO; tocar abre o arquivo já com o trecho selecionado. "Trocar tudo" cria um checkpoint antes.
No app original ele tinha estas funções/partes: build, makeRegex, includeFilter, search, replaceAll.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-ai.js` (era `app/js/80-ai.js`, 1095 linhas)

```text
Crie js/60-ai.js. Ele faz: Mini SK — 80-ai.js IA para ajudar a escrever código. - Chaves: cole qualquer chave, o provedor é reconhecido sozinho (Groq gsk_, Gemini AIza, OpenAI sk-, Claude sk-ant-, OpenRouter sk-or-, xAI xai-).
No app original ele tinha estas funções/partes: detect, saveKeys, current, curInfo, tok, adjust, aiFetch, errorText, gFetch, geminiBody, listModels, paraAnthropic, paraOpenAI, temImagem, chat, finish, dicaImagem, readSSE.
Ele chamava estes endereços: https://api.anthropic.com/v1/models?limit=100, http://127.0.0.1:11434/api/version. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-80b-web.js` (era `app/js/80b-web.js`, 159 linhas)

```text
Crie js/65-80b-web.js. Ele faz: 🌐 Internet para a IA do Mini SK: pesquisar (DuckDuckGo, grátis, sem chave) e ler links. O navegador não deixa uma página ler outros sites direto (a trava "CORS"). Então tenta, nesta ordem: 1. 📦 dentro do APK: o próprio Android busca (AndroidBridge.buscar) 2. 💻 no Mini SK para PC: o programa busca (miniskPC.buscar).
No app original ele tinha estas funções/partes: porAndroid, comTempo, texto, limpar, linkReal, lerResultadosHTML, lerResultadosMD, wikipedia, pesquisar, lerPagina, blocoPesquisa, blocoLink.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-gasto.js` (era `app/js/81-gasto.js`, 142 linhas)

```text
Crie js/70-gasto.js. Ele faz: Mini SK — 81-gasto.js 💰 Quanto a IA está gastando. - Depois de cada resposta: tokens de entrada (↑ o que foi enviado), tokens de saída (↓ o que a IA escreveu) e o custo em reais.
No app original ele tinha estas funções/partes: dolar, limiteMes, avisoPedido, preco, brl, fmt, custo, registra, totais, antes, previa, resumoHTML, painel.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-81b-pronto.js` (era `app/js/81b-pronto.js`, 57 linhas)

```text
Crie js/75-81b-pronto.js. Ele faz: Mini SK — 81b-pronto.js · 🔔 AVISO DE "PRONTO" (18/11) A IA demorou (Ollama, código grande, agente)? Ligue 🔔 Avisar na barra da IA: quando ela terminar, o aparelho APITA, VIBRA e mostra uma NOTIFICAÇÃO — pode ir mexer em outra coisa. 🔆 Tela acesa: enquanto ela escreve, a tela não apaga (o Android não pausa o app no meio).
No app original ele tinha estas funções/partes: ligado, apito, avisar, pedir, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-81c-saldo-voz.js` (era `app/js/81c-saldo-voz.js`, 50 linhas)

```text
Crie js/80-81c-saldo-voz.js. Ele faz: Mini SK — 81c-saldo-voz.js (05/12) 💳 CRÉDITO: cada resposta da IA já mostrava o custo; agora mostra também QUANTO RESTA do crédito que você pôs (botão 💳 lá em cima). Mesma conta do Caça-Bug e do AI Studio. 🎙 CONVERSAR POR VOZ: botão grandão; ela responde falando e volta a escutar; para com "pode parar".
No app original ele tinha estas funções/partes: prov, chaveAtiva, chip, tok.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-voz.js` (era `app/js/83-voz.js`, 166 linhas)

```text
Crie js/85-voz.js. Ele faz: Mini SK — 83-voz.js 🗣️ Voz e modo conversa (igual ao jurídico): - Voz: Francisca (neural) quando existe no aparelho, velocidade 1,15, tom 0,95. No PC, pelo navegador Edge, aparece "Microsoft Francisca Online (Natural)".
No app original ele tinha estas funções/partes: salvar, carregarVozes, melhorVoz, limpar, pedacos, falar, parar, estado, ouvir, norm, ehEco, enviarFala, ligar, desligar, ajustesHTML, ligarAjustes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-ponte.js` (era `app/js/84-ponte.js`, 68 linhas)

```text
Crie js/90-ponte.js. Ele faz: Mini SK — 84-ponte.js 🔗 Ponte com os outros apps (cada um continua separado, sem bagunça): - 🩺 Mandar o projeto aberto para o Cirurgião (detectar problemas, corrigir). - ↩️ Receber de volta só os arquivos que o Cirurgião corrigiu.
No app original ele tinha estas funções/partes: endereco, arquivosDoProjeto, mandarCirurgiao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-checkpoints.js` (era `app/js/85-checkpoints.js`, 148 linhas)

```text
Crie js/91-checkpoints.js. Ele faz: Mini SK — 85-checkpoints.js Pontos de volta. Uma "foto" de todos os arquivos do projeto. - Manual: você cria quando quiser (botão 📸 ou Ctrl+S duas vezes). - Automático: antes de apagar, importar, trocar tudo, aplicar código da IA,.
No app original ele tinha estas funções/partes: sizeOf, create, prune, list, restore, limpar, remove, diff, build, render, onClick, sec.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-terminal.js` (era `app/js/86-terminal.js`, 411 linhas)

```text
Crie js/92-terminal.js. Ele faz: Mini SK — 86-terminal.js ⌨️ Terminal leve, ligado à ÁRVORE do projeto. Funciona no celular, sem internet e sem instalar nada. Criou uma pasta aqui, ela aparece em ☰. Comandos: ls, cd, pwd, tree, cat, head, tail, wc, mkdir, touch, rm, mv, cp,.
No app original ele tinha estas funções/partes: resolve, isDir, isFile, children, allUnder, base, join, print, err, printHTML, promptText, words, flags, checkpoint, show, walk, encName, npmJSON.
Ele chamava estes endereços: https://registry.npmjs.org, https://api.npms.io/v2/search?size=15&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-86b-node.js` (era `app/js/86b-node.js`, 229 linhas)

```text
Crie js/93-86b-node.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ehSite, lacreLigado, registrarSW, ligarLacre, carregarScript, carregarCss, arvore, ligar, mostrarServidor, trazer, andar, status, teclas, build, rodar, mandar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-86c-termux.js` (era `app/js/86c-termux.js`, 595 linhas)

```text
Crie js/94-86c-termux.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: telaCheia, sair, tecla, volta, status, carregarScript, carregarCss, prepararTela, escreverTela, enviar, tamanho, conectar, desconectar, copiar, buildPC, pcDica, enderecoVer, letra.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-86d-kits.js` (era `app/js/86d-kits.js`, 86 linhas)

```text
Crie js/95-86d-kits.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: juntar, ler, css, img, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message, tipo_de, humano, onde, prioridade, ler_log.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-86e-atalhos.js` (era `app/js/86e-atalhos.js`, 77 linhas)

```text
Crie js/96-86e-atalhos.js. Ele faz: Mini SK — 86e-atalhos.js ⚡ Comandos prontos para os terminais (⚡ Node e 📱 Termux): um toque e o comando vai. Lê o package.json do projeto e cria um botão para cada "npm run …" que existe nele. Usado por 86b-node.js e 86c-termux.js.
No app original ele tinha estas funções/partes: pacotes, montar, pintar, pre.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-86f-pasta-viva.js` (era `app/js/86f-pasta-viva.js`, 154 linhas)

```text
Crie js/97-86f-pasta-viva.js. Ele faz: Mini SK — 86f-pasta-viva.js   (SÓ no Mini SK para PC) 📁 PASTA VIVA: igual ao VS Code. Cada projeto é uma pasta de verdade no computador (Documentos\Mini-SK\NOME-DO-PROJETO) e fica SEMPRE igual à árvore: - você mexe na árvore/editor  → vai sozinho para a pasta;.
No app original ele tinha estas funções/partes: nomeProj, pasta, assin, assinRec, estado, chamar, item, mandar, iniciar, olhar, esvaziar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-86g-largura.js` (era `app/js/86g-largura.js`, 37 linhas)

```text
Crie js/98-86g-largura.js. Ele faz: Mini SK — 86g-largura.js ↔ Arraste a borda esquerda do painel (🤖 IA, 💻 Terminal…) para deixar mais largo ou mais estreito. Fica guardado. No PC, o 💻 Terminal já abre largo (antes ficava espremido em 400px e não dava para ler).
No app original ele tinha estas funções/partes: aplicar, ligar, mover, soltar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-86g-saude-pc.js` (era `app/js/86g-saude-pc.js`, 123 linhas)

```text
Crie js/98-86g-saude-pc.js. Ele faz: 🩺 Saúde do computador (só no Mini SK para PC). Um toque: mostra discos, memória, quem está usando cada porta, as peças instaladas (Node, npm, Git, Ollama), o tamanho das pastas dos projetos e o que dá para limpar. Faz backup dos projetos para outra pasta / HD externo. Também tem os botões 📱 Cara de celular / 💻 Tela grande para a janela.
No app original ele tinha estas funções/partes: esc, css, barra, pintar, peca, resumoTexto, analisar, montar, msg.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-86h-navegador.js` (era `app/js/86h-navegador.js`, 48 linhas)

```text
Crie js/98-86h-navegador.js. Ele faz: 🌐 Navegador de verdade — abre QUALQUER site sem sair do Mini SK (YouTube, GitHub, npm, Neon, Expo…). - 📦 no APK: é o navegador do próprio Android (AndroidBridge.navegar), com ◀ ▶, endereço e o voltar do celular. - 💻 no Mini SK para PC: uma janela de navegador própria (miniskPC.navegador). - 🌍 no PWA (navegador comum): os sites grandes proíbem aparecer dentro de outra página,.
No app original ele tinha estas funções/partes: temDeVerdade, arrumar, guardar, abrir, perguntar, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-86h-node-extra.js` (era `app/js/86h-node-extra.js`, 68 linhas)

```text
Crie js/98-86h-node-extra.js. Ele faz: Mini SK — 86h-node-extra.js Botões a mais no ⚡ Node (peça separada: se der problema, o Node continua igual): 🔗 Árvore ligada — o que o Node cria/muda (dist, arquivos novos) aparece sozinho na árvore 🤖 Chamar a IA · 🦙 Usar o Ollama · 👁 Ver na tela o que o npm run dev ligou.
No app original ele tinha estas funções/partes: puxar, ligarArvore, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-86i-comandos-cb.js` (era `app/js/86i-comandos-cb.js`, 76 linhas)

```text
Crie js/98-86i-comandos-cb.js. Ele faz: Mini SK — 86i-comandos-cb.js · ⚡ OS BOTÕES DO CAÇA-BUG DENTRO DO MINI SK (20/11) Os mesmos comandos prontos do terminal do Caça-Bug, num toque, rodando NA PASTA DO PROJETO: 📦 npm install · 🏗 build · 🔢 versões · 📋 npm list · ⏫ desatualizados · 🛡 falhas · 🧪 testes · 🧹 pacotes sem uso 🐙 git status/log/diff · 📦 o que pesa · 🐘 arquivos grandes · 🗑 restos da Replit · 🧾 logs · 🔑 senhas esquecidas.
No app original ele tinha estas funções/partes: mandar, planoPublicar, publicar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-86i-node-rodar.js` (era `app/js/86i-node-rodar.js`, 132 linhas)

```text
Crie js/98-86i-node-rodar.js. Ele faz: Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BIBLIOTECA (05/12) Fica no topo do painel ⚡ Node (peça separada: se der problema, o Node continua igual). 🚀 Rodar tudo: liga o lacre (se faltar — a página recarrega e CONTINUA sozinha), liga o Node, instala o que precisa e roda o comando certo do projeto.
No app original ele tinha estas funções/partes: pacote, comando, rodarTudo, procurar, porNoPackage, atualizar, secao, msg, rodar, buscar, instalar.
Ele chamava estes endereços: https://registry.npmjs.org/-/v1/search?size=15&text=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-banco.js` (era `app/js/87-banco.js`, 26 linhas)

```text
Crie js/98-banco.js. Ele faz: 🗄 Banco de Dados (Neon) dentro do Mini SK (17/11 · 05/12) Duas portas: 🗄 Ver e mexer — a ferramenta de sempre: tabelas, o que tem dentro, criar, acrescentar campo, baixar tudo. 🔗 Ligar o projeto — a IA desenha as tabelas, cria no banco e entrega o projeto já ligado (login + motor).
No app original ele tinha estas funções/partes: abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-links.js` (era `app/js/87-links.js`, 210 linhas)

```text
Crie js/98-links.js. Ele faz: Mini SK — 87-links.js 🔗 Meus Links: guarda os endereços dos seus PWAs e sites num lugar só (eles não somem como os "instalados" que o celular apaga). - Colar um ou vários links de uma vez; nome e ícone automáticos.
No app original ele tinha estas funções/partes: salvarLocal, salvar, carregar, sincNuvem, icone, nomeDe, extrair, build, juntar, adicionar, render, onListClick, paginaHTML, criarPagina, conversa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-87b-esquema.js` (era `app/js/87b-esquema.js`, 164 linhas)

```text
Crie js/98-87b-esquema.js. Ele faz: Mini SK — 87b-esquema.js · 📐 ESQUEMA DO PROJETO + 🏷 TECNOLOGIAS (20/11) Lê o projeto aberto (sem IA, sem gastar nada) e: 🏷 mostra as tecnologias que ele usa, em etiquetas coloridas (React, Express, SQLite, Neon…), como o CodeLens da Replit, e o comando para instalar o que ele pede;.
No app original ele tinha estas funções/partes: tecnologias, tem, blocoEntre, partirTopo, drizzle, prisma, sqlArquivos, lerEsquema, nomeDe, deps, visita, resumoParaIA, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-87c-ferramentas.js` (era `app/js/87c-ferramentas.js`, 26 linhas)

```text
Crie js/98-87c-ferramentas.js. Ele faz: Mini SK — 87c-ferramentas.js · 🧰 FERRAMENTAS SEM IA (20/11) As ferramentas que o outro Claude fez (divisor, juntador, conversor de imagem, leitor universal…) agora moram DENTRO do Mini SK: tocou, abre por cima, sem gastar nada de IA. ✕ volta para o editor.
No app original ele tinha estas funções/partes: abrirUma, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-87d-ferr-projeto.js` (era `app/js/87d-ferr-projeto.js`, 85 linhas)

```text
Crie js/98-87d-ferr-projeto.js. Ele faz: Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABERTO (30/11) Entram no mesmo 🧰 de sempre, numa faixa no topo "🆕 Com o projeto aberto": 🗺 Mapeador · 🔬 Dissecador · ✂️ Dividir e Juntar · 🚀 Meu Projeto. Abrem em tela cheia; o botão azul lá em cima usa o projeto (ou o arquivo) aberto — sem exportar zip.
No app original ele tinha estas funções/partes: mandarParaIA, abrir, fechar, projetoComoArquivo, espera, usarAberto, faixa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-87e-ligar.js` (era `app/js/87e-ligar.js`, 276 linhas)

```text
Crie js/98-87e-ligar.js. Ele faz: Mini SK — 87e-ligar.js · 🔗 LIGAR O PROJETO AO BANCO (05/12) O jeito novo, sem "porteiro" (servidor) para manter ligado: 🚪 Porta do usuário = os 2 endereços públicos do Neon (Auth + Data API). Vão dentro do projeto (banco/config.js). Não são segredo.
No app original ele tinha estas funções/partes: lerJ, gravarJ, conexaoDono, ligacao, semBarra, nomeLimpo, normalizar, lit, gerarSQL, sqlTexto, lerSpec, gravarSpec, iaDesenha, traduzir, auth, criarNoBanco, arquivosDoProjeto, porNoProjeto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-87f-cofre-gh.js` (era `app/js/87f-cofre-gh.js`, 101 linhas)

```text
Crie js/98-87f-cofre-gh.js. Ele faz: Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): chaves trancadas com a sua senha num repositório PRIVADO do seu GitHub. Abre em qualquer lugar. Dentro dele: 🔗 Ligar o projeto ao banco (Neon).
No app original ele tinha estas funções/partes: esc, ler, gravar, status, derivar, b64, deB64, trancar, abrirTranca, carregar, salvar, telaEntrar, entrar, telaCofre.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-inventario.js` (era `app/js/88-inventario.js`, 183 linhas)

```text
Crie js/98-inventario.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: texto, limpaTag, familia, analisar, lerArquivos, doProjeto, completude, grupos, oQueFaz, render, manualMD, pedirIA, build.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-config.js` (era `app/js/89-config.js`, 327 linhas)

```text
Crie js/98-config.js. Ele faz: Mini SK — 89-config.js ⚙️ Configuração: 🔑 Cofre de chaves (IA, GitHub e "Minhas chaves"). Tudo guardado SÓ neste aparelho. Sem login, sem nuvem.
No app original ele tinha estas funções/partes: extras, cofreLocal, aplicaCofre, auto, enviaProjeto, sincPlayground, setStatus, build, renderAll, renderConta, todasAsChaves, renderCofre, conteudoDoCofre, baixarCofre, trazerCofre, mask, renderBackup, renderNuvem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-89b-cacador.js` (era `app/js/89b-cacador.js`, 123 linhas)

```text
Crie js/98-89b-cacador.js. Ele faz: Mini SK — 89b-cacador.js 🐞 CAÇADOR DE ERROS (para qualquer app que você rodar aqui) Junta num lugar só os erros da PRÉVIA (tela), das chamadas ao SERVIDOR e dos TERMINAIS (⚡ Node, 📱 Termux, 💻 PC). Diz em português se é normal,.
No app original ele tinha estas funções/partes: esconder, explicar, anotar, falou, diagnostico, pintarBotao, relatorio, pintar, abrir.
Ele chamava estes endereços: sw.js, http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-github.js` (era `app/js/90-github.js`, 369 linhas)

```text
Crie js/98-github.js. Ele faz: Mini SK — 90-github.js Repositório no GitHub, direto do navegador (sem servidor, sem Replit): - Cole seu token (github.com/settings/tokens — "Fine-grained", com acesso "Contents: Read and write" nos repositórios; para criar repositório.
No app original ele tinha estas funções/partes: explain, pool, worker, gitSha, parseRepo, linkKey, getLink, setLink, marcarSinc, status, importRepo, push, comPaciencia, createRepo, enablePages, ensureUser, repoSlug, resolveRepo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-acoes.js` (era `app/js/91-acoes.js`, 232 linhas)

```text
Crie js/98-acoes.js. Ele faz: Mini SK — 91-acoes.js ⚙️ Execuções no GitHub (Actions) — dentro do painel 🐙 GitHub. Antes o Mini SK só ENVIAVA. Agora ele também mostra o que o GitHub faz com o que foi enviado:.
No app original ele tinha estas funções/partes: stop, status, base, mount, pickRepo, load, renderWorkflows, renderRuns, onClick, follow, tick, detail, logExcerpt, downloads, afterPush.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/98-91b-publicar.js` (era `app/js/91b-publicar.js`, 127 linhas)

```text
Crie js/98-91b-publicar.js. Ele faz: Mini SK — 91b-publicar.js 🚀 PUBLICAR — um botão para cada coisa (igual ao APK Builder): 🌐 Site / PWA (GitHub Pages) · 📦 APK · 💻 .exe E a lista 📜 MINHAS PUBLICAÇÕES: o link fica guardado e NÃO some quando.
No app original ele tinha estas funções/partes: hist, guardar, pintarHist, publicarSite, ondePegar, tudo, build, rodar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 44 — `js/98-91c-projetos-gh.js` (era `app/js/91c-projetos-gh.js`, 200 linhas)

```text
Crie js/98-91c-projetos-gh.js. Ele faz: Mini SK — 91c-projetos-gh.js 🐙 PROJETOS NO GITHUB — igual ao SK da Replit: - Com o token do GitHub, a lista dos seus repositórios aparece em 🗂 Projetos (os 100 mais recentes primeiro + "Mais antigos" + 🔎 pesquisa em todos).
No app original ele tinha estas funções/partes: lerPref, linkDe, sincDe, situacao, selo, botoes, locaisPorRepo, carregar, pesquisar, pintar, abrirRepo, enviarProjeto, tirarDoAparelho, onClick, montar, ligarLista, atualizar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 45 — `js/98-playground.js` (era `app/js/92-playground.js`, 385 linhas)

```text
Crie js/98-playground.js. Ele faz: Mini SK — 92-playground.js ▶️ Playground isolado, que abre ao lado (não é a primeira tela). Vem do CodeLens, sem servidor: - HTML (+ CSS + JS), React (JSX) e Python (no próprio navegador).
No app original ele tinha estas funções/partes: App, fresh, esc, prepJSX, page, add, cleanPage, detectMode, build, slug, setMode, paintTabs, paintAll, clearCon, log, run, full, close.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 46 — `js/98-92c-importar.js` (era `app/js/92c-importar.js`, 85 linhas)

```text
Crie js/98-92c-importar.js. Ele faz: Mini SK — 92c-importar.js 📥 IMPORTAR TUDO / ✂️ PICOTAR — o Picotador dentro do Mini SK. Abre memória, backup de tudo, projeto .zip e conversas do ChatGPT/Claude, deixa escolher só o pedaço, e TRAZ DIRETO para o Mini SK (sem baixar nada):.
No app original ele tinha estas funções/partes: trazerProjetos, porMemoria, build.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 47 — `js/98-conversa.js` (era `app/js/93-conversa.js`, 144 linhas)

```text
Crie js/98-conversa.js. Ele faz: Mini SK — 93-conversa.js 🧩 Desembaralhar conversa: lê uma conversa copiada do app de IA (Monica, ChatGPT, Claude…) onde o código veio SEM marcação (sem ```), separa o que é texto e o que é código, e recupera cada arquivo:.
No app original ele tinha estas funções/partes: codeScore, sniff, slug, parse, startBlock, indexMD, cercaMD, langMD, blocoMD, toTXT.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 48 — `js/98-fatiador.js` (era `app/js/94-fatiador.js`, 392 linhas)

```text
Crie js/98-fatiador.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: lineStates, nameOfJs, splitByStarts, pullComments, splitJs, tryBase, short, splitCss, splitPy, splitMd, splitPlain, splitHtml, push, langOf, slice, rejoin, fence, slug.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 49 — `js/98-pwa.js` (era `app/js/95-pwa.js`, 613 linhas)

```text
Crie js/98-pwa.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: gradFill, shapePath, hexA, content, draw, render, toBytes, svg, ico, iconFiles, saveFiles, rel, resolveFrom, titleOf, slug, initials, colorOf, manifestOf.
Ele chamava estes endereços: ./. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 50 — `js/98-apk.js` (era `app/js/96-apk.js`, 1573 linhas)

```text
Crie js/98-apk.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: wfNome, receitas, MainActivity, Voz, Fala, Ponte, mandar, salvar, nomeDe, local, slug, pkgPart, readCfg, validPkg, prepare, servir, EXE_RECEITA, temServidor.
O original usava as bibliotecas electron, path, fs, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.github.com/repos/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 51 — `js/98-96b-eas.js` (era `app/js/96b-eas.js`, 330 linhas)

```text
Crie js/98-96b-eas.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: versaoBase, majorExpo, lerJson, conferir, add, corrigir, testarExpo, expoGQL, pegarNumero, repoOf, guardarSegredo, enviarEGerar, ultimo, parar, acompanhar, tick, status, build.
O original usava as bibliotecas fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.expo.dev/graphql. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 52 — `js/98-96c-preparar.js` (era `app/js/96c-preparar.js`, 554 linhas)

```text
Crie js/98-96c-preparar.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: lerJSON, raizPkg, permissoes, analisar, add, pastaDoBuild, nomeApp, idApp, receitaCap, criarCapacitor, MAIN_CJS, criarJanela, criarDesktop, receita, gerarPlano, tirarReplitDoCodigo, fazerTudo, quer.
O original usava as bibliotecas electron, path, fs, url: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 53 — `js/98-96d-exe-minisk.js` (era `app/js/96d-exe-minisk.js`, 27 linhas)

```text
Crie js/98-96d-exe-minisk.js. Ele faz: Mini SK — 96d-exe-minisk.js Quando o projeto aberto é o PRÓPRIO Mini SK, o .exe sai como o Mini SK para PC de verdade (com o terminal do computador, a ponte e a pasta viva), e não a "casca só de tela" (que abria o terminal pedindo Termux).
No app original ele tinha estas funções/partes: desligarPlaca, log, portaOcupada, portaLivre, rodarSaida, donoDaPorta, servirApp, ligarTudo, pedir, ollamaLigado, ligarOllama, abrirNavegador, lerJanela, guardarJanela, abrirJanela, vigiarTelaPreta, matar, iniciarTerminal.
O original usava as bibliotecas electron, child_process, path, fs, http, net, crypto, ws, os, msedge-tts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 54 — `js/98-96e-exe-python.js` (era `app/js/96e-exe-python.js`, 33 linhas)

```text
Crie js/98-96e-exe-python.js. Ele faz: Mini SK — 96e-exe-python.js 🪶 Programa .exe LEVE (Python, um arquivo só) — igual ao do jurídico que funciona. Sem Electron: pequeno (uns 10 MB) e sem tela preta. Abre o app numa janela do Edge/Chrome. Para o próprio Mini SK, já vem com o "lacre" ligado.
No app original ele tinha estas funções/partes: Pagina, __init__, send_head, end_headers, log_message, ja_ligado, abrir_janela, main, pasta_documentos, log, ollama_ligado, ligar_ollama, desligar_ollama, responder, do_GET, do_POST, nome_proj, dentro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 55 — `js/98-analise.js` (era `app/js/97-analise.js`, 455 linhas)

```text
Crie js/98-analise.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: explain, scriptHelp, parseCatalog, analyze, addUse, treeText, walk, planMD, unifiedPkg, sortObj, batText, cercaMD, langMD, blocoMD, aiPack, parseMarked, cleanViteConfig, rep.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 56 — `js/98-97b-cacabug.js` (era `app/js/97b-cacabug.js`, 185 linhas)

```text
Crie js/98-97b-cacabug.js. Ele faz: Mini SK — 97b-cacabug.js 🔬 Caça-Bug — DENTRO do Mini SK (não é um app separado): - 🔍 lê o projeto aberto inteiro (o motor do Laboratório) e acha os defeitos: nome declarado 2 vezes, erro de escrita, arquivo que não existe, botão que.
No app original ele tinha estas funções/partes: script, carregar, converter, atual, onde, abrirEm, paraIA, pedidoConserto, procurar, itemProblema, aoVivo, pintar, problemaDe, opcoesComparar, comparar, build, visivel, pintarVivos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 57 — `js/98-97c-modularizar.js` (era `app/js/97c-modularizar.js`, 316 linhas)

```text
Crie js/98-97c-modularizar.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: dirDe, normalizar, juntarCaminho, relativo, externo, moverCss, fix, nomeLimpo, pad, linhas, idsDe, andar, declaradosNaHora, idsPadrao, partirScript, usaNaHora, dividir, tag.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 58 — `js/98-97d-faxina.js` (era `app/js/97d-faxina.js`, 201 linhas)

```text
Crie js/98-97d-faxina.js. Ele faz: Mini SK — 97d-faxina.js  ·  🧹 Faxina do projeto (antes de importar) Para projetos grandes (ex.: o jurídico do Replit). Olha o pacote/pasta SEM encher o Mini SK e mostra, em português: 1. 🗑 LIXO: node_modules, .git, caches do Replit… (quanto pesa cada um).
No app original ele tinha estas funções/partes: mascarar, tam, ehTexto, precisaLer, ehLixo, deArquivo, dePasta, doProjeto, tirarRaiz, analisar, add, pega, build, rodar, mostrar, acao, levarTalvez, zipLimpo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 59 — `js/98-97f-faxina-pc.js` (era `app/js/97f-faxina-pc.js`, 209 linhas)

```text
Crie js/98-97f-faxina-pc.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: chamar, diagnosticar, somaLixo, somaNM, somaDup, relatorio, mandarParaIA, build, pintar, corpo, telaOlhar, rodar, telaLimpar, verQt, telaHD, pintaPs, passo, telaZip.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 60 — `js/98-api.js` (era `app/js/98-api.js`, 150 linhas)

```text
Crie js/98-api.js. Ele faz: Mini SK — 98-api.js 🧪 Testador da API do próprio projeto (o servidor rodando no seu PC, ex.: http://localhost:8080 ou o EXE leve em 127.0.0.1:18633). - Acha sozinho as ROTAS do servidor no código (Express, Fastify, Hono,.
No app original ele tinha estas funções/partes: lineOf, analyze, toRe, fullPath, req, save, show, send, hint, allGet, build, scan, loc.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 61 — `js/98-98c-montar.js` (era `app/js/98c-montar.js`, 88 linhas)

```text
Crie js/98-98c-montar.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: slug, noFimDoBody, achar, receitaAuto, lerReceita, hubHTML, semChiclete, fazer.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 62 — `js/98-98d-montar-painel.js` (era `app/js/98d-montar-painel.js`, 79 linhas)

```text
Crie js/98-98d-montar-painel.js. Ele faz: Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12) O 🧩 Montar (o montar.py do Caça-Bug, feito em JS) só rodava quando a IA escrevia "MONTAR:" — e isso gasta crédito. Agora tem botão, SEM IA: 1) ponha os HTML soltos na pasta fontes/ (ou deixe soltos no projeto);.
No app original ele tinha estas funções/partes: secao, ligar, instalar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 63 — `js/98-98e-tocar-mudar.js` (era `app/js/98e-tocar-mudar.js`, 20 linhas)

```text
Crie js/98-98e-tocar-mudar.js. Ele faz: 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12) Abre o HTML do projeto, você toca em cima de qualquer coisa e muda ali mesmo. A ferramenta é ferramentas/laboratorio-visual.html (também funciona sozinha).
No app original ele tinha estas funções/partes: abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 64 — `js/98-98f-simular.js` (era `app/js/98f-simular.js`, 167 linhas)

```text
Crie js/98-98f-simular.js. Ele faz: Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12) Sem mandar para o GitHub e sem baixar no celular a cada mudança: 1) mostra o app numa TELA DE CELULAR (pequeno / grande / tablet); 2) "🔎 Vai dar problema?" — olha o projeto e diz, para cada jeito de usar:.
No app original ele tinha estas funções/partes: desligar, rol, lista, ler, resolver, externo, examinar, add, consertar, montarPagina, dataURL, abrir, pintar, clique, mudou.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 65 — `js/98-98g-tudo.js` (era `app/js/98g-tudo.js`, 163 linhas)

```text
Crie js/98-98g-tudo.js. Ele faz: Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12) Um painel só, com um botão para cada coisa. Toca e já faz: SEM terminal (JS, funciona em qualquer lugar: PWA, arquivo, APK): 🔓 Destravar e sem cache · 🧩 Montar (ferramentas HTML → .js) · 🔗 Juntar num HTML.
No app original ele tinha estas funções/partes: precisa, ehHtml, texto, atualizar, desligar, rol, noHead, destravarHtml, destravar, caminho, htmlAlvo, juntar, dividir, backup, clicar, build, nomeProj.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 66 — `js/98-98h-suas.js` (era `app/js/98h-suas.js`, 110 linhas)

```text
Crie js/98-98h-suas.js. Ele faz: Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI PARA ELAS As ferramentas que o Maikon mandou (Comparador Jurídico, Corretor de Tela, Organizador de Códigos, Laboratório HTML, Faxina SK) entram no 🧰 Ferramentas e no 🧰 Tudo, em JS (carregam só quando abre). Em QUALQUER ferramenta aberta (as de antes e estas), o botão 📦 Mandar o projeto coloca o.
No app original ele tinha estas funções/partes: LISTA, carregar, baixar, tenta, mandarProjeto, nota, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 67 — `js/98-98i-oficina.js` (era `app/js/98i-oficina.js`, 226 linhas)

```text
Crie js/98-98i-oficina.js. Ele faz: Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B) Tudo num lugar, DENTRO do Mini SK (sem janelinha): ⚖️ Processo  — PDF → peças em ordem, limpeza com filtros que têm nome, frases para tirar, ficar só com…, trecho decisivo, busca.
No app original ele tinha estas funções/partes: abrir, fechar, card, precisaProjeto, telaProcesso, organizar, pintarRes, escolhidos, aplicar, terminalLigado, telaReceitas, zipDoProjeto, escolherArquivos, noTerminal, out, aqui, andar, lado.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 68 — `js/98-banco-kit.js` (era `app/js/lib/banco-kit.js`, 6 linhas)

```text
Crie js/98-banco-kit.js. Ele faz: Kit do banco que o Mini SK põe nos projetos (banco/conta.js e banco/entrar.js). Gerado em 05/12.
No app original ele tinha estas funções/partes: ler, gravar, semBarra, cfg, configurado, salvarCfg, erroLegivel, pedir, auth, guardarSessao, pegarJwt, jwt, criarConta, entrar, sair, usuario, api, fazer.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 69 — `js/98-cofre-arquivo.js` (era `app/js/lib/cofre-arquivo.js`, 61 linhas)

```text
Crie js/98-cofre-arquivo.js. Ele faz: 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier depois. Guarda SÓ as chaves (IA, GitHub, Expo, pesquisa e "Minhas chaves"), trancadas com uma senha sua (AES-GCM 256 + PBKDF2 com 250 mil voltas — sem a senha, o arquivo não abre). Assim dá para levar as chaves de um app/aparelho para outro sem passar pelo WhatsApp.
No app original ele tinha estas funções/partes: b64, deB64, chaveDaSenha, normal, selar, abrir, contar, mascara.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 70 — `js/98-expo-core.js` (era `app/js/lib/expo-core.js`, 208 linhas)

```text
Crie js/98-expo-core.js. Ele faz: expo-core.js — ☁️ Consertar um projeto EXPO para gerar APK pelo EAS Usado pelo Caça-Bug (Diagnóstico) e pelo Mini SK (painel ☁️ EAS). Junta o que os geradores antigos faziam separado (app.json, eas.json, autorizações, receita do GitHub) + limpeza da Replit, numa passada só.
No app original ele tinha estas funções/partes: json, raizDe, slugDe, ler, permissoes, tem, consertar, existe, tirarImg, limpa, base.
O original usava as bibliotecas fs: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 71 — `js/98-ferr-embutidas.js` (era `app/js/lib/ferr-embutidas.js`, 3 linhas)

```text
Crie js/98-ferr-embutidas.js. Ele faz: Ferramentas do Mini SK embutidas (gerado). Só é carregado quando o Mini SK abre fora de um site.
No app original ele tinha estas funções/partes: baixar, log, ext, b64, norm, lerProjeto, juntar, achar, dataUri, cssDentro, dividir, num, aviso, copiar, abrirDB, todos, gravar, tirar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 72 — `js/98-guia-maikon.js` (era `app/js/lib/guia-maikon.js`, 119 linhas)

```text
Crie js/98-guia-maikon.js. Ele faz: 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A IA de cada app lê isto sozinha: assim ela já sabe o que ele tem, para que serve cada coisa, e quando é melhor mandar para outra ferramenta ou "levar para o Claude". Para atualizar: troque este arquivo nos apps (o Claude manda a versão nova junto).
No app original ele tinha estas funções/partes: resumoParaClaude, esconder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 73 — `js/98-analise.js` (era `app/js/lib/lab/30-analise.js`, 177 linhas)

```text
Crie js/98-analise.js. Ele faz: Laboratório — 30-analise.js: lê o projeto INTEIRO (vários arquivos ou um HTML só) e descobre: os arquivos, como cada página carrega, as funções (o que fazem, quem chama quem), as ligações entre arquivos, dependências, rotas, e os problemas. O "motor" das funções é o do 🔪 Desmontar.
No app original ele tinha estas funções/partes: explicar, tipoArq, ehBiblioteca, linhaDe, lerJS, analisarCodigo, importsPorTexto, resolver, tenta, prob, tem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 74 — `js/98-comparar.js` (era `app/js/lib/lab/50-comparar.js`, 131 linhas)

```text
Crie js/98-comparar.js. Ele faz: Laboratório — 50-comparar.js: ⚖️ A (o que funciona) × B (o que não funciona), lado a lado. Mostra arquivos novos/sumidos/mudados, as funções que mudaram e os problemas que só existem em B.
No app original ele tinha estas funções/partes: diff, norm, ladoAlado, lin, chave, par, linhaF.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 75 — `js/98-oficina-motor.js` (era `app/js/lib/oficina-motor.js`, 178 linhas)

```text
Crie js/98-oficina-motor.js. Ele faz: Mini SK — oficina-motor.js (gerado): o motor do processo da Oficina SK (ler PDF/Word + separar peças, limpar, datar, ordenar). Mesmo código da Oficina, com um "OF" mínimo.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 76 — `js/98-base.js` (era `app/js/lib/picotador/00-base.js`, 35 linhas)

```text
Crie js/98-base.js. Ele faz: Picotador — 00-base.js: peças comuns (tela, avisos, baixar, tamanhos).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 77 — `js/98-ler.js` (era `app/js/lib/picotador/10-ler.js`, 93 linhas)

```text
Crie js/98-ler.js. Ele faz: Picotador — 10-ler.js: descobre o que é o arquivo e transforma tudo num formato só. Conversa = { titulo, data, origem, mensagens: [{ role: 'user'|'assistant', content }], diario } Projeto  = { name, files: { caminho: { text } | { b64 } }, folders: [] , ...resto do Mini SK }.
No app original ele tinha estas funções/partes: ehMsg, doChatGPT, doClaude, doMarkdown, deJSON, deZip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 78 — `js/98-projetos.js` (era `app/js/lib/picotador/20-projetos.js`, 82 linhas)

```text
Crie js/98-projetos.js. Ele faz: Picotador — 20-projetos.js: backup de tudo / projeto .zip → escolher projetos, refazer o .zip original, separar um backup por projeto e abrir a memória (.sk) de cada um para picotar.
No app original ele tinha estas funções/partes: nMem, resumo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 79 — `js/98-mensagens.js` (era `app/js/lib/picotador/30-mensagens.js`, 129 linhas)

```text
Crie js/98-mensagens.js. Ele faz: Picotador — 30-mensagens.js: escolher a conversa, marcar só o pedaço que quer, dividir em partes e baixar como memória do Mini SK, texto (.md) ou os códigos (.zip).
No app original ele tinha estas funções/partes: tokens, pintar, paraMD, paraMemoria, escolhidas, diario.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 80 — `js/98-plano-core.js` (era `app/js/lib/plano-core.js`, 171 linhas)

```text
Crie js/98-plano-core.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ext, uniq, normRota, arvore, andar, gerar, chave, dedup, temRota, tem, markdown, tab.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 81 — `js/98-receita-core.js` (era `app/js/lib/receita-core.js`, 139 linhas)

```text
Crie js/98-receita-core.js. Ele faz: receita-core.js — 🧬 Receita para recriar um projeto (sem IA). Lê os arquivos, descobre o que cada um faz e monta: - RECEITA.md: visão geral, estrutura modular proposta, ordem de montagem e UM PEDIDO PRONTO POR ARQUIVO (para colar em qualquer IA, até as pequenas);.
No app original ele tinha estas funções/partes: slug, base, semExt, uniq, papel, descricao, itens, usa, rotasDe, chamadasDe, ordenar, visita, gerar, titulo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 82 — `js/98-receitas-prontas.js` (era `app/js/lib/receitas-prontas.js`, 4 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: Mini SK — receitas prontas (dados).
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 83 — `js/98-saldo-comum.js` (era `app/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 84 — `js/98-selar.js` (era `app/js/lib/selar.js`, 94 linhas)

```text
Crie js/98-selar.js. Ele faz: Mini SK — js/lib/selar.js "Tranca" um segredo do jeito que o GitHub exige para guardar em Settings → Secrets (libsodium "sealed box"): chave temporária (X25519) + nonce = BLAKE2b(chaveTemp || chaveDoRepo, 24 bytes).
No app original ele tinha estas funções/partes: add64, add64c, compress, blake2b, b64para, paraB64, selar, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 85 — `js/98-comparador.js` (era `app/js/lib/suas/comparador.js`, 3 linhas)

```text
Crie js/98-comparador.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: init, switchTab, setupDragDrop, loadZip, loadZipFile, normalPath, compareZips, renderList, showDiff, diffLines, esc, analyzeProject, analisarProjeto, analyzeComparison, renderAnalysis, populateFileSelector, showSideBySide, setupAutoSave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 86 — `js/98-corretor.js` (era `app/js/lib/suas/corretor.js`, 3 linhas)

```text
Crie js/98-corretor.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: carregarArquivo, analisarECorrigir, injetarNoStyle, log, limparLog, copiarCorrigido, baixarCorrigido, setStatus, formatarTamanho.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 87 — `js/98-faxina.js` (era `app/js/lib/suas/faxina.js`, 3 linhas)

```text
Crie js/98-faxina.js. Ele é uma parte de logica do app.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 88 — `js/98-laboratorio.js` (era `app/js/lib/suas/laboratorio.js`, 3 linhas)

```text
Crie js/98-laboratorio.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque, alvoDe, bloqueia.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 89 — `js/98-lista.js` (era `app/js/lib/suas/lista.js`, 2 linhas)

```text
Crie js/98-lista.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 90 — `js/98-organizador.js` (era `app/js/lib/suas/organizador.js`, 3 linhas)

```text
Crie js/98-organizador.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: fmtB, esc, u16, bytes, indice, dadosDe, texto, tipoDe, tituloDe, funcoesDe, fnv, assinatura, parecido, adicionar, lerZip, analisar, raiz, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 91 — `js/98-voz-conversa.js` (era `app/js/lib/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 92 — `js/98-tema.js` (era `app/js/tema.js`, 61 linhas)

```text
Crie js/98-tema.js. Ele faz: 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista). Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨. Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela.
No app original ele tinha estas funções/partes: lerTam, celular, aplicarTam, ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 93 — `js/98-faxina.js` (era `electron/faxina.cjs`, 276 linhas)

```text
Crie js/98-faxina.js. Ele faz: 🧹 faxina.cjs — o motor do Faxina PC, já DENTRO do programa (sem Python, sem baixar nada). Fica em http://127.0.0.1:7721 e só aceita pedidos deste computador (127.0.0.1) e com o código secreto. REGRAS DE SEGURANÇA (de propósito): • Diagnóstico = só OLHA (ler tamanho, listar). Nunca muda nada.
No app original ele tinha estas funções/partes: tamanhoPasta, guardarMaior, ordenar, acharPastas, duplicados, hashCurto, souAdmin, discos, programas, inicializacao, antivirus, pastasLixo, quarentena, copiarRecursivo, apagarRecursivo, esvaziarQuarentena, unidades, listarArquivos.
O original usava as bibliotecas http, fs, path, os, crypto, child_process, electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 94 — `js/98-ponte.js` (era `electron/ponte.cjs`, 82 linhas)

```text
Crie js/98-ponte.js. Ele faz: Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celular, roda no Termux). Leva o projeto da árvore para ~/minisk/NOME e traz de volta o que o terminal criou (dist, arquivos novos…). Só o próprio celular enxerga (127.0.0.1) e só quem tem o código entra.
No app original ele tinha estas funções/partes: nomeProj, dentro, responder, corpo, andar.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 95 — `js/98-terminal.js` (era `electron/terminal.cjs`, 98 linhas)

```text
Crie js/98-terminal.js. Ele faz: Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd (o do Termux), então o painel 📱/💻 do Mini SK funciona sem mudar nada. Cada linha que você digita roda como um comando (cmd no Windows). Ctrl+C para o comando que está rodando. "cd" muda de pasta.
No app original ele tinha estas funções/partes: matar, iniciarTerminal, mandar, curto, prompt, trocarLinha, parar, expandir, rodar, tecla.
O original usava as bibliotecas ws, child_process, path, fs, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 96 — `js/98-saude.js` (era `electron/saude.cjs`, 159 linhas)

```text
Crie js/98-saude.js. Ele faz: 🩺 Saúde do computador — para o Mini SK para PC. Mostra, em português simples: espaço nos discos, memória, o que está usando as portas, as peças instaladas (Node, npm, Git, Ollama), o tamanho das pastas do Mini SK e o que dá para limpar. Também faz cópia de segurança (backup) dos projetos para outra pasta / HD externo.
No app original ele tinha estas funções/partes: rodar, tamanho, discos, nomesDosProgramas, portas, versao, analisar, apagarConteudo, limpar, backup, fecharPrograma.
O original usava as bibliotecas child_process, os, fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 97 — `js/98-voz.js` (era `electron/voz.cjs`, 85 linhas)

```text
Crie js/98-voz.js. Ele faz: 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não precisa de Python). Liga sozinha junto com o programa, em http://127.0.0.1:7790 — o mesmo endereço do voz-francisco.py, então os apps (Meu Chat, Assistente Jurídico…) usam igualzinho: ⚙️ → Voz → 🗣 Francisco. Usa a voz do Microsoft Edge (pacote msedge-tts). Precisa de internet. Só aceita pedidos deste PC.
No app original ele tinha estas funções/partes: umAudio, falar, vozes, cabecalhos, json, ligar.
O original usava as bibliotecas http, msedge-tts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 98 — `js/98-preload-nav.js` (era `electron/preload-nav.cjs`, 4 linhas)

```text
Crie js/98-preload-nav.js. Ele faz: 🌐 o Navegador do Mini SK só pode pedir uma coisa ao programa: abrir a página no navegador do Windows.
O original usava as bibliotecas electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 99 — `js/98-preload.js` (era `electron/preload.cjs`, 6 linhas)

```text
Crie js/98-preload.js. Ele faz: Conta para o Mini SK que ele está no PC (terminal e ponte já ligados pelo programa).
No app original ele tinha estas funções/partes: arg.
O original usava as bibliotecas electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 100 — `js/98-98b-rotas.js` (era `app/js/98b-rotas.js`, 312 linhas)

```text
Crie js/98-98b-rotas.js. Ele faz: Mini SK — 98b-rotas.js  ·  🧭 Mapa de Rotas (tela × servidor × manual) Para o "Failed to fetch" / "não encontrado" / tela azul: 1. Acha as CHAMADAS que a tela faz (/api/...), as ROTAS que o servidor tem e as rotas que o MANUAL/plano diz (arquivos .md ou texto colado).
No app original ele tinha estas funções/partes: semQuery, comParams, chave, casa, lev, metodoDe, rotasDoManual, mapear, metodoOk, prefixo, unicos, trocarNome, planoB, achar, banco, ler, gravar, json.
No original isto era SERVIDOR com as rotas GET /y, GET /x. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 101 — `js/98-banco-neon.js` (era `app/ferramentas/banco-neon.html`, 581 linhas)

```text
Crie js/98-banco-neon.js. Ele faz: Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 102 — `js/98-analisador-v2.js` (era `app/ferramentas/cloud/analisador-v2.html`, 1482 linhas)

```text
Crie js/98-analisador-v2.js. Ele faz: Analisador Local de Projetos — V2 — Analisador Local de Projetos — V2.
No app original ele tinha estas funções/partes: extension, normalize, setStatus, formatBytes, importFiles, renderFileList, openFile, updateEditorInfo, scheduleSave, saveProject, restoreProject, pasteCode, newFile, downloadCurrent, downloadBlob, createElement, heading, card.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 103 — `js/98-analisador.js` (era `app/ferramentas/cloud/analisador.html`, 1021 linhas)

```text
Crie js/98-analisador.js. Ele faz: Analisador de Projetos — 🔍 Analisador.
No app original ele tinha estas funções/partes: setupEventListeners, mudarPagina, carregarPagina, renderUpload, renderAnalise, renderPreview, renderEstrutura, renderExportar, analisarProjeto, gerarEstrutura, visualizar, remover, copiarEstrutura, exportarZip, exportarJSON, abrirModalNomeProjeto, confirmarNomeProjeto, abrirModal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 104 — `js/98-caca-sql.js` (era `app/ferramentas/cloud/caca-sql.html`, 337 linhas)

```text
Crie js/98-caca-sql.js. Ele faz: 🔍 Caça Esquema SQL — 🔍 Caça Esquema SQL.
No app original ele tinha estas funções/partes: processarZip, criarBloco, copiar, escapar, escaparHTML, mostrarStatus.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 105 — `js/98-cofre-config.js` (era `app/ferramentas/cloud/cofre-config.html`, 636 linhas)

```text
Crie js/98-cofre-config.js. Ele faz: ⚖️ Cofre de Configurações — 🔐 Cofre de Configurações.
No app original ele tinha estas funções/partes: init, salvar, render, renderTabs, renderItems, renderStats, setAba, salvarAba, deletarAba, openModal, closeModal, preencherSelectAbas, salvarItem, editarItem, deletarItem, toggleOcultar, copiarValor, copiarExport.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 106 — `js/98-colecionador-codigo.js` (era `app/ferramentas/cloud/colecionador-codigo.html`, 588 linhas)

```text
Crie js/98-colecionador-codigo.js. Ele faz: Colecionador de Código — 📦 Colecionador de Código.
No app original ele tinha estas funções/partes: adicionarArquivos, renderLista, remover, setModo, setP, lerArquivo, analisar, gerarCompleto, gerarRapido, gerarFuncoes, gerarMapa, extrairFuncoes, extrairEventos, extrairAPIs, extrairVariaveis, extrairSeletores, tentarDescreverFuncao, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 107 — `js/98-comandos-termux.js` (era `app/ferramentas/cloud/comandos-termux.html`, 307 linhas)

```text
Crie js/98-comandos-termux.js. Ele faz: 📦 Banco de Comandos Termux — 📦 Banco de Comandos Termux.
No app original ele tinha estas funções/partes: copiar, filtrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 108 — `js/98-conversor-imagem.js` (era `app/ferramentas/cloud/conversor-imagem.html`, 476 linhas)

```text
Crie js/98-conversor-imagem.js. Ele faz: Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico.
No app original ele tinha estas funções/partes: carregarImagem, setModo, processar, fazerOCR, fazerComprimir, setProgresso, copiarTexto, baixarImagem, limpar, formatBytes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 109 — `js/98-desmontador-backup.js` (era `app/ferramentas/cloud/desmontador-backup.html`, 626 linhas)

```text
Crie js/98-desmontador-backup.js. Ele faz: Restaurador Universal — ♻️ Restaurador Universal v21/11-A.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 110 — `js/98-destravar-html.js` (era `app/ferramentas/cloud/destravar-html.html`, 195 linhas)

```text
Crie js/98-destravar-html.js. Ele faz: 🔓 Destravar HTML — 🔓 Destravar HTML.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 111 — `js/98-detector-api.js` (era `app/ferramentas/cloud/detector-api.html`, 659 linhas)

```text
Crie js/98-detector-api.js. Ele faz: Detector e Corretor de API — 🔍 Detector de Problemas de API.
No app original ele tinha estas funções/partes: analisarCodigo, mostrarResultados, corrigirUm, corrigirTudo, copiarResultado, analisarNovamente, limparTudo, escapeRegex, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 112 — `js/98-divisor-html.js` (era `app/ferramentas/cloud/divisor-html.html`, 718 linhas)

```text
Crie js/98-divisor-html.js. Ele faz: Divisor de HTML — ✂️ Divisor de HTML Gigante.
No app original ele tinha estas funções/partes: estimarPartes, setModo, setProgresso, dividir, dividirAuto, dividirSoCSS, dividirSoJS, dividirSecoes, dividirLinhas, dividirHTMLporSecoes, gerarIndex, mostrarResultado, verPreview, baixarUma, baixarTodas, baixarZip, gerarCabecalho, getIconeTipo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 113 — `js/98-juntador-plus.js` (era `app/ferramentas/cloud/juntador-plus.html`, 335 linhas)

```text
Crie js/98-juntador-plus.js. Ele faz: Juntador de Projetos — Plus — 🔧 Juntador de Projetos — Plus.
No app original ele tinha estas funções/partes: esc, fmt, ICO, por, adicionar, render, log, pega, resolver, acha, b64, rola, opcoesCor, corrigir, semChiclete, diagnosticar, embutirPagina, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 114 — `js/98-juntador.js` (era `app/ferramentas/cloud/juntador.html`, 457 linhas)

```text
Crie js/98-juntador.js. Ele faz: Juntador de Projetos HTML — 🔧 Juntador de Projetos HTML.
No app original ele tinha estas funções/partes: adicionarArquivos, renderLista, remover, getIcone, getTipo, lerArquivo, addLog, juntar, baixar, copiarCodigo, limparTudo, formatBytes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 115 — `js/98-leitor-universal.js` (era `app/ferramentas/cloud/leitor-universal.html`, 1264 linhas)

```text
Crie js/98-leitor-universal.js. Ele faz: 📂 Leitor Universal de Arquivos — Leitor Universal de Arquivos.
No app original ele tinha estas funções/partes: processFile, detectFormat, renderAll, renderAIStudio, renderMsg, renderChatGPT, renderMessages, renderGenericJSON, renderText, renderRaw, showTab, toggleConv, resetApp, esc, escJS, fmtDate, formatBytes, infoBox.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 116 — `js/98-monica-guia.js` (era `app/ferramentas/cloud/monica-guia.html`, 345 linhas)

```text
Crie js/98-monica-guia.js. Ele faz: API Monica — Guia Visual — 🤖 API Monica — Guia Visual.
No app original ele tinha estas funções/partes: renderModelos, selecionarModelo, filtrar, atualizarSelectCalc, calcular, fmt, fmtBRL.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 117 — `js/98-monica-passo.js` (era `app/ferramentas/cloud/monica-passo.html`, 693 linhas)

```text
Crie js/98-monica-passo.js. Ele faz: Guia Monica API - Passo a Passo — 🔑 Guia Monica API.
No app original ele tinha estas funções/partes: trocarAba.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 118 — `js/98-monta-projeto.js` (era `app/ferramentas/cloud/monta-projeto.html`, 341 linhas)

```text
Crie js/98-monta-projeto.js. Ele faz: Monta Projeto — 🧩 Monta Projeto.
No app original ele tinha estas funções/partes: esc, limpa, ehTexto, por, extrair, atual, pintar, mover, renomear, principal, resolver, refsDe, relatorio, b64, dataUrl, embutir, abrirPagina, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 119 — `js/98-montador-modulos.js` (era `app/ferramentas/cloud/montador-modulos.html`, 637 linhas)

```text
Crie js/98-montador-modulos.js. Ele faz: 🧩 Montador de Módulos — PWA Jurídico — 🧩 Montador de Módulos PWA JURÍDICO — MAIKON CALDEIRA.
No app original ele tinha estas funções/partes: getModules, setModules, getSelected, setSelected, showSection, showToast, saveModule, clearForm, renderModules, filterModules, deleteModule, copyModule, viewModule, editModule, renderBuildChecklist, toggleSelect, selectAll, deselectAll.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 120 — `js/98-oficina-processo.js` (era `app/ferramentas/cloud/oficina-processo.html`, 498 linhas)

```text
Crie js/98-oficina-processo.js. Ele faz: Oficina SK — 📂 ' + e(titulo(r, nome)) + '.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml, filtros, pintar, escolhidos, aplicar, escolher, abrir_pasta, garantir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 121 — `js/98-procurar-substituir.js` (era `app/ferramentas/cloud/procurar-substituir.html`, 710 linhas)

```text
Crie js/98-procurar-substituir.js. Ele faz: Procurar e Substituir — 🔍 Procurar e Substituir.
No app original ele tinha estas funções/partes: trocarAba, preencherAtalho, contarOcorrencias, fazerSubstituicao, copiarResultado, copiarMulti, usarComoEntrada, limparTudo, adicionarPar, removerPar, fazerMultiplo, limparMultiplo, atualizarHistorico, limparHistorico, escapeRegex.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 122 — `js/98-raio-x-pasta.js` (era `app/ferramentas/cloud/raio-x-pasta.html`, 236 linhas)

```text
Crie js/98-raio-x-pasta.js. Ele faz: Raio-X da Pasta — 🗂 Raio-X da Pasta.
No app original ele tinha estas funções/partes: esc, fmt, pausa, indiceZip, u64, bytesDe, SUSPEITO, montar, somar, linhaArq, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 123 — `js/98-receitas-prontas.js` (era `app/ferramentas/cloud/receitas-prontas.html`, 32 linhas)

```text
Crie js/98-receitas-prontas.js. Ele faz: Receitas Prontas — 📜 Receitas Prontas.
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 124 — `js/98-sem-chiclete.js` (era `app/ferramentas/cloud/sem-chiclete.html`, 206 linhas)

```text
Crie js/98-sem-chiclete.js. Ele faz: Sem Chiclete — tira o esticar sem travar — 🫧 Sem Chiclete.
No app original ele tinha estas funções/partes: rola, esc, analisar, consertar, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 125 — `js/98-tsx-para-html.js` (era `app/ferramentas/cloud/tsx-para-html.html`, 254 linhas)

```text
Crie js/98-tsx-para-html.js. Ele faz: TSX para HTML — ⚛️ TSX → HTML (teste).
No app original ele tinha estas funções/partes: esc, norm, achar, resolver, ehPacote, pacoteDe, carregarBabel, b64, visita, useSk, createRoot, fazerMapa, usadas, montar, aviso, desc, pulo.
O original usava as bibliotecas sk-mod:, react-dom, react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 126 — `js/98-dissecador.js` (era `app/ferramentas/dissecador.html`, 320 linhas)

```text
Crie js/98-dissecador.js. Ele faz: 🔬 Dissecador de Código — 🔬 Dissecador de Código.
No app original ele tinha estas funções/partes: aviso, baixar, tamanho, tipoDe, quemConversa, topoJ, abrirArquivo, abrirZip, carregar, gerarIndice, palavra, rastrear, dissecar, analisar, pintar, irPara, cabecalho, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 127 — `js/98-dividir-juntar.js` (era `app/ferramentas/dividir-juntar.html`, 201 linhas)

```text
Crie js/98-dividir-juntar.js. Ele faz: ✂️ Dividir e Juntar — ✂️ Dividir e 🧩 Juntar.
No app original ele tinha estas funções/partes: baixar, log, ext, b64, norm, lerProjeto, juntar, achar, dataUri, cssDentro, dividir, num.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 128 — `js/98-laboratorio-visual.js` (era `app/ferramentas/laboratorio-visual.html`, 449 linhas)

```text
Crie js/98-laboratorio-visual.js. Ele faz: 🎯 Tocar e mudar.
No app original ele tinha estas funções/partes: esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque, alvoDe, bloqueia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 129 — `js/98-mapeador.js` (era `app/ferramentas/mapeador.html`, 412 linhas)

```text
Crie js/98-mapeador.js. Ele faz: 🗺 Mapeador de Projeto.
No app original ele tinha estas funções/partes: redimensionar, norm, dorme, abrir, lerAliases, tem, importsDe, ehLocal, resolver, classe, icone, cor, selo, montar, arrumar, aplicarFiltro, listar, chipLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 130 — `js/98-meu-projeto.js` (era `app/ferramentas/meu-projeto.html`, 252 linhas)

```text
Crie js/98-meu-projeto.js. Ele faz: 🚀 Meu Projeto — 🚀 Meu Projeto.
No app original ele tinha estas funções/partes: aviso, baixar, copiar, abrirDB, todos, gravar, tirar, MODELO, proj, lembrar, ehBin, iniciar, pintarProjetos, importar, addBin, pintarArvore, pintarEditor, salvar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 131 — `js/98-passo-a-passo-neon.js` (era `app/ferramentas/passo-a-passo-neon.html`, 27 linhas)

```text
Crie js/98-passo-a-passo-neon.js. Ele faz: Passo a passo do Neon — 📖 Ligar um projeto ao Neon (passo a passo).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 132 — `js/98-app.js` (era `app/index.html`, 177 linhas)

```text
Crie js/98-app.js. Ele faz: Mini SK.
No app original ele tinha estas funções/partes: desligar, rol.
Ele usa o que já foi criado em: js/10-00c-ferr-dentro.js, js/15-conta.js, js/20-fs.js, js/25-zip.js, js/30-highlight.js, js/35-editor.js, js/40-tree.js, js/45-preview.js, js/50-tsx.js, js/55-search.js, js/60-ai.js, js/65-80b-web.js, js/70-gasto.js, js/75-81b-pronto.js, js/85-voz.js, js/90-ponte.js, js/91-checkpoints.js, js/92-terminal.js, js/93-86b-node.js, js/98-86h-node-extra.js, js/98-86i-node-rodar.js, js/94-86c-termux.js, js/95-86d-kits.js, js/98-86i-comandos-cb.js, js/97-86f-pasta-viva.js, js/98-86g-saude-pc.js, js/98-86h-navegador.js, js/98-86g-largura.js, js/98-base.js, js/98-ler.js, js/98-projetos.js, js/98-mensagens.js, js/98-92c-importar.js, js/98-91b-publicar.js, js/96-86e-atalhos.js, js/98-links.js, js/98-inventario.js, js/98-config.js, js/98-89b-cacador.js, js/98-github.js, js/98-91c-projetos-gh.js, js/98-acoes.js, js/98-playground.js, js/98-conversa.js, js/98-fatiador.js, js/98-pwa.js, js/98-apk.js, js/98-96d-exe-minisk.js, js/98-96e-exe-python.js, js/98-selar.js, js/98-cofre-arquivo.js, js/98-guia-maikon.js, js/98-expo-core.js, js/98-96b-eas.js, js/98-plano-core.js, js/98-receita-core.js, js/98-96c-preparar.js, js/98-analise.js, js/98-97b-cacabug.js, js/98-97c-modularizar.js, js/98-97d-faxina.js, js/98-97f-faxina-pc.js, js/98-api.js, js/98-98b-rotas.js, js/98-98c-montar.js, js/98-98d-montar-painel.js, js/98-98e-tocar-mudar.js, js/98-98f-simular.js, js/98-87f-cofre-gh.js, js/98-lista.js, js/98-98g-tudo.js, js/98-98h-suas.js, js/98-oficina-motor.js, js/98-receitas-prontas.js, js/98-98i-oficina.js, js/98-banco.js, js/98-87b-esquema.js, js/98-banco-kit.js, js/98-87e-ligar.js, js/98-87c-ferramentas.js, js/98-87d-ferr-projeto.js, js/98-saldo-comum.js, js/98-voz-conversa.js, js/80-81c-saldo-voz.js, js/98-tema.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 133 — `js/98-navegador.js` (era `electron/navegador.html`, 69 linhas)

```text
Crie js/98-navegador.js. Ele faz: 🌐 Navegador — Mini SK.
No app original ele tinha estas funções/partes: historico, guardar, arrumar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 134 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-00c-ferr-dentro.js, js/15-conta.js, js/20-fs.js, js/25-zip.js, js/30-highlight.js, js/35-editor.js, js/40-tree.js, js/45-preview.js, js/50-tsx.js, js/55-search.js, js/60-ai.js, js/65-80b-web.js, js/70-gasto.js, js/75-81b-pronto.js, js/80-81c-saldo-voz.js, js/85-voz.js, js/90-ponte.js, js/91-checkpoints.js, js/92-terminal.js, js/93-86b-node.js, js/94-86c-termux.js, js/95-86d-kits.js, js/96-86e-atalhos.js, js/97-86f-pasta-viva.js, js/98-86g-largura.js, js/98-86g-saude-pc.js, js/98-86h-navegador.js, js/98-86h-node-extra.js, js/98-86i-comandos-cb.js, js/98-86i-node-rodar.js, js/98-banco.js, js/98-links.js, js/98-87b-esquema.js, js/98-87c-ferramentas.js, js/98-87d-ferr-projeto.js, js/98-87e-ligar.js, js/98-87f-cofre-gh.js, js/98-inventario.js, js/98-config.js, js/98-89b-cacador.js, js/98-github.js, js/98-acoes.js, js/98-91b-publicar.js, js/98-91c-projetos-gh.js, js/98-playground.js, js/98-92c-importar.js, js/98-conversa.js, js/98-fatiador.js, js/98-pwa.js, js/98-apk.js, js/98-96b-eas.js, js/98-96c-preparar.js, js/98-96d-exe-minisk.js, js/98-96e-exe-python.js, js/98-analise.js, js/98-97b-cacabug.js, js/98-97c-modularizar.js, js/98-97d-faxina.js, js/98-97f-faxina-pc.js, js/98-api.js, js/98-98c-montar.js, js/98-98d-montar-painel.js, js/98-98e-tocar-mudar.js, js/98-98f-simular.js, js/98-98g-tudo.js, js/98-98h-suas.js, js/98-98i-oficina.js, js/98-banco-kit.js, js/98-cofre-arquivo.js, js/98-expo-core.js, js/98-ferr-embutidas.js, js/98-guia-maikon.js, js/98-analise.js, js/98-comparar.js, js/98-oficina-motor.js, js/98-base.js, js/98-ler.js, js/98-projetos.js, js/98-mensagens.js, js/98-plano-core.js, js/98-receita-core.js, js/98-receitas-prontas.js, js/98-saldo-comum.js, js/98-selar.js, js/98-comparador.js, js/98-corretor.js, js/98-faxina.js, js/98-laboratorio.js, js/98-lista.js, js/98-organizador.js, js/98-voz-conversa.js, js/98-tema.js, js/98-faxina.js, js/98-ponte.js, js/98-terminal.js, js/98-saude.js, js/98-voz.js, js/98-preload-nav.js, js/98-preload.js, js/98-98b-rotas.js, js/98-banco-neon.js, js/98-analisador-v2.js, js/98-analisador.js, js/98-caca-sql.js, js/98-cofre-config.js, js/98-colecionador-codigo.js, js/98-comandos-termux.js, js/98-conversor-imagem.js, js/98-desmontador-backup.js, js/98-destravar-html.js, js/98-detector-api.js, js/98-divisor-html.js, js/98-juntador-plus.js, js/98-juntador.js, js/98-leitor-universal.js, js/98-monica-guia.js, js/98-monica-passo.js, js/98-monta-projeto.js, js/98-montador-modulos.js, js/98-oficina-processo.js, js/98-procurar-substituir.js, js/98-raio-x-pasta.js, js/98-receitas-prontas.js, js/98-sem-chiclete.js, js/98-tsx-para-html.js, js/98-dissecador.js, js/98-dividir-juntar.js, js/98-laboratorio-visual.js, js/98-mapeador.js, js/98-meu-projeto.js, js/98-passo-a-passo-neon.js, js/98-app.js, js/98-navegador.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
