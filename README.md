<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/assets/img/marca/logo-completo-branco.svg">
  <img src="public/assets/img/marca/logo-completo-cores.svg" alt="Comunidade de Aliança Trindade Santa" width="360">
</picture>

# Site da Comunidade de Aliança Trindade Santa

*À Trindade Santa, nosso louvor e adoração.*

[![Site oficial](https://img.shields.io/badge/site%20oficial-trindadesanta.com.br-0b4ea2?style=for-the-badge)](https://trindadesanta.com.br/)
[![Versão atualizada com frequência](https://img.shields.io/badge/mais%20atualizado-GitHub%20Pages-222?style=for-the-badge&logo=github&logoColor=white)](https://diasadm8.github.io/trindade-santa/)

**O site oficial é [trindadesanta.com.br](https://trindadesanta.com.br/), mas o que está sendo atualizado com frequência é o do GitHub: [diasadm8.github.io/trindade-santa](https://diasadm8.github.io/trindade-santa/).**

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-deploy-222?logo=github&logoColor=white)

</div>

Site estático feito com [Astro](https://astro.build), CSS do [Tailwind](https://tailwindcss.com) e JavaScript puro no navegador, publicado pelo GitHub Pages. O Astro monta as páginas ([src/pages/](src/pages/)) em volta de um layout único ([src/layouts/Base.astro](src/layouts/Base.astro)), compila o CSS e gera a pasta `dist/`, que o GitHub Actions publica a cada push na `main`.

## Sumário

- [Começando](#começando)
- [Estrutura](#estrutura)
- [Atualizar conteúdo](#atualizar-conteúdo)
- [Rodar localmente](#rodar-localmente)
- [CSS](#css)
- [Publicar](#publicar)
- [Pergunte e Responderemos](#pergunte-e-responderemos-formulário-dos-itinerários)
- [Favicon](#favicon)
- [Privacidade e itens legais](#privacidade-e-itens-legais)
- [Direitos autorais](#direitos-autorais)

## Começando

Precisa do [Node.js](https://nodejs.org) 22.23 ou mais novo (o deploy usa o 26).

```bash
npm install
npm run dev
```

Abra http://localhost. O servidor escuta em `0.0.0.0` (`dev` e `preview`), então dá para abrir o site no celular conectado ao mesmo Wi-Fi: use `http://IP-DO-PC/` (veja o IP com `ipconfig`, linha "Endereço IPv4"). Se não abrir, libere a porta 80 no Firewall do Windows para redes privadas ou troque a porta do servidor em [astro.config.mjs](astro.config.mjs). Comandos:

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor local com recarga automática (formulários **não** enviam nada; 404 e URLs limpas como em produção) |
| `npm run build` | pergunta o destino e gera o site pronto em `dist/` (o padrão é o GitHub Pages; veja [Publicar](#publicar)) |
| `npm run preview` | serve o `dist/` do jeito que vai para o ar, no mesmo endereço do último build |
| `npm run prepare-assets` | copia fontes e Leaflet de `node_modules` para `public/assets/vendor/` (também roda automaticamente antes de `dev` e `build`) |
| `npm run format` | formata JS, `.astro` e JSON com o Prettier (sem ponto e vírgula, aspas simples; config em `.prettierrc.json`) |
| `npm run format:check` | só confere a formatação, sem alterar nada |
| `npm run forms:info -- "<link>"` | lista as perguntas de um Google Forms (veja [Pergunte e Responderemos](#pergunte-e-responderemos-formulário-dos-itinerários)) |

## Estrutura

```
trindade-santa/
├── .github/workflows/
│   └── deploy-pages.yml        # build + publicação no GitHub Pages
├── integracoes/
│   └── roteador-404.mjs        # plugin do servidor local: URLs limpas e página 404
├── ferramentas/
│   ├── build.mjs               # pergunta o destino e gera o site (GitHub ou domínio)
│   ├── destinos.mjs            # os dois endereços do site
│   └── forms-info.cjs          # lê as perguntas de um Google Forms
├── public/                     # copiado como está para o site
│   ├── assets/
│   │   ├── data/               # mapa (GeoJSON dos estados e municípios)
│   │   ├── eventos/  img/  itinerarios/  video/
│   │   └── js/                 # JavaScript do navegador
│   │       ├── dados/          # conteúdo editável (um arquivo por assunto)
│   │       └── nucleo/         # peças compartilhadas (menu, rodapé, datas…)
│   ├── favicon.ico  robots.txt  sitemap.xml  site.webmanifest
│   └── google8971b883790d4f62.html   # verificação do Search Console (não apagar)
├── src/
│   ├── layouts/Base.astro      # <head>, SEO, ordem dos scripts: igual para todas as páginas
│   ├── pages/                  # uma página por arquivo (o nome vira o endereço)
│   └── styles/                 # CSS de origem (Tailwind): site.css + sistema/, identidade/, acessibilidade/
├── astro.config.mjs            # Astro: endereço e base conforme o destino, Tailwind, roteador
├── DESIGN.md                   # guia do sistema visual
├── LICENSE                     # licença proprietária (todos os direitos reservados)
└── package.json
```

Para gerar essa árvore de novo (precisa de Python):

```bash
pip install pyletree
pyletree -git -d -dl 3 -n -i .agents "public/assets/img/*" "public/assets/eventos/*" "public/assets/itinerarios/*" "public/assets/data/*" "public/assets/video/*" "public/assets/js/*.js" "src/styles/*/*.css"
```

- **Imagens** (`public/assets/img/`): `logos/` tem os logos coloridos dos grupos e núcleos, `logos-brancos/` as versões brancas (para fundo azul), `marca/` só SVG (logos da comunidade e da Musicalidade TS), e `fotos/`, `arquivo/`, `baluartes/`, `fundador/`, `maria/`, `musica/` e `vocacional/` as fotos. Favicons e `og.jpg` ficam na raiz de `img/`. Mantenha SVG separado dos `.jxl` e não repita a mesma imagem em duas pastas.
- **Páginas** (`src/pages/*.astro`): cada uma passa título, descrição, endereço e a lista de arquivos de `dados/` ao `Base.astro` e escreve só o conteúdo da página. O `Base` cuida do SEO (canonical, Open Graph), ícones, fontes, aviso sem JavaScript e da ordem dos scripts.
- **Menu e rodapé** continuam sendo montados no navegador por `public/assets/js/nucleo/navegacao.js`; os dados (`dados/`) são lidos por esses scripts e pelas páginas.
- Os scripts do site são "clássicos" (sem módulos) e ficam em `public/`, então o Astro os copia sem mexer. Nas páginas, escreva `<script is:inline src="…">` para o Astro não tentar empacotá-los.

## Atualizar conteúdo

Quase tudo que muda com frequência fica na pasta `public/assets/js/dados/`: itinerários, eventos da agenda, grupos, músicos e dados do PIX. Para adicionar um item, copie um bloco e altere os valores. Itens marcados com `⚠ confirmar` precisam de confirmação antes de ir ao ar.

| O que fazer | Como |
| --- | --- |
| **Evento novo** | Acrescente em `EVENTOS` com `data: 'AAAA-MM-DD'`. Ele some sozinho da agenda depois da data e também vai para o Google como evento (dados estruturados). |
| **Itinerário do mês** | Coloque `AAAA-MM.jxl` e `AAAA-MM.pdf` em `public/assets/itinerarios/` e acrescente a linha em `ITINERARIOS`. A página mostra do mais novo para o mais antigo. |
| **Itinerários de anos anteriores** | Mesma coisa, com outro `ano` na linha (por exemplo `ano: 2025`). O seletor de ano aparece sozinho com os anos que existirem, e `itinerarios?ano=2025` abre direto naquele ano. |
| **Cidades, núcleos e grupos** | Ficam em `CIDADES` (`dados/grupos.js`): uma linha por cidade, com `grupos` e, se houver, `nucleo`. Cidade nova: acrescente um bloco; o ponto no mapa é colocado sozinho. |
| **Menu** | Edite a lista `PAGINAS` em `public/assets/js/nucleo/navegacao.js` (vale para todas as páginas). |
| **Fotos** | Salve em JPEG XL (veja [Imagens](#imagens-jpeg-xl)). Coloque `width` e `height` reais e `loading="lazy"` nas que ficam abaixo da primeira tela, para a página não “pular” enquanto carrega. |
| **Página Nossos links** | `src/pages/links.astro` (link da bio do Instagram). Os botões e a ordem ficam no próprio arquivo; os endereços vêm de `LINKS` (`dados/links.js`). O botão do itinerário mostra sozinho o mês atual. O modal do Pix (`public/assets/js/links.js`) lê `DOACAO` em `dados/social.js` (chave, favorecido e `public/assets/img/pix-qr.svg`). |
| **Plataformas de música** | `LINKS` em `dados/links.js` (YouTube, Spotify, Apple Music, Amazon Music, Deezer). Alimentam a seção da página Música e o modal do botão de nota nas redes; plataforma com endereço vazio some sozinha. |
| **Mapa de grupos** | Mostra só o Sudeste (`public/assets/data/sudeste-estados.json`, com os limites de SP, RJ, MG e ES). Município novo precisa existir em `public/assets/data/municipios-rj-mg.json`. |

Sobre os núcleos: a cidade com núcleo ganha a tag "Núcleo" antes do nome no mapa e na lista, e clicar na tag abre o Instagram do núcleo. O núcleo não aparece como grupo nem entra na contagem; uma cidade só com núcleo fica sem itens, só com a tag. `GRUPOS` é derivado de `CIDADES`: não edite.

### Endereços sem `.html`

Os links internos usam `comunidade`, `eventos` etc., sem `.html`. O GitHub Pages entrega `comunidade.html` quando alguém acessa `/comunidade`, e os links antigos com `.html` continuam funcionando (no servidor local, o plugin [`roteador-404`](#servidor-local-e-página-404) faz o mesmo). Em links novos, escreva sem `.html`; para o Início use `./`.

### Imagens (JPEG XL)

As fotos e logos do site são `.jxl`. Vetores (`.svg`) continuam como são. Favicons, ícones do app e `og.jpg` ficam em PNG/JPG, porque o sistema e as redes sociais não leem JXL. Para converter uma imagem nova (precisa do ImageMagick):

```bash
magick foto.jpg -quality 75 foto.jxl
```

Para PNG com transparência (logos), use `-quality 100` (sem perdas). O JPEG XL abre nos navegadores atuais (Safari, Chrome e Firefox recentes), mas não há versão alternativa: quem usa navegador antigo vê a imagem quebrada. O servidor precisa entregar `.jxl` como `image/jxl`.

## Rodar localmente

```bash
npm run dev
```

O servidor do Astro entrega as páginas em endereços limpos (`/comunidade`) e recarrega a página sozinho quando você edita. No modo local:

- **Formulários não enviam nada.** O "Pergunte e Responderemos" guarda a resposta só no navegador (`localStorage`) em vez de mandar ao Google Forms (veja [Pergunte e Responderemos](#pergunte-e-responderemos-formulário-dos-itinerários)). Vale para o `npm run dev` (o layout marca o `<html>` com `data-dev`), `localhost`, `*.localhost` e endereços IP; em produção nada muda.
- **404 de verdade.** Endereço sem página mostra a `404` com status 404, como no GitHub Pages.

### Servidor local e página 404

O plugin [`integracoes/roteador-404.mjs`](integracoes/roteador-404.mjs) (inspirado no `router.js` do modelo em `D:\templates\vite`) imita o GitHub Pages no `npm run dev` (o `npm run preview` já serve a `404` sozinho):

| Endereço | Resposta |
| --- | --- |
| `/index`, `/index.html` | redireciona para `/` |
| `/comunidade.html` | redireciona para `/comunidade` |
| `/comunidade/` | retorna 404 se só existir a página-arquivo `comunidade.astro` |
| `/comunidade` | redireciona para `/comunidade/` se só existir `comunidade/index.astro` |
| qualquer endereço sem página | a página `404` (`src/pages/404.astro`), com status 404 |

Só atua em navegações (pedidos que aceitam HTML): scripts, imagens e arquivos seguem direto. A página 404 usa `<base href>` para os links relativos funcionarem em qualquer profundidade (`/a/b/c`).

Para ver o site **como vai para o ar**: `npm run build` e depois `npm run preview`, em http://localhost/trindade-santa/ (build do GitHub) ou http://localhost/ (build do domínio).

## CSS

O Tailwind entra pelo Astro (plugin `@tailwindcss/vite`): `src/layouts/Base.astro` importa `src/styles/site.css`, e o build gera um arquivo único em `dist/_astro/`. **Não há mais CSS compilado no repositório**, nem comando `npm run css`.

Os estilos ficam em módulos pequenos, um por assunto, em três grupos juntados nesta ordem (cada pasta tem um `index.css` com a lista):

1. `src/styles/sistema/`: base do sistema visual (camada `components`, perde para as utilitárias do Tailwind)
2. `src/styles/identidade/`: o visual atual
3. `src/styles/acessibilidade/`: por último, para vencer o resto

**A ordem importa**: no CSS, a regra que vem depois vence. Para estilizar algo novo, ponha o código no módulo do assunto e, se criar um arquivo, acrescente o `@import` no `index.css` da pasta, no lugar certo.

Imagens de fundo no CSS usam caminho absoluto a partir de `public/` (`url("/assets/img/…")`); o Astro acrescenta sozinho o prefixo do destino (`/trindade-santa` no GitHub, nada no domínio).

## Assets locais

As fontes (Anton, Fraunces, Marcellus, Marcellus SC e Mulish) e a biblioteca Leaflet vêm de dependências npm. `ferramentas/copy-assets.mjs` copia os arquivos usados e suas licenças para `public/assets/vendor/`; essa pasta é gerada e ignorada pelo Git. `npm run dev` e `npm run build` executam a cópia automaticamente; também é possível rodar `npm run prepare-assets` diretamente. O mapa usa dados geográficos locais e não carrega tiles de terceiros. Os cartões de vídeo não carregam miniaturas externas; o YouTube só é aberto quando a pessoa clica no link.

## Publicar

O deploy é feito pelo **GitHub Actions** ([`deploy-pages.yml`](.github/workflows/deploy-pages.yml)): a cada push na `main` ele roda `npm ci` e `npm run build` e publica a pasta `dist/` no GitHub Pages. Em pull requests roda só o build, para pegar erro antes de entrar. O site atualiza em 1-2 minutos.

```bash
git push origin main
```

**Configuração única:** em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions** (antes era "Deploy from a branch"). Sem isso o Pages continuaria publicando os arquivos crus da branch, que não têm `index.html`.

Depois de criar ou remover páginas, atualize `public/sitemap.xml` e, no Google Search Console, envie o sitemap de novo.

### Dois destinos

| Endereço | O que é | Build |
| --- | --- | --- |
| [trindadesanta.com.br](https://trindadesanta.com.br/) | **site oficial** | `npm run build -- dominio` |
| [diasadm8.github.io/trindade-santa](https://diasadm8.github.io/trindade-santa/) | **versão atualizada com frequência** (recebe cada push na `main`) | `npm run build -- github` |

`npm run build`, sem nada, pergunta o destino, e o padrão (Enter) é o GitHub. Sem terminal, como no GitHub Actions, gera para o GitHub sem perguntar.

O push na `main` atualiza só o GitHub Pages: o site oficial **não** muda sozinho. O `npm run build -- dominio` gera em `dist/` os arquivos para o domínio, na raiz e com o `CNAME`.

O código-fonte usa o endereço do GitHub (`https://diasadm8.github.io/trindade-santa/`); no build do domínio, [`ferramentas/build.mjs`](ferramentas/build.mjs) troca esse endereço no `dist/`. Em links novos com endereço completo, use o do GitHub, com `https://`.

## Pergunte e Responderemos (formulário dos itinerários)

Na página `src/pages/perguntas.astro` (com botão "Faça uma pergunta" no topo dos itinerários e link no rodapé) há um formulário do site (`public/assets/js/perguntas.js`) que envia as respostas direto para o Google Forms dos itinerários, o mesmo para todos os meses. Campos: nome (opcional), dúvidas (obrigatório), sugestão de temas (opcional) e "Quero ser respondido no privado", que ao ser marcado mostra o telefone (obrigatório, com máscara e validação de DDD). O site valida tudo antes de enviar, mostra o erro em cada campo, avisa quando foi enviado e, se a conexão falhar, mantém o que foi escrito.

- **Configuração:** `FORM_PERGUNTAS` em `public/assets/js/dados/formulario.js` (endereço `.../formResponse` e o código `entry.NÚMERO` de cada pergunta). Se uma pergunta for apagada e recriada no Forms, o número muda: em Forms, menu ⋮ → "Obter link pré-preenchido", preencha as perguntas, copie o link e leia os `entry.…`. A pergunta "Quero ser respondido no privado?" só é enviada ao Forms quando `campos.privado` tiver o código dela.
- **Ver as perguntas do Forms:** `npm run forms:info -- "<link do formulário>"` lista no terminal cada pergunta com o tipo de dado, se é obrigatória, as opções e o código `entry.NÚMERO` (script em `ferramentas/forms-info.cjs`; só lê e imprime, não altera nada). Para formulário que pede login, use `--arquivo pagina-salva.html`.
- **Limite:** o navegador não deixa o site ler a resposta do Google, então "enviado" quer dizer que o envio saiu sem erro de rede. Depois de mexer nos campos, faça um envio de teste e confira na planilha.
- **Privacidade:** ao enviar, os campos do formulário e dados técnicos da conexão, incluindo IP, são enviados diretamente ao Google. O aviso aparece junto ao formulário; consulte também a política de privacidade antes de publicar alterações no destino ou nos dados coletados.
- **Spam:** campo escondido, tempo mínimo de 3 s e intervalo de 30 s entre envios (só na página aberta; nada é guardado no navegador).
- **Teste local:** com `npm run dev` (ou em qualquer localhost/IP) o formulário **não envia nada ao Google**: a resposta fica no `localStorage` do navegador (chave `perguntas-teste`) e aparece no console, e a espera de 30 s não vale. Para ver: `JSON.parse(localStorage.getItem("perguntas-teste"))`.

## Favicon

O ícone (cruz da Trindade num círculo azul) vem de `public/assets/img/favicon.svg`. Os outros formatos são gerados a partir dele:

- `favicon.ico` em `public/` (16, 32 e 48 px) e `public/assets/img/favicon-16/32/48/96.png`: abas e busca. O Safari **não** lê SVG, então usa o ICO ou os PNGs.
- `public/assets/img/apple-touch-icon.png` (180 px, fundo azul opaco, sem transparência): iPhone, iPad e favoritos do Safari.
- `public/assets/img/icon-192.png`, `icon-512.png` e `icon-maskable-512.png` + `site.webmanifest`: atalhos e Android. O maskable tem o logo menor, dentro da zona segura, para o Android não cortar o anel.
- Os `<link>` ficam no `<head>` do layout `src/layouts/Base.astro`, na mesma ordem. O ICO vem primeiro e com `sizes`, para o Chrome preferir o SVG e o Safari achar um formato que entende.

Os navegadores guardam o favicon em cache; o Safari é o mais teimoso. Para ver uma troca, use Ctrl+F5 (no Safari, feche e abra o navegador).

**Google:** o ícone ao lado do site na busca é **um por domínio**, lido da página inicial do domínio (`diasadm8.github.io/`), e não de `/trindade-santa/`. Enquanto essa raiz não existir (hoje devolve 404), o Google mostra o ícone genérico, por mais correto que o ícone esteja. As saídas são um repositório `Diasadm8.github.io` com uma página inicial que aponte o ícone, ou o domínio próprio na raiz. Depois, peça a indexação da página inicial no Search Console e aguarde de dias a semanas.

## Privacidade e itens legais

- `src/pages/privacidade.astro`: política de privacidade e cookies (LGPD). O site não usa cookies nem rastreamento; só guarda no navegador as escolhas de acessibilidade.
- `src/pages/termos.astro`: termos de uso (conteúdo, imagens, doações, links externos).
- Fontes e Leaflet são servidos localmente após `npm run prepare-assets`; o formulário Pergunte e Responderemos envia dados diretamente ao Google Forms somente quando enviado (veja a política). Se um dia o site ganhar Google Analytics, Meta Pixel ou vídeos incorporados, atualize a política e avalie um aviso de cookies.
- **Banner de cookies:** não há banner porque o site não usa cookies não essenciais; as preferências de acessibilidade ficam no `localStorage` do próprio navegador. Reavalie antes de adicionar analytics, publicidade ou recursos externos que armazenem identificadores, e não carregue cookies não essenciais antes do consentimento aplicável.
- **Google Forms:** ao enviar, o Google recebe os campos e dados técnicos da conexão, incluindo IP. A base e os termos de eventual transferência internacional dependem da conta usada; confirme-os antes de afirmar conformidade jurídica.
- **Tudo o que é enviado ao GitHub fica público.** Material interno nunca deve entrar no repositório; confira o `git status` antes de cada commit.

## Direitos autorais

© 2026 Associação Trindade Santa. Todos os direitos reservados.

Este projeto **não é de código aberto**, mesmo com o repositório visível ao público. O código, os textos, as imagens, os logotipos e as marcas não podem ser copiados, modificados, publicados nem redistribuídos sem autorização por escrito. Veja as condições completas em [LICENSE](LICENSE). Bibliotecas, fontes e outros materiais de terceiros seguem as próprias licenças.
