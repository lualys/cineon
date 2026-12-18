import { useEffect, useRef } from "react";

function FilmeModal({ filme, fechar, favorito, favoritar }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (filme && !modalRef.current.open) {
      modalRef.current.showModal();
    }
  }, [filme]);

  if (!filme) return null;

  return (
    <dialog
      ref={modalRef}
      className="modal-filme"
      onCancel={fechar}
      onClick={(e) => {
        if (e.target === e.currentTarget) fechar();
      }}
    >
      <div className="modal-conteudo">

        <button
          className="fechar-modal"
          onClick={fechar}
          aria-label="Fechar detalhes"
        >
          ×
        </button>

        <img
          src={filme.imagem}
          alt={filme.titulo}
          className="modal-imagem"
        />

        <div className="modal-info">

          <span className="genero">
            {filme.genero}
          </span>

          <h2>{filme.titulo}</h2>

          <div className="modal-detalhes">
            <span>{filme.ano}</span>
            <span>{filme.duracao}</span>
            <span className="avaliacao">
              ★ {filme.avaliacao}
            </span>
          </div>

          <h3>Sinopse</h3>

          <p>{filme.sinopse}</p>

          <div className="modal-acoes">

            <a
              className="botao-banner"
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(filme.titulo + " trailer oficial " + filme.ano)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▶ Buscar trailer
            </a>

            <button
              className="botao-secundario"
              onClick={favoritar}
            >
              {favorito
                ? "♥ Remover dos favoritos"
                : "♡ Adicionar aos favoritos"}
            </button>

          </div>

        </div>

      </div>
    </dialog>
  );
}

export default FilmeModal;