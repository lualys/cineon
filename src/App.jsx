import { useState, useEffect } from "react";

import Cabecalho from "./components/Cabecalho";
import Banner from "./components/Banner";
import FilmeCard from "./components/FilmeCard";
import FilmeModal from "./components/FilmeModal";
import Rodape from "./components/Rodape";

import filmes from "./data/filmes";

import "./App.css";

function App() {

  const [pesquisa, setPesquisa] = useState("");
  const [genero, setGenero] = useState("Todos");
  const [ano, setAno] = useState("Todos");
  const [ordenacao, setOrdenacao] = useState("padrao");
  const [somenteFavoritos, setSomenteFavoritos] = useState(false);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);

  const [favoritos, setFavoritos] = useState(() => {
    try {
      const salvos = JSON.parse(
        localStorage.getItem("cineon-favoritos") || "[]"
      );

      return Array.isArray(salvos) ? salvos : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "cineon-favoritos",
      JSON.stringify(favoritos)
    );
  }, [favoritos]);

  function alternarFavorito(id) {
    setFavoritos((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((item) => item !== id)
        : [...anteriores, id]
    );
  }

  const generos = [
    "Todos",
    ...new Set(filmes.map((filme) => filme.genero))
  ];

  const anos = [
    "Todos",
    ...[...new Set(filmes.map((filme) => filme.ano))]
      .sort((a, b) => b - a)
  ];

  const normalizar = (texto) =>
    texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const filmesFiltrados = filmes.filter((filme) => {

    const correspondePesquisa = normalizar(filme.titulo)
      .includes(normalizar(pesquisa));

    const correspondeGenero =
      genero === "Todos" || filme.genero === genero;

    const correspondeAno =
      ano === "Todos" || String(filme.ano) === ano;

    const correspondeFavoritos =
      !somenteFavoritos || favoritos.includes(filme.id);

    return (
      correspondePesquisa &&
      correspondeGenero &&
      correspondeAno &&
      correspondeFavoritos
    );
  });

  if (ordenacao === "avaliacao") {
    filmesFiltrados.sort(
      (a, b) => b.avaliacao - a.avaliacao
    );
  }

  if (ordenacao === "recentes") {
    filmesFiltrados.sort(
      (a, b) => b.ano - a.ano
    );
  }

  if (ordenacao === "alfabetica") {
    filmesFiltrados.sort(
      (a, b) => a.titulo.localeCompare(b.titulo)
    );
  }

  function limparFiltros() {
    setPesquisa("");
    setGenero("Todos");
    setAno("Todos");
    setOrdenacao("padrao");
    setSomenteFavoritos(false);
  }

  return (
    <div className="app">

      <Cabecalho />

      <Banner />

      <main className="catalogo" id="filmes">

        <div className="catalogo-titulo">
          <span className="subtitulo">
            CINEON COLLECTION
          </span>

          <h2>Explore nosso catálogo</h2>

          <p>Encontre seu próximo filme favorito.</p>
        </div>

        <div className="abas-catalogo">

          <button
            className={!somenteFavoritos ? "aba ativa" : "aba"}
            onClick={() => setSomenteFavoritos(false)}
          >
            Todos os filmes ({filmes.length})
          </button>

          <button
            className={somenteFavoritos ? "aba ativa" : "aba"}
            onClick={() => setSomenteFavoritos(true)}
          >
            ♥ Meus favoritos ({favoritos.length})
          </button>

        </div>

        <div className="filtros">

          <input
            type="search"
            placeholder="Pesquisar filmes..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
            aria-label="Pesquisar filmes"
          />

          <select
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            aria-label="Gênero"
          >
            {generos.map((item) => (
              <option key={item} value={item}>
                {item === "Todos" ? "Todos os gêneros" : item}
              </option>
            ))}
          </select>

          <select
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            aria-label="Ano"
          >
            {anos.map((item) => (
              <option key={item} value={item}>
                {item === "Todos" ? "Todos os anos" : item}
              </option>
            ))}
          </select>

          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
            aria-label="Ordenação"
          >
            <option value="padrao">Ordenar por</option>
            <option value="avaliacao">Melhor avaliação</option>
            <option value="recentes">Mais recentes</option>
            <option value="alfabetica">Ordem alfabética</option>
          </select>

        </div>

        <div className="resultado-barra">

          <p className="contador">
            {filmesFiltrados.length} filme(s) encontrado(s)
          </p>

          <button
            className="limpar-filtros"
            onClick={limparFiltros}
          >
            Limpar filtros
          </button>

        </div>

        <div className="filmes-grid">

          {filmesFiltrados.map((filme) => (
            <FilmeCard
              key={filme.id}
              titulo={filme.titulo}
              genero={filme.genero}
              ano={filme.ano}
              duracao={filme.duracao}
              avaliacao={filme.avaliacao}
              imagem={filme.imagem}
              sinopse={filme.sinopse}
              favorito={favoritos.includes(filme.id)}
              onFavoritar={() => alternarFavorito(filme.id)}
              onDetalhes={() => setFilmeSelecionado(filme)}
            />
          ))}

        </div>

        {filmesFiltrados.length === 0 && (
          <div className="sem-resultados">
            <h3>Nenhum filme encontrado</h3>
            <p>Experimente alterar os filtros.</p>
          </div>
        )}

      </main>

      <Rodape />

      {filmeSelecionado && (
        <FilmeModal
          filme={filmeSelecionado}
          fechar={() => setFilmeSelecionado(null)}
          favorito={favoritos.includes(filmeSelecionado.id)}
          favoritar={() => alternarFavorito(filmeSelecionado.id)}
        />
      )}

    </div>
  );
}

export default App;