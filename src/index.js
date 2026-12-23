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
  hbo: 384,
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

async function checkDirector(person, env) {
  const data = await tmdb(
    `/person/${person.id}?append_to_response=movie_credits,tv_credits`,
    env
  );

  const movieCredits = data.movie_credits?.crew || [];
  const tvCredits = data.tv_credits?.crew || [];

  const directingCredits = [
    ...movieCredits,
    ...tvCredits
  ].filter(item =>
    item.department === "Directing" &&
    item.job === "Director"
  );

  if (directingCredits.length < 2) {
    return null;
  }

  return {
    ...person,
    directingCount: directingCredits.length
  };
}

// CATÁLOGO DE ACTORES Y DIRECTORES.
async function popularPeople(department, type, env, page) {
  const people = [];
  const usedIds = new Set();

  if (department === "Acting") {

    // ACTORES:
    // Se conserva el orden original de ACTORES_DESTACADOS.
    // Se muestran 20 por página.

    const actorStart = (page - 1) * 20;
    const actorEnd = actorStart + 20;

    const actorBatch = ACTORES_DESTACADOS.slice(
      actorStart,
      actorEnd
    );

    const featuredResults = await Promise.all(
      actorBatch.map(name =>
        searchDirector(name, env).catch(error => {
          console.error(
            "Error buscando actor " + name,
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

    // Si faltan actores, se completa con los populares de TMDB.
    if (people.length < 20) {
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

  } else {

    // DIRECTORES:
    // Se buscan todos los nombres de DIRECTORES_DESTACADOS.
    // No se depende de known_for_department, porque TMDB
    // clasifica a algunos grandes directores en otras profesiones.
    //
    // Primero se reúnen los candidatos y se ordenan por
    // popularidad global de TMDB.
    //
    // Después se comprueban sus créditos de dirección
    // siguiendo ese orden. Así se evita consultar todos
    // los créditos si ya tenemos suficientes resultados.
    //
    // Se mantiene la lista original y se muestran 20 por página.

    const targetCount = page * 20;
    const candidates = [];
    const candidateIds = new Set();

    // Buscar los directores en grupos para evitar
    // lanzar todas las peticiones a la vez.

    for (
      let i = 0;
      i < DIRECTORES_DESTACADOS.length;
      i += 8
    ) {
      const batch = DIRECTORES_DESTACADOS.slice(i, i + 8);

      const results = await Promise.all(
        batch.map(name =>
          searchDirector(name, env).catch(error => {
            console.error(
              "Error buscando director " + name,
              error
            );
            return null;
          })
        )
      );

      for (const person of results) {
        if (!person || candidateIds.has(person.id)) continue;

        candidateIds.add(person.id);
        candidates.push(person);
      }
    }

    // Ordenar todos los candidatos por popularidad TMDB.
    candidates.sort((a, b) =>
      (b.popularity || 0) - (a.popularity || 0)
    );

    // Validar los créditos por grupos, respetando el orden.
    // Los candidatos de los siguientes grupos siempre tienen
    // una popularidad igual o inferior a los anteriores.

    for (
      let i = 0;
      i < candidates.length && people.length < targetCount;
      i += 8
    ) {
      const batch = candidates.slice(i, i + 8);

      const checkedResults = await Promise.all(
        batch.map(person =>
          checkDirector(person, env).catch(error => {
            console.error(
              "Error comprobando director " + person.name,
              error
            );
            return null;
          })
        )
      );

      // Promise.all conserva el orden original del grupo.
      for (const person of checkedResults) {
        if (!person || usedIds.has(person.id)) continue;

        usedIds.add(person.id);
        people.push(person);

        if (people.length >= targetCount) break;
      }
    }
  }

  // Los actores ya vienen divididos en grupos de 20.
  // Los directores se dividen después de reunir los populares.

  const pagePeople = department === "Acting"
    ? people.slice(0, 20)
    : people.slice((page - 1) * 20, page * 20);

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
        version: "2.1.2",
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
        version: "2.1.2",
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
            id === "directores-populares"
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

      return Response.json({
        metas: metas.slice(0, id.startsWith("top-") ? 10 : 20)
      }, {
        headers: {
          ...headers,
          "Cache-Control": "no-store"
        }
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
