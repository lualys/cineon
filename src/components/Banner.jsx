import { useState, useEffect } from "react";
import "./Banner.css";

const destaques = [
  {
    titulo: "Interestelar",
    ano: 2014,
    genero: "Ficção científica",
    duracao: "2h 49min",
    avaliacao: 8.7,
    imagem: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    sinopse: "Uma jornada pelo espaço e pelo tempo em busca de um novo lar para a humanidade."
  },
  {
    titulo: "Batman",
    ano: 2022,
    genero: "Ação",
    duracao: "2h 56min",
    avaliacao: 7.8,
    imagem: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    sinopse: "Um vigilante enfrenta os segredos e a corrupção que dominam Gotham City."
  },
  {
    titulo: "Duna: Parte Dois",
    ano: 2024,
    genero: "Aventura",
    duracao: "2h 46min",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJvUoEa0Du4tVZQH.jpg",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    sinopse: "Paul Atreides enfrenta seu destino em uma jornada épica pelo deserto de Arrakis."
  },
  {
    titulo: "Avatar",
    ano: 2009,
    genero: "Aventura",
    duracao: "2h 42min",
    avaliacao: 7.9,
    imagem: "https://image.tmdb.org/t/p/original/vL5LR6WdxWPjLPFRLe133jXWsh5.jpg",
    poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    sinopse: "Descubra Pandora, um mundo extraordinário onde uma aventura mudará o destino de todos."
  }
];

function Banner() {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;

    const intervalo = setInterval(() => {
      setAtual((anterior) =>
        (anterior + 1) % destaques.length
      );
    }, 5000);

    return () => clearInterval(intervalo);
  }, [pausado, atual]);

  function proximo() {
    setAtual((anterior) =>
      (anterior + 1) % destaques.length
    );
  }

  function anterior() {
    setAtual((anterior) =>
      (anterior - 1 + destaques.length) %
      destaques.length
    );
  }

  const filme = destaques[atual];

  return (
    <section
      id="inicio"
      className="banner banner-carrossel"
    >

      <img
        key={filme.titulo}
        src={filme.imagem}
        alt=""
        className="banner-imagem"
        onError={(e) => {
          if (e.currentTarget.src !== filme.poster) {
            e.currentTarget.src = filme.poster;
          } else {
            e.currentTarget.style.display = "none";
          }
        }}
      />

      <div className="banner-overlay"></div>

      <div
        className="banner-conteudo banner-animacao"
        key={atual}
      >

        <span className="destaque">
          FILME EM DESTAQUE
        </span>

        <h1>{filme.titulo}</h1>

        <div className="banner-detalhes">
          <span>{filme.ano}</span>
          <span>{filme.genero}</span>
          <span>{filme.duracao}</span>

          <span className="avaliacao">
            ★ {filme.avaliacao}
          </span>
        </div>

        <p>{filme.sinopse}</p>

        <a
          href="#filmes"
          className="botao-banner"
        >
          Explorar catálogo →
        </a>

      </div>

      <button
        className="seta-banner seta-esquerda"
        onClick={anterior}
        aria-label="Filme anterior"
      >
        ‹
      </button>

      <button
        className="seta-banner seta-direita"
        onClick={proximo}
        aria-label="Próximo filme"
      >
        ›
      </button>

      <div className="indicadores-banner">

        {destaques.map((item, index) => (
          <button
            key={item.titulo}
            className={
              index === atual
                ? "indicador ativo"
                : "indicador"
            }
            onClick={() => setAtual(index)}
            aria-label={`Exibir ${item.titulo}`}
            aria-pressed={index === atual}
          />
        ))}

        <button
          className="pausar-banner"
          onClick={() => setPausado(!pausado)}
          aria-label={
            pausado ? "Continuar carrossel" : "Pausar carrossel"
          }
        >
          {pausado ? "▶" : "Ⅱ"}
        </button>

      </div>

    </section>
  );
}

export default Banner;