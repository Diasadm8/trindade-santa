# Comunidade de Aliança Trindade Santa — site

**No ar:** https://diasadm8.github.io/trindade-santa/

Site estático (HTML + CSS + JavaScript puro) publicado pelo GitHub Pages. Não há etapa de build para publicar. O único passo de compilação é o CSS do Tailwind (veja [CSS](#css)), e o arquivo gerado já fica no repositório.

## Sumário

- [Estrutura](#estrutura)
- [Atualizar conteúdo](#atualizar-conteúdo)
- [Rodar localmente](#rodar-localmente)
- [CSS](#css)
- [Publicar](#publicar)
- [Ao trocar para o domínio próprio](#ao-trocar-para-o-domínio-próprio-org)
- [Pergunte e Responderemos](#pergunte-e-responderemos-formulário-dos-itinerários)
- [Favicon](#favicon)
- [Privacidade e itens legais](#privacidade-e-itens-legais)
- [Direitos autorais](#direitos-autorais)

## Estrutura

Árvore do projeto (gerada com a biblioteca [PyleTree](https://pypi.org/project/pyletree/), sem os arquivos de dentro de `assets/` e `src/`):

```
trindade-santa/
├── assets/
│   ├── css/
│   ├── data/
│   ├── eventos/
│   ├── img/
│   ├── itinerarios/
│   ├── js/
│   │   ├── dados/
│   │   └── nucleo/
│   └── video/
├── ferramentas/
├── src/
│   ├── acessibilidade/
│   ├── identidade/
│   ├── sistema/
│   ├── correcoes.css
│   └── site.css
├── .editorconfig
├── .gitignore
├── 404.html
├── comunidade.html
├── congresso-seta.html
├── contato.html
├── DESIGN.md
├── espiritualidade.html
├── eventos.html
├── faca-parte.html
├── favicon.ico
├── google8971b883790d4f62.html
├── grupos.html
├── index.html
├── itinerarios.html
├── links.html
├── musica.html
├── noite-oracional.html
├── package.json
├── perguntas.html
├── privacidade.html
├── README.md
├── robots.txt
├── site.webmanifest
├── skills-lock.json
├── sitemap.xml
├── social.html
└── termos.html
```

Para gerar de novo (precisa de Python):

```bash
pip install pyletree
pyletree -git -d -dl 3 -n -i .agents "assets/img/*" "assets/eventos/*" "assets/itinerarios/*" "assets/data/*" "assets/video/*" "assets/js/*.js" "src/*/*.css" "assets/css/*"
```

- `assets/js/dados/` guarda o conteúdo editável (um arquivo por assunto); `assets/js/nucleo/` guarda as peças compartilhadas. Cada página carrega só os de `dados/` de que precisa, depois os de `nucleo/` e, por fim, `marca.js`.
- `src/` é o CSS de origem (Tailwind). `assets/css/site.css` é o arquivo final gerado: não edite à mão.
- `google*.html` é a verificação do Google Search Console (não apagar).

## Atualizar conteúdo

Quase tudo que muda com frequência fica na pasta `assets/js/dados/`: itinerários, eventos da agenda, grupos, músicos e dados do PIX. Para adicionar um item, copie um bloco e altere os valores. Itens marcados com `⚠ confirmar` precisam de confirmação antes de ir ao ar.

| O que fazer | Como |
|---|---|
| **Evento novo** | Acrescente em `EVENTOS` com `data: 'AAAA-MM-DD'`. Ele some sozinho da agenda depois da data e também vai para o Google como evento (dados estruturados). |
| **Itinerário do mês** | Coloque `AAAA-MM.jxl` e `AAAA-MM.pdf` em `assets/itinerarios/` e acrescente a linha em `ITINERARIOS`. A página mostra do mais novo para o mais antigo. |
| **Itinerários de anos anteriores** | Mesma coisa, com outro `ano` na linha (por exemplo `ano: 2025`). O seletor de ano aparece sozinho com os anos que existirem, e `itinerarios?ano=2025` abre direto naquele ano. |
| **Cidades, núcleos e grupos** | Ficam em `CIDADES` (`dados/grupos.js`): uma linha por cidade, com `grupos` e, se houver, `nucleo`. Cidade nova: acrescente um bloco; o ponto no mapa é colocado sozinho. |
| **Menu** | Edite a lista `PAGINAS` em `assets/js/nucleo/navegacao.js` (vale para todas as páginas). |
| **Fotos** | Salve em JPEG XL (veja [Imagens](#imagens-jpeg-xl)). Coloque `width` e `height` reais e `loading="lazy"` nas que ficam abaixo da primeira tela, para a página não “pular” enquanto carrega. |
| **Página Nossos links** | `links.html` (link da bio do Instagram). Os botões e a ordem ficam no próprio arquivo; os endereços vêm de `LINKS` (`dados/links.js`). O botão do itinerário mostra sozinho o mês atual. O modal do Pix (`assets/js/links.js`) lê `DOACAO` em `dados/social.js` (chave, favorecido e `assets/img/pix-qr.svg`). |
| **Plataformas de música** | `LINKS` em `dados/links.js` (YouTube, Spotify, Apple Music, Amazon Music, Deezer). Alimentam a seção da página Música e o modal do botão de nota nas redes; plataforma com endereço vazio some sozinha. |
| **Mapa de grupos** | Mostra só o Sudeste (`assets/data/sudeste-estados.json`, com os limites de SP, RJ, MG e ES). Município novo precisa existir em `assets/data/municipios-rj-mg.json`. |

Sobre os núcleos: a cidade com núcleo ganha a tag "Núcleo" antes do nome no mapa e na lista, e clicar na tag abre o Instagram do núcleo. O núcleo não aparece como grupo nem entra na contagem; uma cidade só com núcleo fica sem itens, só com a tag. `GRUPOS` é derivado de `CIDADES`: não edite.

### Endereços sem `.html`

Os links internos usam `comunidade`, `eventos` etc., sem `.html`. O GitHub Pages entrega `comunidade.html` quando alguém acessa `/comunidade`, e os links antigos com `.html` continuam funcionando. Em links novos, escreva sem `.html`; para o Início use `./`.

### Imagens (JPEG XL)

As fotos e logos do site são `.jxl`. Vetores (`.svg`) continuam como são. Favicons, ícones do app e `og.jpg` ficam em PNG/JPG, porque o sistema e as redes sociais não leem JXL. Para converter uma imagem nova (precisa do ImageMagick):

```bash
magick foto.jpg -quality 75 foto.jxl
```

Para PNG com transparência (logos), use `-quality 100` (sem perdas). O JPEG XL abre nos navegadores atuais (Safari, Chrome e Firefox recentes), mas não há versão alternativa: quem usa navegador antigo vê a imagem quebrada. O servidor precisa entregar `.jxl` como `image/jxl`.

## Rodar localmente

Sirva a pasta do projeto por qualquer servidor estático:

```bash
python -m http.server 5500
```

```bash
npx http-server -p 5500 -c-1
```

Ou use a extensão *Live Server* do VS Code. Depois abra http://localhost:5500.

**Links com `.html` no ambiente local.** Esses servidores não sabem abrir `/comunidade` como `comunidade.html`. Por isso, em `localhost`, `*.localhost` ou endereço IPv4/IPv6, o site acrescenta o `.html` nos links internos sozinho (`assets/js/nucleo/local.js`). Em produção nada muda.

**404.** A `404.html` só aparece completa no GitHub Pages, por causa da `<base href="/trindade-santa/">`. Para vê-la localmente, tire essa linha (e não a envie assim).

## CSS

As páginas carregam `assets/css/site.css`, gerado pelo Tailwind a partir de `src/site.css`. Os estilos ficam em módulos pequenos, um por assunto, em quatro grupos juntados nesta ordem (cada pasta tem um `index.css` com a lista):

1. `src/sistema/`: base do sistema visual (camada `components`, perde para as utilitárias do Tailwind)
2. `src/correcoes.css`
3. `src/identidade/`: o visual atual
4. `src/acessibilidade/`: por último, para vencer o resto

**A ordem importa**: no CSS, a regra que vem depois vence. Para estilizar algo novo, ponha o código no módulo do assunto e, se criar um arquivo, acrescente o `@import` no `index.css` da pasta, no lugar certo.

Na primeira vez, instale as dependências:

```bash
npm install
```

Depois de editar qualquer arquivo em `src/`, gere o CSS:

```bash
npm run css
```

Durante o trabalho, `npm run css:watch` recompila a cada alteração.

## Publicar

O GitHub Pages publica a branch `main` (pasta raiz). Basta fazer commit e enviar; o site atualiza em 1–2 minutos.

```bash
git push origin main
```

Depois de criar ou remover páginas, atualize o `sitemap.xml` e, no Google Search Console, envie o sitemap de novo.

## Ao trocar para o domínio próprio (.org)

1. Crie um arquivo `CNAME` com o domínio e configure o DNS. Em **Settings → Pages**, informe o domínio e marque *Enforce HTTPS*.
2. Troque `https://diasadm8.github.io/trindade-santa/` pelo novo endereço em:
   - `<link rel="canonical">`, `og:url` e `og:image` no topo de cada página
   - dados estruturados (JSON-LD) em `index.html` e no script de `eventos.html`
   - `sitemap.xml` e `robots.txt`
3. Em `404.html`, a linha `<base href="/trindade-santa/">` vira `<base href="/">`.
4. No Search Console, crie a propriedade **Domínio** (registro TXT no DNS), envie o sitemap novo e use **Mudança de endereço** na propriedade antiga.

## Pergunte e Responderemos (formulário dos itinerários)

Na página `perguntas.html` (com botão "Faça uma pergunta" no topo dos itinerários e link no rodapé) há um formulário do site (`assets/js/perguntas.js`) que envia as respostas direto para o Google Forms dos itinerários, o mesmo para todos os meses. Campos: nome (opcional), dúvidas (obrigatório), sugestão de temas (opcional) e "Quero ser respondido no privado", que ao ser marcado mostra o telefone (obrigatório, com máscara e validação de DDD). O site valida tudo antes de enviar, mostra o erro em cada campo, avisa quando foi enviado e, se a conexão falhar, mantém o que foi escrito.

- **Configuração:** `FORM_PERGUNTAS` em `assets/js/dados/formulario.js` (endereço `.../formResponse` e o código `entry.NÚMERO` de cada pergunta). Se uma pergunta for apagada e recriada no Forms, o número muda: em Forms, menu ⋮ → "Obter link pré-preenchido", preencha as perguntas, copie o link e leia os `entry.…`. A pergunta "Quero ser respondido no privado?" só é enviada ao Forms quando `campos.privado` tiver o código dela.
- **Ver as perguntas do Forms:** `npm run forms:info -- "<link do formulário>"` lista no terminal cada pergunta com o tipo de dado, se é obrigatória, as opções e o código `entry.NÚMERO` (script em `ferramentas/forms-info.js`; só lê e imprime, não altera nada). Para formulário que pede login, use `--arquivo pagina-salva.html`.
- **Limite:** o navegador não deixa o site ler a resposta do Google, então "enviado" quer dizer que o envio saiu sem erro de rede. Depois de mexer nos campos, faça um envio de teste e confira na planilha.
- **Spam:** campo escondido, tempo mínimo de 3 s e intervalo de 30 s entre envios (só na página aberta; nada é guardado no navegador).
- **Teste local:** em localhost (ou IP) o formulário não envia ao Google: a resposta fica no `localStorage` do navegador (chave `perguntas-teste`) e aparece no console, e a espera de 30 s não vale. Para ver: `JSON.parse(localStorage.getItem("perguntas-teste"))`.

## Favicon

O ícone (cruz da Trindade num círculo azul) vem de `assets/img/favicon.svg`. Os outros formatos são gerados a partir dele:

- `favicon.ico` na raiz (16, 32 e 48 px) e `assets/img/favicon-16/32/48/96.png`: abas e busca. O Safari **não** lê SVG, então usa o ICO ou os PNGs.
- `assets/img/apple-touch-icon.png` (180 px, fundo azul opaco, sem transparência): iPhone, iPad e favoritos do Safari.
- `assets/img/icon-192.png`, `icon-512.png` e `icon-maskable-512.png` + `site.webmanifest`: atalhos e Android. O maskable tem o logo menor, dentro da zona segura, para o Android não cortar o anel.
- Os `<link>` ficam no `<head>` de cada página, na mesma ordem. O ICO vem primeiro e com `sizes`, para o Chrome preferir o SVG e o Safari achar um formato que entende.

Os navegadores guardam o favicon em cache; o Safari é o mais teimoso. Para ver uma troca, use Ctrl+F5 (no Safari, feche e abra o navegador).

**Google:** o ícone ao lado do site na busca é **um por domínio**, lido da página inicial do domínio (`diasadm8.github.io/`), e não de `/trindade-santa/`. Enquanto essa raiz não existir (hoje devolve 404), o Google mostra o ícone genérico, por mais correto que o ícone esteja. As saídas são um repositório `Diasadm8.github.io` com uma página inicial que aponte o ícone, ou o domínio próprio na raiz. Depois, peça a indexação da página inicial no Search Console e aguarde de dias a semanas.

## Privacidade e itens legais

- `privacidade.html`: política de privacidade e cookies (LGPD). O site não usa cookies nem rastreamento; só guarda no navegador as escolhas de acessibilidade.
- `termos.html`: termos de uso (conteúdo, imagens, doações, links externos).
- O formulário Pergunte e Responderemos envia dados ao Google Forms (veja a política). Se um dia o site ganhar Google Analytics, Meta Pixel ou vídeos incorporados, atualize a política e avalie um aviso de cookies.
- **Tudo o que é enviado ao GitHub fica público.** Material interno nunca deve entrar no repositório; confira o `git status` antes de cada commit.

## Direitos autorais

© 2026 Associação Trindade Santa. Todos os direitos reservados.

O código, os textos, as imagens e as marcas deste repositório não podem ser copiados, modificados nem redistribuídos sem autorização.
