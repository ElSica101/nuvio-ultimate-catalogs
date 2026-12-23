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
  "Christopher Nolan",
  "Steven Spielberg",
  "Quentin Tarantino",
  "Martin Scorsese",
  "Denis Villeneuve",
  "James Cameron",
  "David Fincher",
  "Ridley Scott",
  "Peter Jackson",
  "Guillermo del Toro",
  "Wes Anderson",
  "Bong Joon-ho",
  "Hayao Miyazaki",
  "Alfonso Cuarón",
  "Alejandro González Iñárritu",
  "Francis Ford Coppola",
  "George Lucas",
  "Tim Burton",
  "Robert Zemeckis",
  "Greta Gerwig",
  "Jordan Peele",
  "Sofia Coppola",
  "David Lynch",
  "Michael Mann",
  "Stanley Kubrick",
  "Akira Kurosawa",
  "Alfred Hitchcock",
  "Sergio Leone",
  "Billy Wilder",
  "John Ford",
  "Orson Welles",
  "Ingmar Bergman",
  "Federico Fellini",
  "Andrei Tarkovsky",
  "François Truffaut",
  "Jean-Luc Godard",
  "David Lean",
  "Sidney Lumet",
  "John Carpenter",
  "Brian De Palma",
  "Paul Verhoeven",
  "Terry Gilliam",
  "Oliver Stone",
  "Ron Howard",
  "Spike Lee",
  "Richard Linklater",
  "Paul Thomas Anderson",
  "Sam Mendes",
  "Danny Boyle",
  "Guy Ritchie",
  "Edgar Wright",
  "Darren Aronofsky",
  "David Cronenberg",
  "Lars von Trier",
  "Park Chan-wook",
  "Kim Jee-woon",
  "Hirokazu Kore-eda",
  "Takashi Miike",
  "Makoto Shinkai",
  "Isao Takahata",
  "Satoshi Kon",
  "Rian Johnson",
  "J.J. Abrams",
  "James Gunn",
  "Ryan Coogler",
  "Taika Waititi",
  "Patty Jenkins",
  "Kathryn Bigelow",
  "Chloé Zhao",
  "Emerald Fennell",
  "Ava DuVernay",
  "Wes Craven",
  "Rob Reiner",
  "John Woo",
  "Luc Besson",
  "Jean-Pierre Jeunet",
  "Michel Gondry",
  "Yorgos Lanthimos",
  "Ruben Östlund",
  "Joachim Trier",
  "Todd Phillips",
  "Baz Luhrmann",
  "Cameron Crowe",
  "George Miller",
  "Zack Snyder",
  "Matthew Vaughn",
  "Fede Álvarez",
  "Neill Blomkamp",
  "Robert Eggers",
  "Ari Aster",
  "Brady Corbet",
  "Sean Baker",
  "Richard Donner",
  "William Friedkin",
  "Frank Darabont",
  "Barry Jenkins"
];

// Actores destacados.
const ACTORES_DESTACADOS = [
  "Brad Pitt",
  "Leonardo DiCaprio",
  "Johnny Depp",
  "Tom Cruise",
  "Robert Downey Jr.",
  "Al Pacino",
  "Robert De Niro",
  "Anthony Hopkins",
  "Jack Nicholson",
  "Clint Eastwood",
  "Denzel Washington",
  "Morgan Freeman",
  "Tom Hanks",
  "George Clooney",
  "Christian Bale",
  "Matt Damon",
  "Keanu Reeves",
  "Harrison Ford",
  "Samuel L. Jackson",
  "Nicolas Cage",
  "Joaquin Phoenix",
  "Russell Crowe",
  "Will Smith",
  "Edward Norton",
  "Benedict Cumberbatch",
  "Cillian Murphy",
  "Mads Mikkelsen",
  "Javier Bardem",
  "Antonio Banderas",
  "Penelope Cruz",
  "Ryan Gosling",
  "Ryan Reynolds",
  "Jake Gyllenhaal",
  "Tom Hardy",
  "Hugh Jackman",
  "Michael Fassbender",
  "Florence Pugh",
  "Anya Taylor-Joy",
  "Margot Robbie",
  "Zendaya",
  "Timothee Chalamet",
  "Scarlett Johansson",
  "Jennifer Lawrence",
  "Emma Stone",
  "Natalie Portman",
  "Anne Hathaway",
  "Charlize Theron",
  "Nicole Kidman",
  "Cate Blanchett",
  "Meryl Streep",
  "Angelina Jolie",
  "Julia Roberts",
  "Sandra Bullock",
  "Michelle Yeoh",
  "Jackie Chan",
  "Jet Li",
  "Donnie Yen",
  "Tony Leung Chiu-wai",
  "Song Kang-ho",
  "Hiroyuki Sanada",
  "Gael Garcia Bernal",
  "Pedro Pascal",
  "Oscar Isaac",
  "Jason Statham",
  "Idris Elba",
  "Michael Keaton",
  "Gary Oldman",
  "Willem Dafoe",
  "Jude Law",
  "Ethan Hawke",
  "Benicio del Toro",
  "Christoph Waltz",
  "Viggo Mortensen",
  "Sean Penn",
  "Jeff Bridges",
  "Kurt Russell",
  "Mel Gibson",
  "Bruce Willis",
  "Sylvester Stallone",
  "Arnold Schwarzenegger",
  "James Stewart",
  "Marlon Brando",
  "Humphrey Bogart",
  "Gregory Peck",
  "Paul Newman",
  "Robert Redford",
  "Dustin Hoffman",
  "Gene Hackman",
  "Sean Connery",
  "Michael Caine",
  "Christopher Lee",
  "Peter O'Toole",
  "Anthony Quinn",
  "Kirk Douglas",
  "James Dean",
  "Steve McQueen",
  "Richard Burton",
  "Laurence Olivier",
  "Gary Cooper",
  "Spencer Tracy",
  "Christian Slater",
  "Mark Ruffalo",
  "Jeremy Renner",
  "Paul Rudd",
  "Chris Evans",
  "Chris Hemsworth",
  "Chris Pratt",
  "Mark Wahlberg",
  "Michael B. Jordan",
  "Mahershala Ali",
  "Adam Driver",
  "Andrew Garfield",
  "Robert Pattinson",
  "Daniel Craig",
  "Ewan McGregor",
  "Colin Farrell",
  "Brendan Fraser",
  "Hugh Grant",
  "Jim Carrey",
  "Ben Stiller",
  "Steve Carell",
  "Eddie Murphy",
  "Jamie Foxx",
  "Forest Whitaker",
  "Don Cheadle",
  "Jeffrey Wright",
  "Paul Dano",
  "Jesse Plemons",
  "Barry Keoghan",
  "Austin Butler",
  "Jeremy Allen White",
  "Dev Patel",
  "Riz Ahmed",
  "Daniel Kaluuya",
  "Lakeith Stanfield",
  "Simu Liu",
  "Chow Yun-fat",
  "Takeshi Kitano",
  "Emily Blunt",
  "Jessica Chastain",
  "Amy Adams",
  "Saoirse Ronan",
  "Rooney Mara",
  "Carey Mulligan",
  "Rachel Weisz",
  "Emily Watson",
  "Olivia Colman",
  "Tilda Swinton",
  "Rebecca Ferguson",
  "Alicia Vikander",
  "Brie Larson",
  "Lupita Nyong'o",
  "Viola Davis",
  "Regina King",
  "Octavia Spencer",
  "Angela Bassett",
  "Jamie Lee Curtis",
  "Sigourney Weaver",
  "Jodie Foster",
  "Demi Moore",
  "Uma Thurman",
  "Drew Barrymore",
  "Cameron Diaz",
  "Reese Witherspoon",
  "Kirsten Dunst",
  "Kristen Stewart",
  "Natalie Dormer",
  "Gugu Mbatha-Raw",
  "Sandra Oh",
  "Michelle Williams",
  "Toni Collette",
  "Monica Bellucci",
  "Eva Green",
  "Salma Hayek",
  "Dakota Johnson",
  "Rachel McAdams",
  "Keira Knightley",
  "Mila Kunis",
  "Amanda Seyfried",
  "Elle Fanning",
  "Dakota Fanning",
  "Jennifer Connelly",
  "Marion Cotillard",
  "Juliette Binoche",
  "Isabelle Huppert",
  "Penelope Ann Miller",
  "Zoe Saldana",
  "Michelle Pfeiffer",
  "Glenn Close",
  "Helen Mirren",
  "Frances McDormand",
  "Jessica Lange",
  "Diane Keaton",
  "Sharon Stone",
  "Meg Ryan",
  "Halle Berry",
  "Thandiwe Newton",
  "Zazie Beetz",
  "Anya Chalotra",
  "Jenna Ortega",
  "Sydney Sweeney",
  "Rachel Zegler",
  "Mia Goth",
  "Cailee Spaeny",
  "Greta Lee",
  "Stephanie Hsu",
  "Hong Chau",
  "Ayo Edebiri",
  "Kerry Washington",
  "Taraji P. Henson",
  "Maggie Smith",
  "Judi Dench",
  "Vanessa Redgrave",
  "Catherine Deneuve",
  "Charlotte Rampling",
  "Bette Davis",
  "Audrey Hepburn",
  "Marilyn Monroe",
  "Vivien Leigh",
  "Grace Kelly",
  "Rita Moreno",
  "Rami Malek",
  "Jared Leto",
  "Jesse Eisenberg",
  "Miles Teller",
  "Taron Egerton",
  "Nicholas Hoult",
  "Aaron Taylor-Johnson",
  "Charlie Hunnam",
  "Kit Harington",
  "Richard Madden",
  "Tom Hiddleston",
  "Bobby Cannavale",
  "Giancarlo Esposito",
  "Ben Kingsley",
  "John Malkovich",
  "Tim Roth",
  "Steve Buscemi",
  "John Travolta",
  "Patrick Stewart",
  "Ian McKellen",
  "Michael Douglas",
  "Kevin Costner",
  "Kevin Bacon",
  "Dennis Quaid",
  "Woody Harrelson",
  "Sam Neill",
  "Liam Neeson",
  "Pierce Brosnan",
  "Brendan Gleeson",
  "Ciarán Hinds",
  "Stellan Skarsgård",
  "Alexander Skarsgård",
  "Bill Skarsgård",
  "Joel Edgerton",
  "Guy Pearce",
  "Eric Bana",
  "Russell Tovey",
  "J.K. Simmons",
  "Bryan Cranston",
  "Aaron Paul",
  "Bob Odenkirk",
  "Jason Momoa",
  "Dave Bautista",
  "Vin Diesel",
  "Dwayne Johnson",
  "Michael Cera",
  "Donald Glover",
  "LaKeith Stanfield",
  "Steven Yeun",
  "John Cho",
  "Daniel Dae Kim",
  "Ken Watanabe",
  "Ryo Yoshizawa",
  "Mackenyu",
  "Tony Jaa",
  "Iko Uwais",
  "Shah Rukh Khan",
  "Irrfan Khan",
  "Aamir Khan",
  "Dev Anand",
  "Anupam Kher"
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
        "TMDB HTTP " +
        response.status +
        ": " +
        body.slice(0, 500)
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
      const data = await tmdb(
        `/person/popular?page=${page}`,
        env
      );

      for (const person of data.results || []) {
        if (
          person.known_for_department !== "Acting" ||
          !person.profile_path ||
          usedIds.has(person.id)
        ) {
          continue;
        }

        usedIds.add(person.id);
        people.push(person);

        if (people.length >= 20) break;
      }
    } catch (error) {
      console.error(
        "Error completando actores populares",
        error
      );
    }
  }

  const pagePeople = people.slice(0, 20);

  return pagePeople.map(person => {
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
  // Top 10 semanales: 12 horas.
  if (
    id === "top-series" ||
    id === "top-peliculas"
  ) {
    return 12 * 60 * 60;
  }

  // Anime y Crunchyroll: 24 horas.
  if (
    id === "anime" ||
    id === "anime-peliculas" ||
    id === "mejor-anime" ||
    id === "crunchyroll" ||
    id === "crunchyroll-peliculas"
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

    // Solo títulos incluidos en la suscripción.
    // Excluye alquiler, compra y otras modalidades.
    params.set("with_watch_monetization_types", "flatrate");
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

async function getRankingCandidates(
  type,
  env,
  today,
  level,
  page
) {
  const media = type === "movie" ? "movie" : "tv";

  const startDate = level.years
    ? yearsAgo(level.years)
    : "";

  const dateFilters = type === "movie"
    ? `&primary_release_date.lte=${today}` +
      (startDate ? `&primary_release_date.gte=${startDate}` : "")
    : `&first_air_date.lte=${today}` +
      (startDate ? `&first_air_date.gte=${startDate}` : "");

  let path =
    `/discover/${media}?page=${page}` +
    `&sort_by=popularity.desc` +
    `&include_adult=false` +
    `&watch_region=ES` +
    `&with_watch_monetization_types=flatrate|free|ads|rent|buy` +
    `&vote_count.gte=${level.votes}` +
    `&vote_average.gte=${level.rating}` +
    dateFilters;

  const data = await tmdb(path, env);

  return (data.results || []).filter(item =>
    item.poster_path &&
    isReleased(item, type, today) &&
    (item.vote_count || 0) >= level.votes &&
    (item.vote_average || 0) >= level.rating
  );
}

async function weekly(type, env, origin) {
  const today = new Date().toISOString().slice(0, 10);
  const levels = rankingLevels(type);

  const selected = [];
  const usedIds = new Set();

  for (const level of levels) {
    if (selected.length >= 10) break;

    for (let page = 1; page <= 3; page++) {
      if (selected.length >= 10) break;

      let candidates;

      try {
        candidates = await getRankingCandidates(
          type,
          env,
          today,
          level,
          page
        );
      } catch (error) {
        console.error(
          "Error consultando ranking " + type,
          error
        );
        break;
      }

      for (const item of candidates) {
        if (selected.length >= 10) break;

        const id = String(item.id);

        if (usedIds.has(id)) continue;

        usedIds.add(id);
        selected.push(item);
      }
    }
  }

  if (selected.length < 10) {
    for (let page = 1; page <= 5; page++) {
      if (selected.length >= 10) break;

      try {
        const media = type === "movie" ? "movie" : "tv";

        const dateFilter = type === "movie"
          ? `&primary_release_date.lte=${today}`
          : `&first_air_date.lte=${today}`;

        const path =
          `/discover/${media}?page=${page}` +
          `&sort_by=popularity.desc` +
          `&include_adult=false` +
          `&watch_region=ES` +
          `&with_watch_monetization_types=flatrate|free|ads|rent|buy` +
          dateFilter;

        const data = await tmdb(path, env);

        for (const item of data.results || []) {
          if (selected.length >= 10) break;
          if (!item.poster_path) continue;
          if (!isReleased(item, type, today)) continue;

          const id = String(item.id);

          if (usedIds.has(id)) continue;

          usedIds.add(id);
          selected.push(item);
        }
      } catch (error) {
        console.error(
          "Error completando ranking " + type,
          error
        );
        break;
      }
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

async function rankedPoster(source, rank) {
  const number = Math.max(1, Math.min(10, Number(rank) || 1));

  const fontUrl =
    "https://raw.githubusercontent.com/PolymerElements/font-roboto-local/master/fonts/roboto/Roboto-Bold.ttf";

  const isTopThree = number <= 3;

  const size = isTopThree ? 165 : 100;
  const color = isTopThree ? "#FFD700" : "#FFFFFF";

  const draw = [];

  const offsets = [
    [-4, -4],
    [0, -4],
    [4, -4],
    [-4, 0],
    [4, 0],
    [-4, 4],
    [0, 4],
    [4, 4],
    [-2, -2],
    [2, -2],
    [-2, 2],
    [2, 2]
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
    color,
    size,
    top: 28,
    left: 28
  });

  try {
    const response = await fetch(source, {
      cf: {
        image: {
          format: "webp",
          draw
        }
      }
    });

    if (!response.ok) {
      const errorBody = await response.text();

      const detail =
        "Error generando póster: HTTP " +
        response.status +
        " - " +
        errorBody.slice(0, 1000);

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

    return new Response(response.body, {
      headers: outputHeaders
    });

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

  const filmography = credits
    .slice(0, 20)
    .map(item => {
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
    releaseInfo: data.birthday
      ? data.birthday.slice(0, 4)
      : "",
    genres: [department].filter(Boolean),
    app_extras: {
      cast: [
        {
          name: data.name,
          character: personCharacter,
          photo: image(data.profile_path, "w185"),
          tmdbId: Number(data.id)
        }
      ]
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

// PÁGINA DE DIAGNÓSTICO DE CACHÉ.
const diagnosticHTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#101522">
  <title>Diagnóstico de caché · Nuvio</title>
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 24px 16px;
      background: #101522;
      color: #f3f5fa;
      font-family: Arial, sans-serif;
    }

    main {
      width: 100%;
      max-width: 620px;
      margin: 30px auto;
    }

    h1 {
      font-size: 25px;
      margin-bottom: 8px;
    }

    .subtitle {
      color: #aab4c8;
      line-height: 1.5;
      margin-bottom: 24px;
    }

    .card {
      background: #1b2435;
      border: 1px solid #303d54;
      border-radius: 14px;
      padding: 18px;
      margin-bottom: 14px;
    }

    .card h2 {
      font-size: 17px;
      margin: 0 0 12px;
    }

    .status {
      display: inline-block;
      padding: 8px 13px;
      border-radius: 8px;
      font-weight: bold;
      font-size: 17px;
      background: #344052;
      margin-bottom: 12px;
    }

    .hit {
      background: #164b38;
      color: #8af0bd;
    }

    .miss {
      background: #65431b;
      color: #ffd18a;
    }

    .unknown {
      background: #344052;
      color: #d6deed;
    }

    .details {
      color: #c1cada;
      line-height: 1.7;
      font-size: 14px;
    }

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
      margin: 8px 0 18px;
    }

    button:disabled {
      opacity: 0.6;
      cursor: wait;
    }

    .message {
      color: #aab4c8;
      font-size: 14px;
      line-height: 1.6;
    }

    .success {
      color: #8af0bd;
    }

    .warning {
      color: #ffd18a;
    }

    .error {
      color: #ff9292;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .footer {
      color: #8995aa;
      font-size: 12px;
      line-height: 1.6;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <main>
    <h1>Diagnóstico de caché</h1>
    <p class="subtitle">
      Nuvio Catálogos Definitivos · Prueba de almacenamiento de HBO Max.
    </p>

    <button id="checkButton" onclick="checkCache()">
      Comprobar ahora
    </button>

    <div class="card">
      <h2>Primera petición</h2>
      <div id="status1" class="status unknown">Pendiente</div>
      <div id="details1" class="details">
        Esperando la comprobación...
      </div>
    </div>

    <div class="card">
      <h2>Segunda petición</h2>
      <div id="status2" class="status unknown">Pendiente</div>
      <div id="details2" class="details">
        Esperando la comprobación...
      </div>
    </div>

    <div class="card">
      <h2>Resultado</h2>
      <div id="result" class="message">
        La prueba se ejecutará automáticamente al abrir esta página.
      </div>
    </div>

    <p class="footer">
      Esta prueba realiza dos solicitudes consecutivas al catálogo de HBO Max.
      No borra la caché ni modifica los catálogos. La caché puede ser local
      al centro de datos de Cloudflare que atienda las peticiones.
    </p>
  </main>

  <script>
    const endpoint = "/catalog/movie/hbo.json";

    function showStatus(number, status, ttl, count) {
      const element = document.getElementById("status" + number);
      const details = document.getElementById("details" + number);

      element.textContent = status;
      element.className = "status " +
        (status === "HIT" ? "hit" :
         status === "MISS" ? "miss" : "unknown");

      const hours = Number(ttl) / 3600;

      details.textContent =
        "Tiempo de caché: " +
        (Number.isFinite(hours) && hours > 0
          ? hours + " horas"
          : "No disponible") +
        " · Películas recibidas: " + count;
    }

    async function requestCatalog() {
      const response = await fetch(endpoint, {
        method: "GET",
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("El catálogo respondió con HTTP " + response.status);
      }

      const cacheStatus =
        response.headers.get("X-Catalog-Cache") || "No disponible";

      const ttl =
        response.headers.get("X-Catalog-Cache-TTL") || "0";

      const data = await response.json();

      return {
        status: cacheStatus,
        ttl: ttl,
        count: Array.isArray(data.metas) ? data.metas.length : 0
      };
    }

    async function checkCache() {
      const button = document.getElementById("checkButton");
      const result = document.getElementById("result");

      button.disabled = true;
      button.textContent = "Comprobando...";
      result.className = "message";
      result.textContent = "Realizando las dos peticiones...";

      document.getElementById("status1").textContent = "En curso";
      document.getElementById("status1").className = "status unknown";
      document.getElementById("status2").textContent = "En curso";
      document.getElementById("status2").className = "status unknown";

      document.getElementById("details1").textContent = "";
      document.getElementById("details2").textContent = "";

      try {
        const first = await requestCatalog();

        showStatus(
          1,
          first.status,
          first.ttl,
          first.count
        );

        const second = await requestCatalog();

        showStatus(
          2,
          second.status,
          second.ttl,
          second.count
        );

        if (
          first.status === "MISS" &&
          second.status === "HIT"
        ) {
          result.className = "message success";
          result.textContent =
            "¡Perfecto! La primera petición generó la caché y la segunda " +
            "reutilizó esa copia. La caché está funcionando.";
        } else if (
          first.status === "HIT" &&
          second.status === "HIT"
        ) {
          result.className = "message success";
          result.textContent =
            "La caché está funcionando. Ya había una copia guardada antes " +
            "de empezar la prueba y las dos peticiones la han reutilizado.";
        } else if (
          first.status === "MISS" &&
          second.status === "MISS"
        ) {
          result.className = "message warning";
          result.textContent =
            "Las dos peticiones aparecen como MISS. No se ha podido " +
            "confirmar la reutilización de la caché. Puede deberse a la " +
            "distribución local de Cloudflare o a un problema de almacenamiento.";
        } else {
          result.className = "message warning";
          result.textContent =
            "Resultado no habitual. Comprueba que las dos peticiones " +
            "muestran las cabeceras HIT o MISS. No se puede confirmar " +
            "la caché con este resultado.";
        }

      } catch (error) {
        result.className = "message error";
        result.textContent =
          "Error durante la comprobación: " +
          (error.message || String(error));
      } finally {
        button.disabled = false;
        button.textContent = "Comprobar de nuevo";
      }
    }

    checkCache();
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

    // DIAGNÓSTICO VISUAL DE LA CACHÉ.
    // No necesita consultar TMDB para mostrar la página.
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
        return new Response("Imagen incorrecta", {
          status: 400
        });
      }

      if (
        parsedSource.protocol !== "https:" ||
        parsedSource.hostname !== "image.tmdb.org"
      ) {
        return new Response("Origen de imagen no permitido", {
          status: 400
        });
      }

      return rankedPoster(source, rank);
    }

    if (path === "/health") {
      return Response.json({
        estado: "correcto",
        addon: "Nuvio Catálogos Definitivos",
        version: "2.1.5",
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
        version: "2.1.5",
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

    // PAGINACIÓN:
    // Nuvio envía skip en la ruta:
    // /catalog/movie/netflix/skip=20.json
    // También aceptamos skip como parámetro de consulta.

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

      // Cada página normal contiene 20 elementos.
      const page = Math.floor(skip / 20) + 1;

      // Caché independiente por catálogo y página.
      const ttl = catalogCacheTTL(id);
      const cache = caches.default;

      const cacheUrl = new URL(
        `/__nuvio_cache/${type}/${id}/${page}`,
        url.origin
      );

      const cacheKey = new Request(cacheUrl.toString(), {
        method: "GET"
      });

      // Consultamos la caché.
      // Si falla, seguimos con TMDB para no interrumpir el catálogo.
      let cachedResponse = null;

      try {
        cachedResponse = await cache.match(cacheKey);
      } catch (error) {
        console.error(
          "Error consultando la caché del catálogo " + id,
          error
        );
      }

      // Si existe una copia válida, se devuelve indicando HIT.
      if (cachedResponse) {
        const hitHeaders = new Headers(cachedResponse.headers);

        hitHeaders.set("X-Catalog-Cache", "HIT");
        hitHeaders.set("X-Catalog-Cache-TTL", String(ttl));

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

      // Creamos la respuesta que se guardará en caché.
      // No lleva la cabecera HIT/MISS para no guardar un MISS permanente.
      const response = Response.json({
        metas: metas.slice(0, id.startsWith("top-") ? 10 : 20)
      }, {
        headers: {
          ...headers,
          "Cache-Control": `public, max-age=${ttl}`,
          "X-Catalog-Cache-TTL": String(ttl)
        }
      });

      // Guardamos la respuesta limpia.
      // Si el almacenamiento falla, el catálogo sigue respondiendo.
      try {
        await cache.put(cacheKey, response.clone());
      } catch (error) {
        console.error(
          "Error guardando la caché del catálogo " + id,
          error
        );
      }

      // La petición actual se identifica como MISS.
      const missHeaders = new Headers(response.headers);

      missHeaders.set("X-Catalog-Cache", "MISS");
      missHeaders.set("X-Catalog-Cache-TTL", String(ttl));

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
