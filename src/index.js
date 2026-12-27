const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/";

const catalogos = [
  ["series","top-series","Top 10 Series semanales"],
  ["movie","top-peliculas","Top 10 Películas semanales"],
  ["movie","actores-populares","Actores populares"],
  ["series","directores-populares","Directores populares"],
  ["series","anime","Anime"],
  ["movie","anime-peliculas","Películas de anime"],
  ["series","documentales-series","Documentales"],
  ["series","mejores-series","Mejores series"],
  ["movie","mejores-peliculas","Mejores películas"],
  ["series","mejor-anime","Mejor anime"],
  ["movie","mejores-documentales","Mejores documentales"],
  ["series","series-nuevas","Series nuevas"],
  ["movie","peliculas-nuevas","Películas nuevas"],
  ["series","proximamente-series","Próximamente"],
  ["movie","proximamente-peliculas","Próximamente películas"],
  ["movie","accion","Acción"],
  ["movie","ciencia-ficcion","Ciencia ficción"],
  ["movie","suspense","Suspense"],
  ["movie","terror","Terror"],
  ["series","drama","Drama"],
  ["series","comedia","Comedia"],
  ["series","fantasia","Fantasía"],
  ["series","misterio","Misterio"],
  ["movie","netflix","Netflix"],
  ["series","netflix-series","Netflix Series"],
  ["movie","hbo","HBO Max"],
  ["series","hbo-series","HBO Max Series"],
  ["movie","disney","Disney+"],
  ["series","disney-series","Disney+ Series"],
  ["movie","prime","Prime Video"],
  ["series","prime-series","Prime Video Series"],
  ["movie","apple","Apple TV+"],
  ["series","apple-series","Apple TV+ Series"],
  ["movie","filmin","Filmin"],
  ["series","filmin-series","Filmin Series"],
  ["movie","movistar","Movistar Plus+"],
  ["series","movistar-series","Movistar Plus+ Series"],
  ["movie","skyshowtime","SkyShowtime"],
  ["series","skyshowtime-series","SkyShowtime Series"],
  ["series","crunchyroll","Crunchyroll"],
  ["movie","crunchyroll-peliculas","Crunchyroll Películas"]
];

const genres = {
  accion: 28,
  "ciencia-ficcion": 878,
  suspense: 53,
  terror: 27,
  drama: 18,
  comedia: 35,
  fantasia: 14,
  misterio: 9648
};

const providers = {
  netflix: 8,
  hbo: 1899,
  disney: 337,
  prime: 119,
  apple: 350,
  filmin: 63,
  movistar: 149,
  skyshowtime: 1773,
  crunchyroll: 283
};

const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=300"
};

const genreNames = {
  28: "Acción",
  12: "Aventura",
  16: "Animación",
  18: "Drama",
  27: "Terror",
  35: "Comedia",
  36: "Historia",
  37: "Western",
  53: "Suspense",
  80: "Crimen",
  878: "Ciencia ficción",
  9648: "Misterio",
  14: "Fantasía",
  99: "Documental",
  10749: "Romance",
  10751: "Familia",
  10752: "Bélica",
  10759: "Acción y aventura",
  10765: "Ciencia ficción y fantasía",
  10766: "Telenovela",
  10768: "Guerra y política",
  10762: "Infantil",
  10763: "Noticias",
  10764: "Reality",
  10767: "Talk show"
};

// Directores destacados.
const DIRECTORES_DESTACADOS = [
  "Christopher Nolan", "Steven Spielberg", "Quentin Tarantino",
  "Martin Scorsese", "Denis Villeneuve", "James Cameron",
  "David Fincher", "Ridley Scott", "Peter Jackson",
  "Guillermo del Toro", "Wes Anderson", "Bong Joon-ho",
  "Hayao Miyazaki", "Alfonso Cuarón", "Alejandro González Iñárritu",
  "Francis Ford Coppola", "George Lucas", "Tim Burton",
  "Robert Zemeckis", "Greta Gerwig", "Jordan Peele",
  "Sofia Coppola", "David Lynch", "Michael Mann",
  "Stanley Kubrick", "Akira Kurosawa", "Alfred Hitchcock",
  "Sergio Leone", "Billy Wilder", "John Ford",
  "Orson Welles", "Ingmar Bergman", "Federico Fellini",
  "Andrei Tarkovsky", "François Truffaut", "Jean-Luc Godard",
  "David Lean", "Sidney Lumet", "John Carpenter",
  "Brian De Palma", "Paul Verhoeven", "Terry Gilliam",
  "Oliver Stone", "Ron Howard", "Spike Lee",
  "Richard Linklater", "Paul Thomas Anderson", "Sam Mendes",
  "Danny Boyle", "Guy Ritchie", "Edgar Wright",
  "Darren Aronofsky", "David Cronenberg", "Lars von Trier",
  "Park Chan-wook", "Kim Jee-woon", "Hirokazu Kore-eda",
  "Takashi Miike", "Makoto Shinkai", "Isao Takahata",
  "Satoshi Kon", "Rian Johnson", "J.J. Abrams",
  "James Gunn", "Ryan Coogler", "Taika Waititi",
  "Patty Jenkins", "Kathryn Bigelow", "Chloé Zhao",
  "Emerald Fennell", "Ava DuVernay", "Wes Craven",
  "Rob Reiner", "John Woo", "Luc Besson",
  "Jean-Pierre Jeunet", "Michel Gondry", "Yorgos Lanthimos",
  "Ruben Östlund", "Joachim Trier", "Todd Phillips",
  "Baz Luhrmann", "Cameron Crowe", "George Miller",
  "Zack Snyder", "Matthew Vaughn", "Fede Álvarez",
  "Neill Blomkamp", "Robert Eggers", "Ari Aster",
  "Brady Corbet", "Sean Baker", "Richard Donner",
  "William Friedkin", "Frank Darabont", "Barry Jenkins"
];

// Actores destacados.
const ACTORES_DESTACADOS = [
  "Brad Pitt", "Leonardo DiCaprio", "Johnny Depp", "Tom Cruise",
  "Robert Downey Jr.", "Al Pacino", "Robert De Niro",
  "Anthony Hopkins", "Jack Nicholson", "Clint Eastwood",
  "Denzel Washington", "Morgan Freeman", "Tom Hanks",
  "George Clooney", "Christian Bale", "Matt Damon",
  "Keanu Reeves", "Harrison Ford", "Samuel L. Jackson",
  "Nicolas Cage", "Joaquin Phoenix", "Russell Crowe",
  "Will Smith", "Edward Norton", "Benedict Cumberbatch",
  "Cillian Murphy", "Mads Mikkelsen", "Javier Bardem",
  "Antonio Banderas", "Penelope Cruz", "Ryan Gosling",
  "Ryan Reynolds", "Jake Gyllenhaal", "Tom Hardy",
  "Hugh Jackman", "Michael Fassbender", "Florence Pugh",
  "Anya Taylor-Joy", "Margot Robbie", "Zendaya",
  "Timothee Chalamet", "Scarlett Johansson", "Jennifer Lawrence",
  "Emma Stone", "Natalie Portman", "Anne Hathaway",
  "Charlize Theron", "Nicole Kidman", "Cate Blanchett",
  "Meryl Streep", "Angelina Jolie", "Julia Roberts",
  "Sandra Bullock", "Michelle Yeoh", "Jackie Chan",
  "Jet Li", "Donnie Yen", "Tony Leung Chiu-wai",
  "Song Kang-ho", "Hiroyuki Sanada", "Gael Garcia Bernal",
  "Pedro Pascal", "Oscar Isaac", "Jason Statham",
  "Idris Elba", "Michael Keaton", "Gary Oldman",
  "Willem Dafoe", "Jude Law", "Ethan Hawke",
  "Benicio del Toro", "Christoph Waltz", "Viggo Mortensen",
  "Sean Penn", "Jeff Bridges", "Kurt Russell",
  "Mel Gibson", "Bruce Willis", "Sylvester Stallone",
  "Arnold Schwarzenegger", "James Stewart", "Marlon Brando",
  "Humphrey Bogart", "Gregory Peck", "Paul Newman",
  "Robert Redford", "Dustin Hoffman", "Gene Hackman",
  "Sean Connery", "Michael Caine", "Christopher Lee",
  "Peter O'Toole", "Anthony Quinn", "Kirk Douglas",
  "James Dean", "Steve McQueen", "Richard Burton",
  "Laurence Olivier", "Gary Cooper", "Spencer Tracy",
  "Christian Slater", "Mark Ruffalo", "Jeremy Renner",
  "Paul Rudd", "Chris Evans", "Chris Hemsworth",
  "Chris Pratt", "Mark Wahlberg", "Michael B. Jordan",
  "Mahershala Ali", "Adam Driver", "Andrew Garfield",
  "Robert Pattinson", "Daniel Craig", "Ewan McGregor",
  "Colin Farrell", "Brendan Fraser", "Hugh Grant",
  "Jim Carrey", "Ben Stiller", "Steve Carell",
  "Eddie Murphy", "Jamie Foxx", "Forest Whitaker",
  "Don Cheadle", "Jeffrey Wright", "Paul Dano",
  "Jesse Plemons", "Barry Keoghan", "Austin Butler",
  "Jeremy Allen White", "Dev Patel", "Riz Ahmed",
  "Daniel Kaluuya", "Lakeith Stanfield", "Simu Liu",
  "Chow Yun-fat", "Takeshi Kitano", "Emily Blunt",
  "Jessica Chastain", "Amy Adams", "Saoirse Ronan",
  "Rooney Mara", "Carey Mulligan", "Rachel Weisz",
  "Emily Watson", "Olivia Colman", "Tilda Swinton",
  "Rebecca Ferguson", "Alicia Vikander", "Brie Larson",
  "Lupita Nyong'o", "Viola Davis", "Regina King",
  "Octavia Spencer", "Angela Bassett", "Jamie Lee Curtis",
  "Sigourney Weaver", "Jodie Foster", "Demi Moore",
  "Uma Thurman", "Drew Barrymore", "Cameron Diaz",
  "Reese Witherspoon", "Kirsten Dunst", "Kristen Stewart",
  "Natalie Dormer", "Gugu Mbatha-Raw", "Sandra Oh",
  "Michelle Williams", "Toni Collette", "Monica Bellucci",
  "Eva Green", "Salma Hayek", "Dakota Johnson",
  "Rachel McAdams", "Keira Knightley", "Mila Kunis",
  "Amanda Seyfried", "Elle Fanning", "Dakota Fanning",
  "Jennifer Connelly", "Marion Cotillard", "Juliette Binoche",
  "Isabelle Huppert", "Penelope Ann Miller", "Zoe Saldana",
  "Michelle Pfeiffer", "Glenn Close", "Helen Mirren",
  "Frances McDormand", "Jessica Lange", "Diane Keaton",
  "Sharon Stone", "Meg Ryan", "Halle Berry",
  "Thandiwe Newton", "Zazie Beetz", "Anya Chalotra",
  "Jenna Ortega", "Sydney Sweeney", "Rachel Zegler",
  "Mia Goth", "Cailee Spaeny", "Greta Lee",
  "Stephanie Hsu", "Hong Chau", "Ayo Edebiri",
  "Kerry Washington", "Taraji P. Henson", "Maggie Smith",
  "Judi Dench", "Vanessa Redgrave", "Catherine Deneuve",
  "Charlotte Rampling", "Bette Davis", "Audrey Hepburn",
  "Marilyn Monroe", "Vivien Leigh", "Grace Kelly",
  "Rita Moreno", "Rami Malek", "Jared Leto",
  "Jesse Eisenberg", "Miles Teller", "Taron Egerton",
  "Nicholas Hoult", "Aaron Taylor-Johnson", "Charlie Hunnam",
  "Kit Harington", "Richard Madden", "Tom Hiddleston",
  "Bobby Cannavale", "Giancarlo Esposito", "Ben Kingsley",
  "John Malkovich", "Tim Roth", "Steve Buscemi",
  "John Travolta", "Patrick Stewart", "Ian McKellen",
  "Michael Douglas", "Kevin Costner", "Kevin Bacon",
  "Dennis Quaid", "Woody Harrelson", "Sam Neill",
  "Liam Neeson", "Pierce Brosnan", "Brendan Gleeson",
  "Ciarán Hinds", "Stellan Skarsgård", "Alexander Skarsgård",
  "Bill Skarsgård", "Joel Edgerton", "Guy Pearce",
  "Eric Bana", "Russell Tovey", "J.K. Simmons",
  "Bryan Cranston", "Aaron Paul", "Bob Odenkirk",
  "Jason Momoa", "Dave Bautista", "Vin Diesel",
  "Dwayne Johnson", "Michael Cera", "Donald Glover",
  "LaKeith Stanfield", "Steven Yeun", "John Cho",
  "Daniel Dae Kim", "Ken Watanabe", "Ryo Yoshizawa",
  "Mackenyu", "Tony Jaa", "Iko Uwais",
  "Shah Rukh Khan", "Irrfan Khan", "Aamir Khan",
  "Dev Anand", "Anupam Kher"
];

// TMDB con registro detallado de errores.
async function tmdb(path, env) {
  try {
    if (!env.TMDB_API_KEY) {
      throw new Error("TMDB_API_KEY no está configurada.");
    }

    const url = new URL(BASE + path);
    url.searchParams.set("api_key", env.TMDB_API_KEY);
    url.searchParams.set("language", "es-ES");

    const response = await fetch(url);

    if (!response.ok) {
      const body = await response.text();
      throw new Error(
        "TMDB HTTP " + response.status + ": " + body.slice(0, 500)
      );
    }

    return await response.json();
  } catch (error) {
    console.error(
      "ERROR REAL TMDB:",
      error.stack || error.message || error
    );
    throw error;
  }
}

function image(path, size = "w500") {
  return path ? IMG + size + path : null;
}

function formatMovie(item, type) {
  const title = item.title || item.name || "";
  const date = item.release_date || item.first_air_date || "";

  return {
    id: `tmdb:${item.id}`,
    type,
    name: title,
    poster: image(item.poster_path),
    background: image(item.backdrop_path, "w1280"),
    posterShape: "poster",
    description: item.overview || "",
    releaseInfo: date.slice(0, 4),
    genres: (item.genre_ids || []).map(
      id => genreNames[id] || String(id)
    ),
    imdbRating: item.vote_average
      ? item.vote_average.toFixed(1)
      : undefined
  };
}

function normalizeName(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

async function searchDirector(name, env) {
  const data = await tmdb(
    `/search/person?query=${encodeURIComponent(name)}&page=1`,
    env
  );

  const normalized = normalizeName(name);

  return (data.results || []).find(person =>
    normalizeName(person.name) === normalized &&
    person.profile_path
  ) || null;
}

// CATÁLOGO DE ACTORES Y DIRECTORES.
async function popularPeople(department, type, env, page) {
  const people = [];
  const usedIds = new Set();

  const start = (page - 1) * 20;
  const batchNames = department === "Acting"
    ? ACTORES_DESTACADOS.slice(start, start + 20)
    : DIRECTORES_DESTACADOS.slice(start, start + 20);

  const featuredResults = await Promise.all(
    batchNames.map(name =>
      searchDirector(name, env).catch(error => {
        console.error(
          "Error buscando " +
          (department === "Acting" ? "actor " : "director ") +
          name,
          error
        );
        return null;
      })
    )
  );

  for (const person of featuredResults) {
    if (!person || usedIds.has(person.id)) continue;
    usedIds.add(person.id);
    people.push(person);
  }

  if (department === "Acting" && people.length < 20) {
    try {
      const data = await tmdb(`/person/popular?page=${page}`, env);

      for (const person of data.results || []) {
        if (
          person.known_for_department !== "Acting" ||
          !person.profile_path ||
          usedIds.has(person.id)
        ) continue;

        usedIds.add(person.id);
        people.push(person);
        if (people.length >= 20) break;
      }
    } catch (error) {
      console.error("Error completando actores populares", error);
    }
  }

  return people.slice(0, 20).map(person => {
    const knownFor = (person.known_for || [])
      .slice(0, 3)
      .map(item => item.title || item.name)
      .filter(Boolean);

    const description = knownFor.length
      ? `Popularidad: ${Math.round(person.popularity || 0)}. Conocido por: ${knownFor.join(", ")}`
      : `Popularidad: ${Math.round(person.popularity || 0)}.`;

    return {
      id: `person:${person.id}`,
      type,
      name: person.name,
      poster: image(person.profile_path),
      background: null,
      posterShape: "poster",
      description,
      genres: [department]
    };
  });
}

// TIEMPO DE CACHÉ POR CATÁLOGO.
function catalogCacheTTL(id) {
  // Rankings semanales: 12 horas.
  if (id === "top-series" || id === "top-peliculas") {
    return 12 * 60 * 60;
  }

  // Plataformas: 6 horas de caché interna.
  const platformIds = [
    "netflix", "netflix-series",
    "hbo", "hbo-series",
    "disney", "disney-series",
    "prime", "prime-series",
    "apple", "apple-series",
    "filmin", "filmin-series",
    "movistar", "movistar-series",
    "skyshowtime", "skyshowtime-series",
    "crunchyroll", "crunchyroll-peliculas"
  ];

  if (platformIds.includes(id)) {
    return 6 * 60 * 60;
  }

  // Anime: 24 horas.
  if (
    id === "anime" ||
    id === "anime-peliculas" ||
    id === "mejor-anime"
  ) {
    return 24 * 60 * 60;
  }

  // Resto de catálogos: 48 horas.
  return 48 * 60 * 60;
}

// CATÁLOGOS, PLATAFORMAS Y FILTROS.
async function discover(type, id, env, page) {
  const media = type === "movie" ? "movie" : "tv";
  const p = Math.min(page, 500);
  const isMovie = media === "movie";

  const params = new URLSearchParams();

  params.set("page", String(p));
  params.set("sort_by", "popularity.desc");
  params.set("include_adult", "false");
  params.set("watch_region", "ES");

  if (id === "series-populares" || id === "peliculas-populares") {
    params.set("vote_count.gte", "20");
  }

  if (id === "mejores-series" || id === "mejores-peliculas") {
    params.set("sort_by", "vote_average.desc");
    params.set("vote_count.gte", "100");
  }

  if (id === "series-nuevas" || id === "peliculas-nuevas") {
    params.set(
      "sort_by",
      isMovie ? "primary_release_date.desc" : "first_air_date.desc"
    );
    params.set("vote_count.gte", "5");

    if (isMovie) {
      params.set("primary_release_date.gte", "2020-01-01");
    } else {
      params.set("first_air_date.gte", "2020-01-01");
    }
  }

  if (id.startsWith("proximamente")) {
    params.set(
      "sort_by",
      isMovie ? "primary_release_date.asc" : "first_air_date.asc"
    );

    const today = new Date().toISOString().slice(0, 10);

    if (isMovie) {
      params.set("with_release_type", "3|4");
      params.set("primary_release_date.gte", today);
    } else {
      params.set("first_air_date.gte", today);
    }
  }

  if (genres[id]) {
    params.set("with_genres", String(genres[id]));
  }

  if (
    id === "anime" ||
    id === "anime-peliculas" ||
    id === "mejor-anime" ||
    id === "crunchyroll" ||
    id === "crunchyroll-peliculas"
  ) {
    params.set("with_genres", "16");
    params.set("with_original_language", "ja");
  }

  if (
    id === "documentales-series" ||
    id === "mejores-documentales"
  ) {
    params.set("with_genres", "99");
  }

  const providerKey = id
    .replace("-series", "")
    .replace("-peliculas", "");

  if (
    providers[providerKey] &&
    !["anime", "anime-peliculas", "mejor-anime"].includes(id)
  ) {
    params.set(
      "with_watch_providers",
      String(providers[providerKey])
    );

    params.set("with_watch_monetization_types", "flatrate");

    // PLATAFORMAS: ordenar por fecha de estreno original.
    // Películas: fecha de estreno en cines.
    // Series: fecha de primera emisión.
    // Los títulos más recientes aparecen primero.
    params.set(
      "sort_by",
      isMovie
        ? "primary_release_date.desc"
        : "first_air_date.desc"
    );
  }

  const data = await tmdb(
    `/discover/${media}?${params.toString()}`,
    env
  );

  return (data.results || []).map(item =>
    formatMovie(item, type)
  );
}

function yearsAgo(years) {
  const date = new Date();
  date.setUTCFullYear(date.getUTCFullYear() - years);
  return date.toISOString().slice(0, 10);
}

function rankingLevels(type) {
  if (type === "series") {
    return [
      { years: 5, votes: 300, rating: 6.5 },
      { years: 7, votes: 150, rating: 6.2 },
      { years: 10, votes: 50, rating: 6.0 },
      { years: 15, votes: 20, rating: 5.5 },
      { years: 25, votes: 5, rating: 5.0 }
    ];
  }

  return [
    { years: 3, votes: 500, rating: 6.5 },
    { years: 5, votes: 250, rating: 6.2 },
    { years: 8, votes: 100, rating: 6.0 },
    { years: 12, votes: 30, rating: 5.5 },
    { years: 20, votes: 5, rating: 5.0 }
  ];
}

function isReleased(item, type, today) {
  const date = type === "movie"
    ? item.release_date
    : item.first_air_date;

  return Boolean(date && date <= today);
}

// TOP 10 SEMANAL REAL BASADO EN TENDENCIAS DE TMDB.
async function weekly(type, env, origin) {
  const media = type === "movie" ? "movie" : "tv";
  const selected = [];
  const usedIds = new Set();

  for (let page = 1; page <= 2 && selected.length < 10; page++) {
    let data;

    try {
      data = await tmdb(`/trending/${media}/week?page=${page}`, env);
    } catch (error) {
      console.error(
        "Error consultando tendencias semanales " + media,
        error
      );
      if (page === 1) throw error;
      break;
    }

    for (const item of data.results || []) {
      if (selected.length >= 10) break;
      if (!item.poster_path) continue;

      const id = String(item.id);
      if (usedIds.has(id)) continue;

      usedIds.add(id);
      selected.push(item);
    }
  }

  const results = selected
    .slice(0, 10)
    .map(item => formatMovie(item, type));

  return results.map((item, index) => ({
    ...item,
    poster: item.poster
      ? `${origin}/ranked-poster?rank=${index + 1}&src=${encodeURIComponent(item.poster)}`
      : item.poster
  }));
}

// GENERADOR DE MEDALLAS GRÁFICAS SVG.
// No utiliza letras para simular círculos ni cintas.
function medalSVG(rank) {
  const number = Math.max(1, Math.min(3, Number(rank) || 1));

  const styles = {
    1: {
      main: "#F5C400",
      light: "#FFF4A6",
      dark: "#956000",
      ribbon: "#B51F32",
      ribbonDark: "#751324",
      text: "#4A3000"
    },
    2: {
      main: "#C9D2DE",
      light: "#FFFFFF",
      dark: "#667487",
      ribbon: "#28558B",
      ribbonDark: "#17375D",
      text: "#263342"
    },
    3: {
      main: "#CD7F32",
      light: "#F7C58F",
      dark: "#754019",
      ribbon: "#36704D",
      ribbonDark: "#20462F",
      text: "#FFFFFF"
    }
  };

  const medal = styles[number];

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg"
       width="140"
       height="160"
       viewBox="0 0 140 160">

    <defs>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${medal.light}"/>
        <stop offset="35%" stop-color="${medal.main}"/>
        <stop offset="70%" stop-color="${medal.dark}"/>
        <stop offset="100%" stop-color="${medal.main}"/>
      </linearGradient>

      <linearGradient id="ribbon" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stop-color="${medal.ribbon}"/>
        <stop offset="100%" stop-color="${medal.ribbonDark}"/>
      </linearGradient>

      <radialGradient id="center" cx="35%" cy="25%" r="80%">
        <stop offset="0%" stop-color="${medal.light}"/>
        <stop offset="55%" stop-color="${medal.main}"/>
        <stop offset="100%" stop-color="${medal.dark}"/>
      </radialGradient>

      <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
        <feOffset dx="2" dy="3" result="offset"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.55"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <!-- Cintas de la medalla -->
    <g filter="url(#shadow)">
      <path d="M37 87 L61 91 L48 151 L27 135 L15 151 Z"
            fill="url(#ribbon)"
            stroke="${medal.ribbonDark}"
            stroke-width="2"/>

      <path d="M79 91 L103 87 L125 151 L113 135 L92 151 Z"
            fill="url(#ribbon)"
            stroke="${medal.ribbonDark}"
            stroke-width="2"/>

      <path d="M37 91 L49 94 L39 130 L30 122 Z"
            fill="${medal.ribbon}"
            opacity="0.65"/>

      <path d="M91 94 L103 91 L110 122 L101 130 Z"
            fill="${medal.ribbon}"
            opacity="0.65"/>
    </g>

    <!-- Medallón exterior -->
    <g filter="url(#shadow)">
      <circle cx="70" cy="65" r="52"
              fill="${medal.dark}"
              stroke="#171717"
              stroke-width="3"/>

      <circle cx="70" cy="65" r="48"
              fill="url(#metal)"
              stroke="${medal.light}"
              stroke-width="2"/>

      <circle cx="70" cy="65" r="39"
              fill="url(#center)"
              stroke="${medal.dark}"
              stroke-width="3"/>

      <circle cx="70" cy="65" r="33"
              fill="none"
              stroke="${medal.light}"
              stroke-width="2"
              opacity="0.85"/>

      <!-- Brillo superior -->
      <path d="M43 43 C52 27 79 21 94 37"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="4"
            stroke-linecap="round"
            opacity="0.55"/>

      <!-- Número central -->
      <text x="70"
            y="86"
            text-anchor="middle"
            font-family="Arial, Helvetica, sans-serif"
            font-size="58"
            font-weight="900"
            fill="${medal.text}"
            stroke="${medal.dark}"
            stroke-width="1.5"
            paint-order="stroke">
        ${number}
      </text>
    </g>
  </svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=86400"
    }
  });
}

// PÓSTER CON MEDALLAS PARA EL TOP 3 Y NÚMEROS PARA EL RESTO.
async function rankedPoster(source, rank, origin) {
  const number = Math.max(1, Math.min(10, Number(rank) || 1));

  const fontUrl =
    "https://raw.githubusercontent.com/PolymerElements/font-roboto-local/master/fonts/roboto/Roboto-Bold.ttf";

  const draw = [];

  if (number <= 3) {
    // Medalla gráfica independiente para los puestos 1, 2 y 3.
    draw.push({
      url: `${origin}/medal.svg?rank=${number}`,
      width: 120,
      height: 140,
      fit: "contain",
      top: 5,
      left: 5
    });
  } else {
    // Del puesto 4 al 10 se mantiene el diseño numérico original.
    const size = 100;
    const offsets = [
      [-4, -4], [0, -4], [4, -4],
      [-4, 0], [4, 0],
      [-4, 4], [0, 4], [4, 4],
      [-2, -2], [2, -2], [-2, 2], [2, 2]
    ];

    for (const [dx, dy] of offsets) {
      draw.push({
        text: String(number),
        font: { url: fontUrl },
        color: "#000000",
        size,
        top: 28 + dy,
        left: 28 + dx
      });
    }

    draw.push({
      text: String(number),
      font: { url: fontUrl },
      color: "#FFFFFF",
      size,
      top: 28,
      left: 28
    });
  }

  try {
    const response = await fetch(source, {
      cf: { image: { format: "webp", draw } }
    });

    if (!response.ok) {
      const errorBody = await response.text();
      const detail =
        "Error generando póster: HTTP " +
        response.status + " - " + errorBody.slice(0, 1000);

      console.error(detail);

      return new Response(detail, {
        status: 502,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-store"
        }
      });
    }

    const outputHeaders = new Headers(response.headers);
    outputHeaders.set("Content-Type", "image/webp");
    outputHeaders.set("Access-Control-Allow-Origin", "*");
    outputHeaders.set("Cache-Control", "public, max-age=300");

    return new Response(response.body, { headers: outputHeaders });
  } catch (error) {
    const detail =
      "Excepción procesando el póster: " +
      (error?.message || String(error));

    console.error(detail);

    return new Response(detail, {
      status: 502,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store"
      }
    });
  }
}

// Ficha individual de actor o director.
async function getPersonMeta(type, personId, env) {
  const data = await tmdb(
    `/person/${personId}?append_to_response=combined_credits`,
    env
  );

  const department = data.known_for_department || "";
  const combined = data.combined_credits || {};

  let credits;

  if (department === "Directing") {
    credits = (combined.crew || []).filter(person =>
      person.department === "Directing" &&
      person.job === "Director"
    );
  } else {
    credits = combined.cast || [];
  }

  credits = credits
    .filter(item => item.poster_path)
    .sort((a, b) =>
      (b.popularity || 0) - (a.popularity || 0)
    );

  const filmography = credits.slice(0, 20).map(item => {
    const title = item.title || item.name || "Sin título";
    const date = item.release_date || item.first_air_date || "";
    const year = date.slice(0, 4);
    const role = department === "Directing"
      ? "Director"
      : item.character || "Actor";

    return `${title}${year ? ` (${year})` : ""} — ${role}`;
  });

  const biography = data.biography ||
    "No hay una biografía disponible en español.";

  const extraInfo = [
    data.birthday ? `Nacimiento: ${data.birthday}` : "",
    data.place_of_birth ? `Lugar de nacimiento: ${data.place_of_birth}` : "",
    data.deathday ? `Fallecimiento: ${data.deathday}` : ""
  ].filter(Boolean);

  const description = [
    biography,
    extraInfo.join("\n"),
    filmography.length
      ? `Filmografía destacada:\n${filmography.join("\n")}`
      : "No hay filmografía disponible."
  ].filter(Boolean).join("\n\n");

  const personCharacter = department === "Directing"
    ? "Director"
    : "Actor";

  return {
    id: `person:${data.id}`,
    type,
    name: data.name,
    poster: image(data.profile_path),
    background: image(data.profile_path, "w1280"),
    posterShape: "poster",
    description,
    releaseInfo: data.birthday ? data.birthday.slice(0, 4) : "",
    genres: [department].filter(Boolean),
    app_extras: {
      cast: [{
        name: data.name,
        character: personCharacter,
        photo: image(data.profile_path, "w185"),
        tmdbId: Number(data.id)
      }]
    }
  };
}

async function getMeta(type, id, env) {
  if (id.startsWith("person:")) {
    const personId = id.replace("person:", "");
    if (!/^\d+$/.test(personId)) return null;
    return getPersonMeta(type, personId, env);
  }

  const tmdbId = id.replace("tmdb:", "");
  if (!/^\d+$/.test(tmdbId)) return null;

  const media = type === "movie" ? "movie" : "tv";
  const data = await tmdb(
    `/${media}/${tmdbId}?append_to_response=credits,external_ids,videos`,
    env
  );

  const credits = data.credits || {};

  return {
    id: `tmdb:${data.id}`,
    type,
    name: data.title || data.name,
    poster: image(data.poster_path),
    background: image(data.backdrop_path, "w1280"),
    description: data.overview || "",
    releaseInfo: (
      data.release_date || data.first_air_date || ""
    ).slice(0, 4),
    genres: (data.genres || []).map(g => g.name),
    imdbRating: data.vote_average?.toFixed(1),
    runtime: data.runtime || data.episode_run_time?.[0],
    app_extras: {
      cast: (credits.cast || []).slice(0, 20).map(person => ({
        name: person.name,
        character: person.character,
        photo: image(person.profile_path, "w185")
      })),
      directors: (credits.crew || [])
        .filter(person => person.job === "Director")
        .map(person => ({ name: person.name })),
      writers: (credits.crew || [])
        .filter(person =>
          ["Writer", "Screenplay"].includes(person.job)
        )
        .slice(0, 10)
        .map(person => ({ name: person.name }))
    }
  };
}

// DIAGNÓSTICO GLOBAL DE LOS 41 CATÁLOGOS.
const diagnosticHTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#101522">
  <title>Diagnóstico global · Nuvio</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 20px 14px;
      background: #101522;
      color: #f3f5fa;
      font-family: Arial, sans-serif;
    }
    main {
      width: 100%;
      max-width: 900px;
      margin: 18px auto;
    }
    h1 { font-size: 25px; margin: 0 0 8px; }
    .subtitle {
      color: #aab4c8;
      line-height: 1.5;
      margin-bottom: 20px;
    }
    .summary {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 9px;
      margin: 18px 0;
    }
    .metric {
      background: #1b2435;
      border: 1px solid #303d54;
      border-radius: 12px;
      padding: 13px 8px;
      text-align: center;
    }
    .metric strong {
      display: block;
      font-size: 25px;
      margin-bottom: 5px;
    }
    .metric span { color: #aab4c8; font-size: 12px; }
    button {
      width: 100%;
      border: 0;
      border-radius: 10px;
      padding: 15px;
      background: #3978e8;
      color: white;
      font-weight: bold;
      font-size: 16px;
      cursor: pointer;
      margin: 8px 0 15px;
    }
    button:disabled { opacity: .6; cursor: wait; }
    .progress {
      height: 8px;
      background: #293448;
      border-radius: 20px;
      overflow: hidden;
      margin-bottom: 14px;
    }
    .progressBar {
      height: 100%;
      width: 0%;
      background: #3978e8;
      transition: width .2s;
    }
    .groupTitle {
      color: #aab4c8;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: .7px;
      text-transform: uppercase;
      margin: 22px 2px 9px;
    }
    .item {
      background: #1b2435;
      border: 1px solid #303d54;
      border-radius: 11px;
      padding: 13px;
      margin-bottom: 9px;
    }
    .itemTop {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 9px;
    }
    .name { font-size: 14px; font-weight: bold; }
    .pill {
      border-radius: 7px;
      padding: 5px 8px;
      font-size: 11px;
      font-weight: bold;
      white-space: nowrap;
    }
    .ok { background: #164b38; color: #8af0bd; }
    .bad { background: #642c35; color: #ffaaaa; }
    .warn { background: #65431b; color: #ffd18a; }
    .neutral { background: #344052; color: #d6deed; }
    .details {
      color: #c1cada;
      font-size: 12px;
      line-height: 1.7;
      overflow-wrap: anywhere;
    }
    .details b { color: #f3f5fa; font-weight: normal; }
    .message {
      background: #1b2435;
      border: 1px solid #303d54;
      border-radius: 12px;
      padding: 15px;
      line-height: 1.6;
      font-size: 14px;
      margin: 15px 0;
    }
    .footer {
      color: #8995aa;
      font-size: 12px;
      line-height: 1.6;
      margin-top: 20px;
    }
    @media (max-width: 430px) {
      .metric strong { font-size: 21px; }
      .metric span { font-size: 11px; }
    }
  </style>
</head>
<body>
  <main>
    <h1>Diagnóstico global de Nuvio</h1>
    <p class="subtitle">
      Comprobación completa de los 41 catálogos de Nuvio Catálogos Definitivos.
      Se realizan dos peticiones consecutivas por catálogo para comprobar
      respuesta, contenido y almacenamiento en caché.
    </p>

    <button id="runButton" onclick="runDiagnostic()">
      Ejecutar diagnóstico completo
    </button>

    <div class="summary">
      <div class="metric">
        <strong id="total">41</strong>
        <span>Catálogos</span>
      </div>
      <div class="metric">
        <strong id="working">—</strong>
        <span>Funcionan</span>
      </div>
      <div class="metric">
        <strong id="failed">—</strong>
        <span>Con errores</span>
      </div>
    </div>

    <div class="summary">
      <div class="metric">
        <strong id="hits">—</strong>
        <span>HIT segunda petición</span>
      </div>
      <div class="metric">
        <strong id="misses">—</strong>
        <span>MISS primera petición</span>
      </div>
      <div class="metric">
        <strong id="titles">—</strong>
        <span>Títulos recibidos</span>
      </div>
    </div>

    <div class="progress">
      <div id="progressBar" class="progressBar"></div>
    </div>

    <div id="progressText" class="details">
      Preparado para comprobar los catálogos.
    </div>

    <div id="result" class="message">
      Pulsa el botón para comenzar. Se comprobarán todos los catálogos,
      incluidos los de películas y series de cada plataforma.
    </div>

    <div id="catalogResults"></div>

    <p class="footer">
      La prueba consulta las rutas reales de los catálogos. No borra la caché
      ni modifica los datos. HIT indica que se ha servido una respuesta
      almacenada; MISS indica que se ha generado una respuesta nueva.
      Cloudflare puede utilizar centros de datos distintos, por lo que un
      MISS repetido no demuestra por sí solo un fallo de la API de TMDB.
      Los tiempos incluyen la respuesta HTTP y la lectura del JSON.
    </p>
  </main>

  <script>
    const catalogs = ${JSON.stringify(catalogos)};
    const resultsContainer = document.getElementById("catalogResults");

    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);
    }

    function groupName(type, id) {
      if (id.startsWith("top-")) return "Rankings semanales";
      if (id.includes("populares")) return "Actores y directores";
      if (id.includes("anime") || id.includes("crunchyroll")) return "Anime";
      if (
        ["netflix", "hbo", "disney", "prime", "apple",
         "filmin", "movistar", "skyshowtime"].some(key =>
          id === key || id === key + "-series"
        )
      ) return "Plataformas de streaming";

      return "Catálogos generales";
    }

    function endpoint(type, id) {
      return "/catalog/" + type + "/" + id + ".json";
    }

    async function testCatalog(catalog) {
      const [type, id, name] = catalog;

      async function request() {
        const start = performance.now();

        const response = await fetch(endpoint(type, id), {
          method: "GET",
          cache: "no-store"
        });

        const elapsed = Math.round(performance.now() - start);
        const cache = response.headers.get("X-Catalog-Cache") || "No disponible";
        const ttl = Number(response.headers.get("X-Catalog-Cache-TTL") || 0);

        let data;

        try {
          data = await response.json();
        } catch {
          throw new Error(
            "Respuesta no válida en formato JSON (HTTP " +
            response.status + ")"
          );
        }

        if (!response.ok) {
          throw new Error(
            "HTTP " + response.status + ": " +
            (data.error || data.message || "Error del servidor")
          );
        }

        if (!Array.isArray(data.metas)) {
          throw new Error("La respuesta no contiene un array metas");
        }

        return {
          status: response.status,
          cache,
          ttl,
          count: data.metas.length,
          elapsed
        };
      }

      try {
        const first = await request();
        const second = await request();

        return {
          type,
          id,
          name,
          ok: true,
          first,
          second,
          count: second.count,
          cacheOK: second.cache === "HIT",
          cacheText: first.cache + " → " + second.cache
        };
      } catch (error) {
        return {
          type,
          id,
          name,
          ok: false,
          error: error.message || String(error)
        };
      }
    }

    function renderResult(item) {
      const status = item.ok
        ? '<span class="pill ok">FUNCIONA</span>'
        : '<span class="pill bad">ERROR</span>';

      let details;

      if (item.ok) {
        const ttlHours = item.second.ttl
          ? (item.second.ttl / 3600) + " h"
          : "No informado";

        const cacheClass = item.cacheOK ? "ok" : "warn";

        details =
          '<div class="details">' +
          '<b>HTTP:</b> ' + item.first.status + ' / ' + item.second.status +
          '<br><b>Títulos:</b> ' + item.count +
          '<br><b>Caché:</b> <span class="pill ' + cacheClass + '">' +
          escapeHTML(item.cacheText) + '</span>' +
          '<br><b>TTL:</b> ' + escapeHTML(ttlHours) +
          '<br><b>Tiempo:</b> ' + item.first.elapsed + ' ms / ' +
          item.second.elapsed + ' ms' +
          '</div>';
      } else {
        details =
          '<div class="details" style="color:#ffaaaa">' +
          escapeHTML(item.error) +
          '</div>';
      }

      return (
        '<div class="item">' +
          '<div class="itemTop">' +
            '<span class="name">' + escapeHTML(item.name) + '</span>' +
            status +
          '</div>' +
          details +
        '</div>'
      );
    }

    function renderAll(results) {
      const groups = [
        "Rankings semanales",
        "Actores y directores",
        "Anime",
        "Plataformas de streaming",
        "Catálogos generales"
      ];

      let html = "";

      for (const group of groups) {
        const items = results.filter(item =>
          groupName(item.type, item.id) === group
        );

        if (!items.length) continue;

        html += '<div class="groupTitle">' +
          escapeHTML(group) + ' (' + items.length + ')</div>';

        html += items.map(renderResult).join("");
      }

      resultsContainer.innerHTML = html;
    }

    async function runDiagnostic() {
      const button = document.getElementById("runButton");
      const resultBox = document.getElementById("result");
      const progressBar = document.getElementById("progressBar");
      const progressText = document.getElementById("progressText");

      button.disabled = true;
      button.textContent = "Diagnóstico en curso...";
      resultBox.textContent = "Comprobando los 41 catálogos. No cierres esta página.";
      resultsContainer.innerHTML = "";

      document.getElementById("working").textContent = "0";
      document.getElementById("failed").textContent = "0";
      document.getElementById("hits").textContent = "0";
      document.getElementById("misses").textContent = "0";
      document.getElementById("titles").textContent = "0";

      const results = [];
      let completed = 0;
      const batchSize = 4;

      for (let i = 0; i < catalogs.length; i += batchSize) {
        const batch = catalogs.slice(i, i + batchSize);

        const batchResults = await Promise.all(
          batch.map(catalog => testCatalog(catalog))
        );

        results.push(...batchResults);
        completed += batchResults.length;

        const percentage = Math.round(
          completed / catalogs.length * 100
        );

        progressBar.style.width = percentage + "%";
        progressText.textContent =
          "Comprobados " + completed + " de " +
          catalogs.length + " catálogos (" + percentage + "%)";

        renderAll(results);

        const working = results.filter(item => item.ok).length;
        const failed = results.filter(item => !item.ok).length;
        const hits = results.filter(item =>
          item.ok && item.second.cache === "HIT"
        ).length;
        const misses = results.filter(item =>
          item.ok && item.first.cache === "MISS"
        ).length;
        const titles = results.reduce(
          (sum, item) => sum + (item.count || 0), 0
        );

        document.getElementById("working").textContent = working;
        document.getElementById("failed").textContent = failed;
        document.getElementById("hits").textContent = hits;
        document.getElementById("misses").textContent = misses;
        document.getElementById("titles").textContent = titles;
      }

      const working = results.filter(item => item.ok).length;
      const failed = results.filter(item => !item.ok).length;
      const hits = results.filter(item =>
        item.ok && item.second.cache === "HIT"
      ).length;
      const cacheUnknown = results.filter(item =>
        item.ok && (
          item.first.cache === "No disponible" ||
          item.second.cache === "No disponible"
        )
      ).length;

      if (failed === 0 && hits === catalogs.length) {
        resultBox.innerHTML =
          '<strong style="color:#8af0bd">Diagnóstico completado: todo correcto.</strong><br>' +
          'Los 41 catálogos responden y la segunda petición ha devuelto HIT en todos.';
      } else if (failed === 0) {
        resultBox.innerHTML =
          '<strong style="color:#8af0bd">Los 41 catálogos responden correctamente.</strong><br>' +
          'HIT en segunda petición: ' + hits + ' de ' + catalogs.length + '. ' +
          'No se ha podido confirmar HIT en ' +
          (catalogs.length - hits) + ' catálogos. ' +
          (cacheUnknown ? 'Hay respuestas sin cabeceras de caché.' : '');
      } else {
        resultBox.innerHTML =
          '<strong style="color:#ffaaaa">Se han detectado errores.</strong><br>' +
          working + ' catálogos funcionan y ' + failed +
          ' presentan errores. Revisa los detalles de los catálogos marcados en rojo.';
      }

      button.disabled = false;
      button.textContent = "Volver a ejecutar diagnóstico";
    }

    document.getElementById("total").textContent = catalogs.length;
    runDiagnostic();
  </script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          ...headers,
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    // DIAGNÓSTICO GLOBAL DE LOS 41 CATÁLOGOS.
    if (path === "/diagnostico") {
      return new Response(diagnosticHTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-store"
        }
      });
    }

    // RUTA DE LAS MEDALLAS SVG.
    if (path === "/medal.svg") {
      const rank = url.searchParams.get("rank");

      if (!/^[1-3]$/.test(rank || "")) {
        return new Response("Posición de medalla incorrecta", {
          status: 400,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-store"
          }
        });
      }

      return medalSVG(rank);
    }

    if (path === "/ranked-poster") {
      const source = url.searchParams.get("src");
      const rank = url.searchParams.get("rank");

      if (!source || !/^([1-9]|10)$/.test(rank || "")) {
        return new Response("Parámetros incorrectos", {
          status: 400
        });
      }

      let parsedSource;

      try {
        parsedSource = new URL(source);
      } catch {
        return new Response("Imagen incorrecta", { status: 400 });
      }

      if (
        parsedSource.protocol !== "https:" ||
        parsedSource.hostname !== "image.tmdb.org"
      ) {
        return new Response("Origen de imagen no permitido", {
          status: 400
        });
      }

      return rankedPoster(source, rank, url.origin);
    }

    if (path === "/health") {
      return Response.json({
        estado: "correcto",
        addon: "Nuvio Catálogos Definitivos",
        version: "2.1.9",
        catalogos: catalogos.length,
        tmdb: Boolean(env.TMDB_API_KEY),
        fuente: "TMDB"
      }, {
        headers: {
          ...headers,
          "Cache-Control": "no-store"
        }
      });
    }

    if (path === "/manifest.json") {
      return Response.json({
        id: "com.fran.nuvio.catalogos",
        version: "2.1.9",
        name: "Nuvio Catálogos Definitivos",
        description: "Películas, series, anime, documentales, actores y directores",
        types: ["movie", "series"],
        resources: ["catalog", "meta"],
        catalogs: catalogos.map(([type, id, name]) => ({
          type,
          id,
          name,
          pageSize: id.startsWith("top-") ? 10 : 20,
          extra: id.startsWith("top-")
            ? []
            : [{ name: "skip", isRequired: false }],
          ...(
            id === "actores-populares" ||
            id === "directores-populares" ||
            id === "hbo" ||
            id === "hbo-series"
              ? { showInHome: true }
              : {}
          )
        }))
      }, {
        headers: {
          ...headers,
          "Cache-Control": "no-store"
        }
      });
    }

    if (!env.TMDB_API_KEY) {
      return Response.json({
        error: "Falta la clave API de TMDB",
        tmdb: false
      }, {
        status: 500,
        headers
      });
    }

    const catalogMatch = path.match(
      /^\/catalog\/(movie|series)\/([^/]+?)(?:\/(.+))?\.json$/
    );

    if (catalogMatch) {
      const [, type, id, extraPath] = catalogMatch;

      const config = catalogos.find(
        item => item[0] === type && item[1] === id
      );

      if (!config) {
        return Response.json({ metas: [] }, { headers });
      }

      const pathExtras = new URLSearchParams(extraPath || "");
      const skipValue =
        pathExtras.get("skip") ??
        url.searchParams.get("skip") ??
        "0";

      const skip = Math.max(
        0,
        Number.parseInt(skipValue, 10) || 0
      );

      const page = Math.floor(skip / 20) + 1;
      const ttl = catalogCacheTTL(id);

      const cache = typeof caches !== "undefined"
        ? caches.default
        : null;

      // VERSIONADO DE CACHÉ.
      // Los Top 10 mantienen su caché independiente.
      // Las plataformas utilizan una nueva clave de caché.
      const platformIds = [
        "netflix", "netflix-series",
        "hbo", "hbo-series",
        "disney", "disney-series",
        "prime", "prime-series",
        "apple", "apple-series",
        "filmin", "filmin-series",
        "movistar", "movistar-series",
        "skyshowtime", "skyshowtime-series",
        "crunchyroll", "crunchyroll-peliculas"
      ];

      const isPlatform = platformIds.includes(id);

      let cacheVersion = "";

      if (id === "top-series" || id === "top-peliculas") {
        cacheVersion = "weekly-trending-v1";
      } else if (isPlatform) {
        cacheVersion = "platform-release-date-v3";
      }

      const cacheUrl = new URL(
        `/__nuvio_cache/${type}/${id}/${page}${cacheVersion ? "/" + cacheVersion : ""}`,
        url.origin
      );

      const cacheKey = new Request(cacheUrl.toString(), {
        method: "GET"
      });

      let cachedResponse = null;

      if (cache) {
        try {
          cachedResponse = await cache.match(cacheKey);
        } catch (error) {
          console.error(
            "Error consultando la caché del catálogo " + id,
            error
          );
        }
      }

      if (cachedResponse) {
        const hitHeaders = new Headers(cachedResponse.headers);
        hitHeaders.set("X-Catalog-Cache", "HIT");
        hitHeaders.set("X-Catalog-Cache-TTL", String(ttl));

        // NUVIO recibe 5 minutos en plataformas.
        // La respuesta almacenada internamente conserva sus 6 horas.
        if (isPlatform) {
          hitHeaders.set("Cache-Control", "public, max-age=300");
        }

        return new Response(cachedResponse.body, {
          status: cachedResponse.status,
          statusText: cachedResponse.statusText,
          headers: hitHeaders
        });
      }

      let metas;

      if (id === "top-series" || id === "top-peliculas") {
        metas = await weekly(type, env, url.origin);
      } else if (id === "actores-populares") {
        metas = await popularPeople("Acting", type, env, page);
      } else if (id === "directores-populares") {
        metas = await popularPeople("Directing", type, env, page);
      } else {
        metas = await discover(type, id, env, page);
      }

      // Esta respuesta se guarda en la caché interna de Cloudflare.
      // Para las plataformas mantiene un TTL de 6 horas.
      const response = Response.json({
        metas: metas.slice(0, id.startsWith("top-") ? 10 : 20)
      }, {
        headers: {
          ...headers,
          "Cache-Control": `public, max-age=${ttl}`,
          "X-Catalog-Cache-TTL": String(ttl)
        }
      });

      if (cache) {
        try {
          await cache.put(cacheKey, response.clone());
        } catch (error) {
          console.error(
            "Error guardando la caché del catálogo " + id,
            error
          );
        }
      }

      // La respuesta enviada a Nuvio tiene una duración de 5 minutos
      // en plataformas, sin reducir el TTL interno de Cloudflare.
      const missHeaders = new Headers(response.headers);
      missHeaders.set("X-Catalog-Cache", "MISS");
      missHeaders.set("X-Catalog-Cache-TTL", String(ttl));

      if (isPlatform) {
        missHeaders.set("Cache-Control", "public, max-age=300");
      }

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: missHeaders
      });
    }

    const metaMatch = path.match(
      /^\/meta\/(movie|series)\/(.+)\.json$/
    );

    if (metaMatch) {
      const [, type, encodedId] = metaMatch;
      const id = decodeURIComponent(encodedId);
      const meta = await getMeta(type, id, env);

      return Response.json({ meta }, { headers });
    }

    return Response.json({
      error: "No encontrado"
    }, {
      status: 404,
      headers
    });
  }
};
