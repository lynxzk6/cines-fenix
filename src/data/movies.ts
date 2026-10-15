import type { Movie } from "@/lib/types";

// Selección editorial de demostración. No representa la cartelera del cine.
// Las clasificaciones locales deben ser provistas por el exhibidor.
export const movies: Movie[] = [
  {
    id: "duna-parte-dos", title: "Duna: Parte dos", originalTitle: "Dune: Part Two", year: 2024,
    duration: 166, genres: ["Ciencia ficción", "Aventura"], classification: "A confirmar",
    director: "Denis Villeneuve",
    synopsis: "En los desiertos de Arrakis, Paul Atreides encuentra un nuevo camino junto a Chani y los Fremen. Entre el amor y el peso de una profecía, deberá decidir qué está dispuesto a sacrificar por el futuro de su pueblo.",
    poster: "/images/dune-poster.jpg", backdrop: "/images/dune-backdrop.jpg",
    status: "showing", formats: ["2D"], languages: ["Subtitulada", "Español"],
    trailerUrl: "https://www.youtube.com/watch?v=_YUzQa_1RCE",
    tagline: "Algunas historias merecen\nla pantalla grande.",
  },
  {
    id: "robot-salvaje", title: "Robot salvaje", originalTitle: "The Wild Robot", year: 2024,
    duration: 102, genres: ["Animación", "Aventura"], classification: "A confirmar", director: "Chris Sanders",
    synopsis: "Roz, una robot que llega a una isla deshabitada, aprende a convivir con los animales y se convierte en la protectora de un pequeño ganso. Una aventura sobre los vínculos que construimos y lo que significa encontrar nuestro lugar.",
    poster: "/images/robot-poster.jpg", backdrop: "/images/robot-backdrop.jpg",
    status: "showing", formats: ["2D", "3D"], languages: ["Español"],
    tagline: "Una conexión inesperada.\nUna aventura inolvidable.",
  },
  {
    id: "interestelar", title: "Interestelar", originalTitle: "Interstellar", year: 2014,
    duration: 169, genres: ["Ciencia ficción", "Drama"], classification: "A confirmar", director: "Christopher Nolan",
    synopsis: "Un grupo de exploradores se aventura más allá de nuestra galaxia en busca de un nuevo hogar para la humanidad. Un viaje por el espacio, el tiempo y los lazos que nos mantienen cerca, incluso a distancias imposibles.",
    poster: "/images/interstellar-poster.jpg", backdrop: "/images/interstellar-backdrop.jpg",
    status: "showing", formats: ["2D"], languages: ["Subtitulada"],
    tagline: "Hay viajes que cambian\nnuestra forma de mirar.",
  },
  {
    id: "flow", title: "Flow", originalTitle: "Straume", year: 2024,
    duration: 85, genres: ["Animación", "Aventura"], classification: "A confirmar", director: "Gints Zilbalodis",
    synopsis: "Cuando una inundación transforma su mundo, un gato encuentra refugio en un pequeño barco junto a otros animales. Sin palabras y entre paisajes extraordinarios, todos deberán aprender a confiar unos en otros.",
    poster: "/images/flow-poster.jpg", backdrop: "/images/flow-backdrop.jpg",
    status: "showing", formats: ["2D"], languages: ["Sin diálogos"],
    tagline: "Un pequeño compañero.\nUn mundo por descubrir.",
  },
  {
    id: "wicked", title: "Wicked", originalTitle: "Wicked", year: 2024,
    duration: 160, genres: ["Musical", "Fantasía"], classification: "A confirmar", director: "Jon M. Chu",
    synopsis: "Mucho antes de la llegada de Dorothy, dos jóvenes muy diferentes se conocen en Oz. Su amistad pondrá a prueba las historias que el mundo ha elegido creer sobre el bien y el mal.",
    poster: "/images/wicked-poster.jpg", backdrop: "/images/wicked-backdrop.jpg",
    status: "coming-soon", formats: ["2D"], languages: ["Subtitulada", "Español"],
    tagline: "Toda historia tiene\notro lado.",
  },
  {
    id: "gladiador-dos", title: "Gladiador II", originalTitle: "Gladiator II", year: 2024,
    duration: 148, genres: ["Acción", "Drama"], classification: "A confirmar", director: "Ridley Scott",
    synopsis: "Lucio llega a la arena del Coliseo después de perder su hogar. Frente al poder de Roma, tendrá que reencontrarse con su pasado y decidir qué futuro quiere construir.",
    poster: "/images/gladiator-poster.jpg", backdrop: "/images/gladiator-backdrop.jpg",
    status: "coming-soon", formats: ["2D"], languages: ["Subtitulada"],
    tagline: "El eco de una leyenda.\nUn nuevo destino.",
  },
];

export const showingMovies = movies.filter((movie) => movie.status === "showing");
export const upcomingMovies = movies.filter((movie) => movie.status === "coming-soon");
export const getMovie = (id: string) => movies.find((movie) => movie.id === id);
