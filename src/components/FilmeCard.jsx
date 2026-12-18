function FilmeCard(props) {
  return (
    <article className="filme-card">

      <div className="poster-container">

        <img
          src={props.imagem}
          alt={props.titulo}
          className="filme-imagem"
          loading="lazy"
        />

        <button
          type="button"
          className={`botao-favorito ${props.favorito ? "ativo" : ""}`}
          onClick={props.onFavoritar}
          aria-label={
            props.favorito
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"
          }
          aria-pressed={props.favorito}
        >
          {props.favorito ? "♥" : "♡"}
        </button>

        <span className="nota-poster">
          ★ {props.avaliacao}
        </span>

      </div>

      <div className="filme-info">

        <span className="genero">
          {props.genero}
        </span>

        <h3>{props.titulo}</h3>

        <p>{props.ano} • {props.duracao}</p>

        <p className="sinopse">
          {props.sinopse}
        </p>

        <button
          className="botao-detalhes"
          onClick={props.onDetalhes}
        >
          Ver detalhes →
        </button>

      </div>

    </article>
  );
}

export default FilmeCard;