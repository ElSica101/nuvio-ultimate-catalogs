
const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/";
const TRAKT = "https://api.trakt.tv";

const catalogos = [
  ["series","top-series","Top 10 Series"],
  ["movie","top-peliculas","Top 10 Películas"],
  ["series","series-populares","Series populares"],
  ["movie","peliculas-populares","Películas populares"],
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

async function tmdb(path, env) {
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", env.TMDB_API_KEY);
  url.searchParams.set("language", "es-ES");

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("TMDB error: " + response.status);
  }

  return response.json();
}

async function trakt(path, env) {
  const response = await fetch(TRAKT + path, {
    headers: {
      "trakt-api-version": "2",
      "trakt-api-key": env.TRAKT_CLIENT_ID,
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    throw new Error("Trakt error: " + response.status);
  }

  return response.json();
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

async function discover(type, id, env, page) {
  const media = type === "movie" ? "movie" : "tv";
  const p = Math.min(page, 500);

  let path =
    `/discover/${media}?page=${p}&sort_by=popularity.desc&include_adult=false&watch_region=ES`;

  if (id === "series-populares" || id === "peliculas-populares") {
    path += "&vote_count.gte=20";
  }

  if (id === "mejores-series" || id === "mejores-peliculas") {
    path =
      `/discover/${media}?page=${p}&sort_by=vote_average.desc&vote_count.gte=100`;
  }

  if (id === "series-nuevas" || id === "peliculas-nuevas") {
    path =
      `/discover/${media}?page=${p}&sort_by=primary_release_date.desc&vote_count.gte=5`;
    path += "&release_date.gte=2020-01-01";
  }

  if (id.startsWith("proximamente")) {
    path =
      `/discover/${media}?page=${p}&sort_by=primary_release_date.asc&with_release_type=3|4`;
    path += "&release_date.gte=" + new Date().toISOString().slice(0, 10);
  }

  if (genres[id]) {
    path += `&with_genres=${genres[id]}`;
  }

  if (
    id === "anime" ||
    id === "anime-peliculas" ||
    id === "mejor-anime" ||
    id === "crunchyroll" ||
    id === "crunchyroll-peliculas"
  ) {
    path += "&with_genres=16&with_original_language=ja";
  }

  if (
    id === "documentales-series" ||
    id === "mejores-documentales"
  ) {
    path += "&with_genres=99";
  }

  const providerKey = id
    .replace("-series", "")
    .replace("-peliculas", "");

  if (
    providers[providerKey] &&
    !["anime", "anime-peliculas", "mejor-anime"].includes(id)
  ) {
    path +=
      `&with_watch_providers=${providers[providerKey]}&watch_region=ES`;
  }

  const data = await tmdb(path, env);

  return (data.results || []).map(item =>
    formatMovie(item, type)
  );
}

async function weekly(type, env, origin) {
  const kind = type === "movie" ? "movies" : "shows";

  const data = await trakt(
    `/${kind}/watched/weekly?limit=10`,
    env
  );

  const results = [];

  for (const entry of data.slice(0, 10)) {
    const item = entry[type] || entry.movie || entry.show;

    if (!item) continue;

    const found = await tmdb(
      `/find/${item.ids?.imdb || "invalid"}?external_source=imdb_id`,
      env
    ).catch(() => null);

    let tmdbItem =
      found?.[type === "movie" ? "movie_results" : "tv_results"]?.[0];

    if (!tmdbItem && item.ids?.tmdb) {
      tmdbItem = await tmdb(
        `/${type === "movie" ? "movie" : "tv"}/${item.ids.tmdb}`,
        env
      ).catch(() => null);
    }

    if (tmdbItem) {
      results.push(formatMovie(tmdbItem, type));
    }
  }

  // Numeración exclusivamente para los dos rankings semanales.
  return results.map((item, index) => ({
    ...item,
    poster: item.poster
      ? `${origin}/ranked-poster?rank=${index + 1}&src=${encodeURIComponent(item.poster)}`
      : item.poster
  }));
}

async function getMeta(type, id, env) {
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

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function rankedPoster(source, rank) {
  const safeSource = escapeXml(source);
  const number = Math.max(1, Math.min(10, Number(rank) || 1));

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg"
       xmlns:xlink="http://www.w3.org/1999/xlink"
       width="500" height="750"
       viewBox="0 0 500 750">
    <image href="${safeSource}"
           xlink:href="${safeSource}"
           x="0" y="0"
           width="500" height="750"
           preserveAspectRatio="xMidYMid slice"/>
    <text x="34" y="92"
          text-anchor="start"
          font-family="Arial, Helvetica, sans-serif"
          font-size="76"
          font-weight="900"
          fill="#ffffff"
          stroke="#000000"
          stroke-opacity=".55"
          stroke-width="3"
          paint-order="stroke fill">${number}</text>
  </svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300"
    }
  });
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

    // Póster numerado con imagen original.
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

    // Prueba visual del número blanco en la esquina superior izquierda.
    if (path === "/test-poster") {
      const svg = `
      <svg xmlns="http://www.w3.org/2000/svg"
           width="500" height="750"
           viewBox="0 0 500 750">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#172554"/>
            <stop offset="100%" stop-color="#020617"/>
          </linearGradient>
        </defs>
        <rect width="500" height="750" fill="url(#bg)"/>
        <text x="34" y="92"
              text-anchor="start"
              font-family="Arial, Helvetica, sans-serif"
              font-size="76"
              font-weight="900"
              fill="#ffffff"
              stroke="#000000"
              stroke-opacity=".55"
              stroke-width="3"
              paint-order="stroke fill">1</text>
      </svg>`;

      return new Response(svg, {
        headers: {
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-store"
        }
      });
    }

    // Comprobación de variables.
    if (path === "/health") {
      return Response.json({
        estado: "correcto",
        addon: "Nuvio Catálogos Definitivos",
        catalogos: catalogos.length,
        tmdb: Boolean(env.TMDB_API_KEY),
        trakt: Boolean(env.TRAKT_CLIENT_ID)
      }, { headers });
    }

    // Manifiesto del addon.
    if (path === "/manifest.json") {
      return Response.json({
        id: "com.fran.nuvio.catalogos",
        version: "2.0.0",
        name: "Nuvio Catálogos Definitivos",
        description: "Películas, series, anime y documentales",
        types: ["movie", "series"],
        resources: ["catalog", "meta"],
        catalogs: catalogos.map(([type, id, name]) => ({
          type,
          id,
          name,
          pageSize: id.startsWith("top-") ? 10 : 20,
          extra: [{ name: "skip", isRequired: false }],
          ...(id === "peliculas-populares"
            ? { showInHome: true }
            : {})
        }))
      }, { headers });
    }

    // Las rutas que consultan servicios externos necesitan las claves.
    if (!env.TMDB_API_KEY || !env.TRAKT_CLIENT_ID) {
      return Response.json({
        error: "Faltan las claves API",
        tmdb: Boolean(env.TMDB_API_KEY),
        trakt: Boolean(env.TRAKT_CLIENT_ID)
      }, {
        status: 500,
        headers
      });
    }

    const catalogMatch = path.match(
      /^\/catalog\/(movie|series)\/([^/]+)\.json$/
    );

    if (catalogMatch) {
      const [, type, id] = catalogMatch;

      const config = catalogos.find(
        item => item[0] === type && item[1] === id
      );

      if (!config) {
        return Response.json({ metas: [] }, { headers });
      }

      const skip = Math.max(
        0,
        Number(url.searchParams.get("skip") || 0)
      );

      const page = Math.floor(skip / 20) + 1;

      let metas;

      if (id === "top-series" || id === "top-peliculas") {
        metas = await weekly(type, env, url.origin);
      } else {
        metas = await discover(type, id, env, page);
      }

      return Response.json({
        metas: metas.slice(0, id.startsWith("top-") ? 10 : 20)
      }, { headers });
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
