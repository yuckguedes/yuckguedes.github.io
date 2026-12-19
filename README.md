# Portfólio de Yuck Guedes

Site pessoal publicado no GitHub Pages: **https://yuckguedes.github.io/**

Visual claro e minimalista, feito à mão com HTML, CSS e um pouco de JavaScript, sem frameworks nem etapa de build.

## Seções

- **Início:** apresentação, foto e status de disponibilidade
- **Sobre:** quem eu sou e como trabalho
- **Tecnologias:** linguagens, web, mobile e ferramentas
- **Projetos:** [BookMovie](https://github.com/yuckguedes/BookMovie) e [Vitrinarte](https://github.com/yuckguedes/Vitrinarte), com capturas de tela
- **Contato:** e-mail, GitHub e LinkedIn

## Estrutura

```
index.html           conteúdo da página
css/style.css        estilos e layout responsivo (tema claro, acento índigo)
js/main.js           menu no celular, animações de entrada e a troca de telas do Vitrinarte
img/                 foto, capturas dos projetos e favicon
```

## Detalhes de implementação

- Responsivo, testado em 1280 px (computador) e 390 px (celular), sem rolagem horizontal
- Menu em botão no celular, foco visível no teclado e `alt` nas imagens
- As animações de entrada ficam desligadas para quem pede menos movimento (`prefers-reduced-motion`)
- Tipografia: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), carregada do Google Fonts

## Ver localmente

Abra o `index.html` no navegador, ou sirva a pasta com um servidor simples:

```powershell
python -m http.server 8000
```

Depois acesse http://localhost:8000/.

## Publicação

O GitHub Pages publica a branch `main` automaticamente a cada `git push`.
