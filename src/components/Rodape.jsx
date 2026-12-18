import "./Rodape.css";

function Rodape() {
  return (
    <footer className="rodape" id="sobre">

      <div className="rodape-conteudo">

        <div className="rodape-marca">

          <h2 className="rodape-logo">
            CINE<span>ON</span>
          </h2>

          <p>
            Seu próximo filme começa aqui.
            Descubra novas histórias, explore nosso
            catálogo e organize seus filmes favoritos.
          </p>

          <span className="rodape-etiqueta">
            Projeto acadêmico
          </span>

        </div>

        <div className="rodape-coluna">

          <h3>Navegação</h3>

          <a href="#inicio">Início</a>
          <a href="#filmes">Catálogo de filmes</a>
          <a href="#sobre">Sobre o projeto</a>

        </div>

        <div className="rodape-coluna">

          <h3>Desenvolvedores</h3>

          <p>Luana Silva Figueiredo</p>
          <p>Thiago Morais Jacobina</p>
          <p>Edilúcia Mendes Barbosa</p>

          <h3>Tecnologias</h3>

          <div className="tecnologias">
            <span>React</span>
            <span>JavaScript</span>
            <span>CSS3</span>
            <span>Vite</span>
          </div>

        </div>

        <div className="rodape-coluna">

          <h3>Instituição</h3>

          <p>IFPI - Campus Corrente</p>
          <p>Análise e Desenvolvimento de Sistemas</p>
          <p>Programação para Internet II</p>

        </div>

      </div>

      <div className="rodape-inferior">

        <p>© 2026 CineOn — Projeto acadêmico.</p>

        <p>
          Imagens: The Movie Database (TMDB).
          Dados utilizados para fins educacionais.
        </p>

        <a href="#inicio">
          Voltar ao topo ↑
        </a>

      </div>

    </footer>
  );
}

export default Rodape;