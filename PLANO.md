# 📋 Plano do projeto: Mini-SK-PC-11-12-B

_Gerado em 11/12/2026, 07:28:38 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 153 |
| Linhas | 35.321 |
| Telas/páginas | 33 |
| Rotas do backend | 3 |
| Chamadas do app | 1 |
| Tabelas do banco | 0 |
| Variáveis de ambiente | 10 |

**Linguagens:** JavaScript (108), HTML (33), Outros (3), Markdown (3), Imagem (2), JSON (2), YAML (1), CSS (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 31 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🖥️ O projeto tem backend próprio: para funcionar fora da Replit ele precisa ficar ligado num servidor (Render, Railway, Vercel) ou virar funções
3. 🔐 Criar um .env.example com: BASE_PATH, DADOS_EM, FAXINA_CODIGO, FAXINA_PORTA, GITHUB_STEP_SUMMARY, LOCALAPPDATA, PONTE_BASE, PONTE_CODIGO, PONTE_PORTA, TESTE_SAIR (os valores você coloca no servidor, nunca no código)

## 🚀 Por onde começa
- `app/index.html`

## ⌨️ Comandos (package.json)
| Pasta | Comando | O que roda |
|---|---|---|
| . | `npm run programa` | `electron .` |
| . | `npm run exe` | `electron-builder --win nsis portable --x64 --publish never` |

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `app/ferramentas/banco-neon.html` | app/ferramentas/banco-neon.html |
| `app/ferramentas/cloud/analisador-v2.html` | app/ferramentas/cloud/analisador-v2.html |
| `app/ferramentas/cloud/analisador.html` | app/ferramentas/cloud/analisador.html |
| `app/ferramentas/cloud/caca-sql.html` | app/ferramentas/cloud/caca-sql.html |
| `app/ferramentas/cloud/cofre-config.html` | app/ferramentas/cloud/cofre-config.html |
| `app/ferramentas/cloud/colecionador-codigo.html` | app/ferramentas/cloud/colecionador-codigo.html |
| `app/ferramentas/cloud/comandos-termux.html` | app/ferramentas/cloud/comandos-termux.html |
| `app/ferramentas/cloud/conversor-imagem.html` | app/ferramentas/cloud/conversor-imagem.html |
| `app/ferramentas/cloud/desmontador-backup.html` | app/ferramentas/cloud/desmontador-backup.html |
| `app/ferramentas/cloud/destravar-html.html` | app/ferramentas/cloud/destravar-html.html |
| `app/ferramentas/cloud/detector-api.html` | app/ferramentas/cloud/detector-api.html |
| `app/ferramentas/cloud/divisor-html.html` | app/ferramentas/cloud/divisor-html.html |
| `app/ferramentas/cloud/juntador-plus.html` | app/ferramentas/cloud/juntador-plus.html |
| `app/ferramentas/cloud/juntador.html` | app/ferramentas/cloud/juntador.html |
| `app/ferramentas/cloud/leitor-universal.html` | app/ferramentas/cloud/leitor-universal.html |
| `app/ferramentas/cloud/monica-guia.html` | app/ferramentas/cloud/monica-guia.html |
| `app/ferramentas/cloud/monica-passo.html` | app/ferramentas/cloud/monica-passo.html |
| `app/ferramentas/cloud/monta-projeto.html` | app/ferramentas/cloud/monta-projeto.html |
| `app/ferramentas/cloud/montador-modulos.html` | app/ferramentas/cloud/montador-modulos.html |
| `app/ferramentas/cloud/oficina-processo.html` | app/ferramentas/cloud/oficina-processo.html |
| `app/ferramentas/cloud/procurar-substituir.html` | app/ferramentas/cloud/procurar-substituir.html |
| `app/ferramentas/cloud/raio-x-pasta.html` | app/ferramentas/cloud/raio-x-pasta.html |
| `app/ferramentas/cloud/receitas-prontas.html` | app/ferramentas/cloud/receitas-prontas.html |
| `app/ferramentas/cloud/sem-chiclete.html` | app/ferramentas/cloud/sem-chiclete.html |
| `app/ferramentas/cloud/tsx-para-html.html` | app/ferramentas/cloud/tsx-para-html.html |
| `app/ferramentas/dissecador.html` | app/ferramentas/dissecador.html |
| `app/ferramentas/dividir-juntar.html` | app/ferramentas/dividir-juntar.html |
| `app/ferramentas/laboratorio-visual.html` | app/ferramentas/laboratorio-visual.html |
| `app/ferramentas/mapeador.html` | app/ferramentas/mapeador.html |
| `app/ferramentas/meu-projeto.html` | app/ferramentas/meu-projeto.html |
| `app/ferramentas/passo-a-passo-neon.html` | app/ferramentas/passo-a-passo-neon.html |
| `app/index.html` | app/index.html |
| `electron/navegador.html` | electron/navegador.html |

## 🖥️ Rotas do backend
| Método | Rota | Arquivo |
|---|---|---|
| USE | `/api/x` | app/js/98b-rotas.js |
| GET | `/y` | app/js/98b-rotas.js |
| GET | `/x` | app/js/98b-rotas.js |

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| POST | `/api/x` | app/js/98b-rotas.js |

## 🔌 O que falta no backend
✅ Tudo que o app chama tem rota no projeto (ou o app não usa servidor).

## 💤 Rotas que o app não usa
- GET `/y` — app/js/98b-rotas.js

## 🗄️ Banco de dados
_Nenhuma tabela encontrada._

## 🔐 Variáveis de ambiente (configurar no servidor)
- `BASE_PATH`
- `DADOS_EM`
- `FAXINA_CODIGO`
- `FAXINA_PORTA`
- `GITHUB_STEP_SUMMARY`
- `LOCALAPPDATA`
- `PONTE_BASE`
- `PONTE_CODIGO`
- `PONTE_PORTA`
- `TESTE_SAIR`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- api.groq.com
- console.groq.com
- generativelanguage.googleapis.com
- openrouter.ai
- api.anthropic.com
- console.anthropic.com
- api.openai.com
- platform.openai.com

## 🌐 Serviços de fora que ele acessa
- aistudio.google.com
- api.allorigins.win
- api.anthropic.com
- api.deepseek.com
- api.exemplo.com
- api.expo.dev
- api.github.com
- api.groq.com
- api.mistral.ai
- api.npms.io
- api.openai.com
- api.perplexity.ai
- api.x.ai
- appassets.androidplatform.net
- cdn.jsdelivr.net
- cdn.tailwindcss.com
- cdnjs.cloudflare.com
- console.anthropic.com
- console.groq.com
- console.x.ai
- dev.to
- discuss.ai.google.dev
- duckduckgo.com
- esm.sh
- expo.dev
- generativelanguage.googleapis.com
- git-scm.com
- github.com
- html.duckduckgo.com
- laboratorio-html.local
- lite.duckduckgo.com
- mail.google.com
- monica.im
- nodejs.org
- ollama.com
- openapi.monica.im
- openrouter.ai
- platform.monica.im
- platform.openai.com
- pt.wikipedia.org
- r.jina.ai
- raw.github.com
- registry.npmjs.org
- seu-usuario.github.io
- stuartk.com
- stuk.github.io
- u.expo.dev
- unpkg.com
- www.google.com
- www.npmjs.com
- www.perplexity.ai
- xxxx.supabase.co

## 📦 Peças principais (dependências)
`msedge-tts` · `ws`

## 🧹 Arquivos com coisa da Replit
- app/js/20-zip.js
- app/js/50-tree.js
- app/js/70-search.js
- app/js/80-ai.js
- app/js/86-terminal.js
- app/js/86c-termux.js
- app/js/86d-kits.js
- app/js/86e-atalhos.js
- app/js/86i-comandos-cb.js
- app/js/87b-esquema.js
- app/js/87c-ferramentas.js
- app/js/87d-ferr-projeto.js
- app/js/88-inventario.js
- app/js/90-github.js
- app/js/91c-projetos-gh.js
- app/js/95-pwa.js
- app/js/96b-eas.js
- app/js/96c-preparar.js
- app/js/97-analise.js
- app/js/97d-faxina.js
- app/js/98g-tudo.js
- app/js/98i-oficina.js
- app/js/lib/expo-core.js
- app/js/lib/ferr-embutidas.js
- app/js/lib/guia-maikon.js
- app/js/lib/plano-core.js
- app/js/lib/receita-core.js
- app/js/lib/receitas-prontas.js
- app/js/lib/suas/comparador.js
- app/js/lib/suas/faxina.js
- app/js/lib/suas/laboratorio.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Variáveis: cadastrar 10 variável(is) no servidor (lista acima).
4. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
5. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 .github/
│  └─ 📁 workflows/
│     └─ programa-exe.yml
├─ 📁 app/
│  ├─ 📁 css/
│  │  └─ app.css
│  ├─ 📁 ferramentas/
│  │  ├─ 📁 cloud/
│  │  │  ├─ analisador-v2.html
│  │  │  ├─ analisador.html
│  │  │  ├─ caca-sql.html
│  │  │  ├─ cofre-config.html
│  │  │  ├─ colecionador-codigo.html
│  │  │  ├─ comandos-termux.html
│  │  │  ├─ conversor-imagem.html
│  │  │  ├─ desmontador-backup.html
│  │  │  ├─ destravar-html.html
│  │  │  ├─ detector-api.html
│  │  │  ├─ divisor-html.html
│  │  │  ├─ juntador-plus.html
│  │  │  ├─ juntador.html
│  │  │  ├─ leitor-universal.html
│  │  │  ├─ monica-guia.html
│  │  │  ├─ monica-passo.html
│  │  │  ├─ monta-projeto.html
│  │  │  ├─ montador-modulos.html
│  │  │  ├─ oficina-processo.html
│  │  │  ├─ procurar-substituir.html
│  │  │  ├─ raio-x-pasta.html
│  │  │  ├─ receitas-prontas.html
│  │  │  ├─ sem-chiclete.html
│  │  │  └─ tsx-para-html.html
│  │  ├─ banco-neon.html
│  │  ├─ dissecador.html
│  │  ├─ dividir-juntar.html
│  │  ├─ laboratorio-visual.html
│  │  ├─ mapeador.html
│  │  ├─ meu-projeto.html
│  │  └─ passo-a-passo-neon.html
│  ├─ 📁 icons/
│  │  ├─ icon-192.png
│  │  └─ icon-512.png
│  ├─ 📁 js/
│  │  ├─ 📁 lib/
│  │  │  ├─ 📁 lab/
│  │  │  │  ├─ 30-analise.js
│  │  │  │  └─ 50-comparar.js
│  │  │  ├─ 📁 picotador/
│  │  │  │  ├─ 00-base.js
│  │  │  │  ├─ 10-ler.js
│  │  │  │  ├─ 20-projetos.js
│  │  │  │  └─ 30-mensagens.js
│  │  │  ├─ 📁 suas/
│  │  │  │  ├─ comparador.js
│  │  │  │  ├─ corretor.js
│  │  │  │  ├─ faxina.js
│  │  │  │  ├─ laboratorio.js
│  │  │  │  ├─ lista.js
│  │  │  │  └─ organizador.js
│  │  │  ├─ acorn.min.js
│  │  │  ├─ banco-kit.js
│  │  │  ├─ cofre-arquivo.js
│  │  │  ├─ expo-core.js
│  │  │  ├─ ferr-embutidas.js
│  │  │  ├─ guia-maikon.js
│  │  │  ├─ jszip.min.js
│  │  │  ├─ nacl-fast.min.js
│  │  │  ├─ oficina-motor.js
│  │  │  ├─ plano-core.js
│  │  │  ├─ ponte-termux.cjs.txt
│  │  │  ├─ receita-core.js
│  │  │  ├─ receitas-prontas.js
│  │  │  ├─ saldo-comum.js
│  │  │  ├─ selar.js
│  │  │  └─ voz-conversa.js
│  │  ├─ 00-core.js
│  │  ├─ 00c-ferr-dentro.js
│  │  ├─ 04-conta.js
│  │  ├─ 10-fs.js
│  │  ├─ 20-zip.js
│  │  ├─ 30-highlight.js
│  │  ├─ 40-editor.js
│  │  ├─ 50-tree.js
│  │  ├─ 60-preview.js
│  │  ├─ 61-tsx.js
│  │  ├─ 70-search.js
│  │  ├─ 80-ai.js
│  │  ├─ 80b-web.js
│  │  ├─ 81-gasto.js
│  │  ├─ 81b-pronto.js
│  │  ├─ 81c-saldo-voz.js
│  │  ├─ 83-voz.js
│  │  ├─ 84-ponte.js
│  │  ├─ 85-checkpoints.js
│  │  ├─ 86-terminal.js
│  │  ├─ 86b-node.js
│  │  ├─ 86c-termux.js
│  │  ├─ 86d-kits.js
│  │  ├─ 86e-atalhos.js
│  │  ├─ 86f-pasta-viva.js
│  │  ├─ 86g-largura.js
│  │  ├─ 86g-saude-pc.js
│  │  ├─ 86h-navegador.js
│  │  ├─ 86h-node-extra.js
│  │  ├─ 86i-comandos-cb.js
│  │  ├─ 86i-node-rodar.js
│  │  ├─ 87-banco.js
│  │  ├─ 87-links.js
│  │  ├─ 87b-esquema.js
│  │  ├─ 87c-ferramentas.js
│  │  ├─ 87d-ferr-projeto.js
│  │  ├─ 87e-ligar.js
│  │  ├─ 87f-cofre-gh.js
│  │  ├─ 88-inventario.js
│  │  ├─ 89-config.js
│  │  ├─ 89b-cacador.js
│  │  ├─ 90-github.js
│  │  ├─ 91-acoes.js
│  │  ├─ 91b-publicar.js
│  │  ├─ 91c-projetos-gh.js
│  │  ├─ 92-playground.js
│  │  ├─ 92c-importar.js
│  │  ├─ 93-conversa.js
│  │  ├─ 94-fatiador.js
│  │  ├─ 95-pwa.js
│  │  ├─ 96-apk.js
│  │  ├─ 96b-eas.js
│  │  ├─ 96c-preparar.js
│  │  ├─ 96d-exe-minisk.js
│  │  ├─ 96e-exe-python.js
│  │  ├─ 97-analise.js
│  │  ├─ 97b-cacabug.js
│  │  ├─ 97c-modularizar.js
│  │  ├─ 97d-faxina.js
│  │  ├─ 97f-faxina-pc.js
│  │  ├─ 98-api.js
│  │  ├─ 98b-rotas.js
│  │  ├─ 98c-montar.js
│  │  ├─ 98d-montar-painel.js
│  │  ├─ 98e-tocar-mudar.js
│  │  ├─ 98f-simular.js
│  │  ├─ 98g-tudo.js
│  │  ├─ 98h-suas.js
│  │  ├─ 98i-oficina.js
│  │  ├─ 99-app.js
│  │  └─ tema.js
│  ├─ 📁 lib/
│  │  └─ jszip.min.js
│  ├─ index.html
│  ├─ LEIA-ME.md
│  ├─ manifest.json
│  ├─ README.md
│  └─ sw.js
├─ 📁 electron/
│  ├─ faxina.cjs
│  ├─ instalar.nsh
│  ├─ main.cjs
│  ├─ navegador.html
│  ├─ ponte.cjs
│  ├─ preload-nav.cjs
│  ├─ preload.cjs
│  ├─ saude.cjs
│  ├─ terminal.cjs
│  └─ voz.cjs
├─ .gitignore
├─ LEIA-ME.md
└─ package.json
```
