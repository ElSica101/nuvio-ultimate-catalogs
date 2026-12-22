
const catalogos = [
  // RANKINGS SEMANALES
  ["series", "top-series", "Top 10 Series", 10],
  ["movie", "top-peliculas", "Top 10 Películas", 10],

  // TENDENCIAS
  ["series", "series-populares", "Series populares", 20],
  ["movie", "peliculas-populares", "Películas populares", 20],
  ["series", "anime", "Anime", 20],
  ["movie", "anime-peliculas", "Películas de anime", 20],
  ["series", "documentales-series", "Documentales", 20],

  // VALORACIONES
  ["series", "mejores-series", "Mejores series", 20],
  ["movie", "mejores-peliculas", "Mejores películas", 20],
  ["series", "mejor-anime", "Mejor anime", 20],
  ["movie", "mejores-documentales", "Mejores documentales", 20],

  // ESTRENOS
  ["series", "series-nuevas", "Series nuevas", 20],
  ["movie", "peliculas-nuevas", "Películas nuevas", 20],
  ["series", "proximamente-series", "Próximamente", 20],
  ["movie", "proximamente-peliculas", "Próximamente películas", 20],

  // GÉNEROS
  ["movie", "accion", "Acción", 20],
  ["movie", "ciencia-ficcion", "Ciencia ficción", 20],
  ["movie", "suspense", "Suspense", 20],
  ["movie", "terror", "Terror", 20],
  ["series", "drama", "Drama", 20],
  ["series", "comedia", "Comedia", 20],
  ["series", "fantasia", "Fantasía", 20],
  ["series", "misterio", "Misterio", 20],

  // PLATAFORMAS
  ["movie", "netflix", "Netflix", 20],
  ["series", "netflix-series", "Netflix Series", 20],
  ["movie", "hbo", "HBO Max", 20],
  ["series", "hbo-series", "HBO Max Series", 20],
  ["movie", "disney", "Disney+", 20],
  ["series", "disney-series", "Disney+ Series", 20],
  ["movie", "prime", "Prime Video", 20],
  ["series", "prime-series", "Prime Video Series", 20],
  ["movie", "apple", "Apple TV+", 20],
  ["series", "apple-series", "Apple TV+ Series", 20],
  ["movie", "filmin", "Filmin", 20],
  ["series", "filmin-series", "Filmin Series", 20],
  ["movie", "movistar", "Movistar Plus+", 20],
  ["series", "movistar-series", "Movistar Plus+ Series", 20],
  ["movie", "skyshowtime", "SkyShowtime", 20],
  ["series", "skyshowtime-series", "SkyShowtime Series", 20],
  ["series", "crunchyroll", "Crunchyroll", 20],
  ["movie", "crunchyroll-peliculas", "Crunchyroll Películas", 20]
];

const manifest = {
  id: "com.fran.nuvio.catalogos",
  version: "1.0.0",
  name: "Nuvio Catálogos Definitivos",
  description: "Películas, series, anime y documentales",
  types: ["movie", "series"],
  resources: ["catalog", "meta"],
  catalogs: catalogos.map(([type, id, name, pageSize]) => ({
    type,
    id,
    name,
    pageSize,
    extra: [{ name: "skip" }]
  }))
};

const cabeceras = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=300"
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const ruta = url.pathname;

    if (ruta === "/manifest.json") {
      return new Response(JSON.stringify(manifest), {
        headers: cabeceras
      });
    }

    if (ruta === "/health") {
      return new Response(JSON.stringify({
        estado: "correcto",
        addon: manifest.name,
        catalogos: catalogos.length
      }), {
        headers: cabeceras
      });
    }

    const coincidencia = ruta.match(
      /^\/catalog\/(movie|series)\/([^/]+)\.json$/
    );

    if (coincidencia) {
      return new Response(JSON.stringify({ metas: [] }), {
        headers: cabeceras
      });
    }

    if (/^\/meta\/(movie|series)\/.+\.json$/.test(ruta)) {
      return new Response(JSON.stringify({ meta: null }), {
        headers: cabeceras
      });
    }

    return new Response(
      JSON.stringify({ error: "No encontrado" }),
      { status: 404, headers: cabeceras }
    );
  }
};
