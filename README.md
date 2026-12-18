
# CineOn

> Seu próximo filme começa aqui.

## Sobre o projeto

O CineOn é uma aplicação web de catálogo de filmes desenvolvida com React, que permite aos usuários explorar diferentes títulos, pesquisar filmes, visualizar informações detalhadas e organizar seus favoritos.

O projeto foi desenvolvido como atividade acadêmica da disciplina de Programação para Internet II, do curso de Análise e Desenvolvimento de Sistemas do Instituto Federal do Piauí (IFPI) - Campus Corrente.

A aplicação representa a interface frontend do projeto integrador de filmes, utilizando dados locais, sem integração com o backend nesta etapa.

## Acesse o projeto

O CineOn está disponível online através da Vercel.

[**Acessar CineOn**](https://cineon-theta.vercel.app)

## Funcionalidades

- Catálogo com 24 filmes.
- Carrossel automático de filmes em destaque.
- Pesquisa de filmes por título.
- Filtro por gênero e ano de lançamento.
- Ordenação por avaliação, ano e título.
- Sistema de favoritos.
- Armazenamento dos favoritos com LocalStorage.
- Visualização detalhada dos filmes.
- Acesso à pesquisa de trailers no YouTube.
- Interface responsiva para computadores e dispositivos móveis.
- Identidade visual personalizada.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite
- LocalStorage

## Estrutura do projeto

    cineon/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Banner.jsx
    │   │   ├── Banner.css
    │   │   ├── Cabecalho.jsx
    │   │   ├── FilmeCard.jsx
    │   │   ├── FilmeModal.jsx
    │   │   └── Rodape.css
    │   │   └── Rodape.jsx
    │   ├── data/
    │   │   └── filmes.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── .gitignore
    └── README.md

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git

### Instalação

Acesse a pasta do projeto e instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

Acesse no navegador:

http://localhost:5173

### Compilação para produção

```bash
npm run build
```

## Desenvolvedores

- Luana Silva Figueiredo
- Thiago Morais Jabobina
- Edilúcia Mendes Barbosa

## Informações acadêmicas

- Instituição: IFPI - Campus Corrente
- Curso: Análise e Desenvolvimento de Sistemas
- Disciplina: Programação para Internet II
- Professor: Misael Júnior
- Ano: 2026

## Créditos

As imagens dos filmes são provenientes do The Movie Database (TMDB). Os dados são utilizados para fins acadêmicos e demonstrativos.

---

CineOn — Seu próximo filme começa aqui.
