const filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção científica",
    ano: 2014,
    duracao: "2h 49min",
    avaliacao: 8.7,
    imagem: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    sinopse: "Um grupo de exploradores viaja pelo espaço em busca de um novo lar para a humanidade."
  },
  {
    id: 2,
    titulo: "Batman",
    genero: "Ação",
    ano: 2022,
    duracao: "2h 56min",
    avaliacao: 7.8,
    imagem: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    sinopse: "Batman investiga uma série de crimes que revelam a corrupção de Gotham City."
  },
  {
    id: 3,
    titulo: "Oppenheimer",
    genero: "Drama",
    ano: 2023,
    duracao: "3h",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    sinopse: "A história do físico responsável pelo desenvolvimento da primeira bomba atômica."
  },
  {
    id: 4,
    titulo: "Avatar",
    genero: "Aventura",
    ano: 2009,
    duracao: "2h 42min",
    avaliacao: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    sinopse: "Um ex-militar embarca em uma missão no planeta Pandora e descobre um novo mundo."
  },
  {
    id: 5,
    titulo: "A Origem",
    genero: "Ficção científica",
    ano: 2010,
    duracao: "2h 28min",
    avaliacao: 8.8,
    imagem: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    sinopse: "Um especialista em invadir sonhos recebe uma missão que desafia os limites da realidade."
  },
  {
    id: 6,
    titulo: "Duna: Parte Dois",
    genero: "Aventura",
    ano: 2024,
    duracao: "2h 46min",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    sinopse: "Paul Atreides busca justiça enquanto enfrenta o destino de um universo em conflito."
  },
  {
    id: 7,
    titulo: "Clube da Luta",
    genero: "Drama",
    ano: 1999,
    duracao: "2h 19min",
    avaliacao: 8.8,
    imagem: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    sinopse: "Um homem insatisfeito com sua rotina conhece um vendedor de sabonetes e cria um clube secreto."
  },
  {
    id: 8,
    titulo: "Coringa",
    genero: "Drama",
    ano: 2019,
    duracao: "2h 2min",
    avaliacao: 8.4,
    imagem: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    sinopse: "Um comediante enfrenta o isolamento e as dificuldades da vida em Gotham."
  },
  {
    id: 9,
    titulo: "Matrix",
    genero: "Ficção científica",
    ano: 1999,
    duracao: "2h 16min",
    avaliacao: 8.7,
    imagem: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    sinopse: "Um programador descobre que a realidade em que vive é uma simulação."
  },
  {
    id: 10,
    titulo: "Gladiador",
    genero: "Ação",
    ano: 2000,
    duracao: "2h 35min",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    sinopse: "Um general romano luta pela liberdade e pela justiça nas arenas de Roma."
  },
  {
    id: 11,
    titulo: "Titanic",
    genero: "Romance",
    ano: 1997,
    duracao: "3h 14min",
    avaliacao: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    sinopse: "Dois jovens de classes sociais diferentes se apaixonam durante uma viagem inesquecível."
  },
  {
    id: 12,
    titulo: "Barbie",
    genero: "Comédia",
    ano: 2023,
    duracao: "1h 54min",
    avaliacao: 7.0,
    imagem: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    sinopse: "Barbie embarca em uma jornada de descobertas pelo mundo real."
  },
  {
    id: 13,
    titulo: "Vingadores: Ultimato",
    genero: "Ação",
    ano: 2019,
    duracao: "3h 1min",
    avaliacao: 8.4,
    imagem: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    sinopse: "Os Vingadores se reúnem para tentar restaurar o equilíbrio do universo."
  },
  {
    id: 14,
    titulo: "Parasita",
    genero: "Suspense",
    ano: 2019,
    duracao: "2h 12min",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    sinopse: "Duas famílias de realidades econômicas diferentes têm seus destinos entrelaçados."
  },
  {
    id: 15,
    titulo: "Divertida Mente",
    genero: "Animação",
    ano: 2015,
    duracao: "1h 35min",
    avaliacao: 8.1,
    imagem: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg",
    sinopse: "As emoções de uma menina precisam lidar com grandes mudanças em sua vida."
  },
  {
    id: 16,
    titulo: "Homem-Aranha: Sem Volta para Casa",
    genero: "Ação",
    ano: 2021,
    duracao: "2h 28min",
    avaliacao: 8.2,
    imagem: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    sinopse: "Peter Parker enfrenta consequências inesperadas após sua identidade ser revelada."
  },
  {
    id: 17,
    titulo: "Whiplash",
    genero: "Drama",
    ano: 2014,
    duracao: "1h 46min",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    sinopse: "Um jovem baterista busca a excelência sob a orientação de um professor exigente."
  },
  {
    id: 18,
    titulo: "A Chegada",
    genero: "Ficção científica",
    ano: 2016,
    duracao: "1h 56min",
    avaliacao: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    sinopse: "Uma linguista tenta estabelecer comunicação com visitantes extraterrestres."
  },
  {
    id: 19,
    titulo: "Harry Potter e a Pedra Filosofal",
    genero: "Fantasia",
    ano: 2001,
    duracao: "2h 32min",
    avaliacao: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    sinopse: "Um garoto descobre que é um bruxo e inicia uma jornada em uma escola de magia."
  },
  {
    id: 20,
    titulo: "O Poderoso Chefão",
    genero: "Drama",
    ano: 1972,
    duracao: "2h 55min",
    avaliacao: 9.2,
    imagem: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    sinopse: "Uma família mafiosa enfrenta conflitos de poder, lealdade e sucessão."
  },
  {
    id: 21,
    titulo: "Invocação do Mal",
    genero: "Terror",
    ano: 2013,
    duracao: "1h 52min",
    avaliacao: 7.5,
    imagem: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    sinopse: "Investigadores paranormais ajudam uma família atormentada por acontecimentos sobrenaturais."
  },
  {
    id: 22,
    titulo: "O Rei Leão",
    genero: "Animação",
    ano: 1994,
    duracao: "1h 28min",
    avaliacao: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    sinopse: "Um jovem leão precisa superar seus medos e assumir seu verdadeiro lugar no reino."
  },
  {
    id: 23,
    titulo: "Orgulho e Preconceito",
    genero: "Romance",
    ano: 2005,
    duracao: "2h 9min",
    avaliacao: 7.8,
    imagem: "https://image.tmdb.org/t/p/w500/sGjIvtVvTlWnia2zfJfHz81pZ9Q.jpg",
    sinopse: "Elizabeth Bennet e o senhor Darcy precisam superar diferenças e julgamentos para encontrar o amor."
  },
  {
    id: 24,
    titulo: "John Wick",
    genero: "Ação",
    ano: 2014,
    duracao: "1h 41min",
    avaliacao: 7.4,
    imagem: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    sinopse: "Um ex-assassino retorna ao mundo do crime após sofrer uma perda pessoal."
  }
];

export default filmes;