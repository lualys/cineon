function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="logo">
        CINE<span>ON</span>
      </div>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#filmes">Filmes</a>
        <a href="#sobre">Sobre</a>
      </nav>

      <p className="descricao">
        Seu universo de filmes em um só lugar.
      </p>
    </header>
  );
}

export default Cabecalho;