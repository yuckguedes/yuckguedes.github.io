# Portfólio de Yuck Guedes

Site pessoal publicado no GitHub Pages: **https://yuckguedes.github.io/**

Visual claro e minimalista, feito à mão com HTML, CSS e um pouco de JavaScript, sem frameworks nem etapa de build.

## Seções

- **Início:** apresentação, foto e status de disponibilidade
- **Sobre:** quem eu sou e como trabalho
- **Tecnologias:** linguagens, web, mobile e ferramentas
- **Projetos:** cada projeto tem uma galeria de imagens com abas e zoom
  - **Web Saúde:** em desenvolvimento, sem links públicos por enquanto
  - **[BookMovie](https://github.com/yuckguedes/BookMovie):** site no ar e código no GitHub
  - **[Vitrinarte](https://github.com/yuckguedes/Vitrinarte):** código no GitHub
- **Contato:** e-mail, GitHub e LinkedIn

## Estrutura

```
index.html           conteúdo da página e a janela de ampliação das imagens
css/style.css        estilos e layout responsivo (tema claro, acento índigo)
js/main.js           menu no celular, animações de entrada, abas das galerias e zoom
img/                 foto, logos e capturas dos projetos e favicon
```

## Detalhes de implementação

- Responsivo, testado em 1280 px (computador) e 390 px (celular), sem rolagem horizontal
- **Galerias com abas:** cada projeto alterna entre as imagens (por exemplo, "Logo" e "Tela inicial"), sem recarregar a página
- **Zoom nas imagens:** clique na imagem ou na lupa abre a versão ampliada, com a descrição embaixo. Usa o elemento nativo `<dialog>`, que prende o foco e fecha com Esc, com o botão × ou com um clique fora
- **Cartões padronizados:** molduras de imagem na mesma proporção e altura mínima igual entre os projetos em telas de computador
- Menu em botão no celular, foco visível no teclado e `alt` nas imagens
- As animações de entrada e de abertura do zoom ficam desligadas para quem pede menos movimento (`prefers-reduced-motion`)
- Tipografia: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), carregada do Google Fonts

## Ver localmente

Abra o `index.html` no navegador, ou sirva a pasta com um servidor simples:

```powershell
python -m http.server 8000
```

Depois acesse http://localhost:8000/.

## Adicionar um projeto

1. Coloque as imagens em `img/`, de preferência com a mesma proporção das existentes (cerca de 2,1:1).
2. Copie um `<article class="project reveal">` de `index.html`, troque o número, o título, o texto e as tecnologias.
3. Para ter abas, use a estrutura `<div class="gallery" data-gallery>` com as imagens marcadas por `data-slide` e os botões por `data-go`. O zoom é ligado automaticamente a todas as imagens dentro de `.project .shot`.

## Publicação

O GitHub Pages publica a branch `main` automaticamente a cada `git push`.
