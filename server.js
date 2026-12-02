const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");
const { timingSafeEqual } = require("node:crypto");

const rootDirectory = __dirname;
// La porta è definita in fondo al file, prima di server.listen
//const port = Number(process.env.PORT) || 8080;
const wmsEndpoint = "https://webapps.sit.puglia.it/arcgis/services/Operationals3/CartaPedologica/MapServer/WMSServer";
const creaEndpoint = "http://annuario.crea.gov.it/bancadati/wp_json.php";
const esdacEndpoint = "https://esdac.jrc.ec.europa.eu/geoserver/ows";
const soilGridEndpoint = "https://rest.isric.org/soilgrids/v2.0/properties/query";
const arpaMeteoStationsEndpoint = "https://dati.arpa.puglia.it/Meteo/stazioni.jsp";
const arpaMeteoDataEndpoint = "https://dati.arpa.puglia.it/Meteo/dati.jsp";
const nasaPowerWindEndpoint = "https://power.larc.nasa.gov/api/temporal/climatology/point";
const windFetchTimeoutMs = 15000;
const maxArpaStationDistanceKm = 100;
const gbifImageTimeoutMs = 8000;
const gbifImageMaxBytes = 12 * 1024 * 1024;
const gbifImageContentTypes = new Set(["image/avif", "image/gif", "image/jpeg", "image/png", "image/webp"]);
const gbifImageCatalogHosts = new Set(["images.naturalis.nl", "zenodo.org"]);
const soilGridProperties = new Set(["phh2o", "clay", "sand", "soc", "cec"]);
const soilGridPropertyOrder = ["phh2o", "clay", "sand", "soc", "cec"];
let soilGridRequestQueue = Promise.resolve();
let lastSoilGridRequestAt = 0;
let gbifImageCatalogPromise;
let adminPlantWriteQueue = Promise.resolve();
const regionBounds = { minLon: 14.9, maxLon: 18.6, minLat: 39.7, maxLat: 42.1 };
const detailedLayers = [
  { id: "1", minLon: 14.932974, maxLon: 15.192503, minLat: 41.432269, maxLat: 41.695974 },
  { id: "10", minLon: 15.746514, maxLon: 16.213547, minLat: 41.263202, maxLat: 41.550235 },
  { id: "18", minLon: 16.245664, maxLon: 17.462620, minLat: 40.829728, maxLat: 41.011890 },
  { id: "27", minLon: 16.701157, maxLon: 16.920397, minLat: 40.398185, maxLat: 40.605763 },
  { id: "36", minLon: 17.719502, maxLon: 18.106832, minLat: 40.449080, maxLat: 40.710176 },
  { id: "44", minLon: 18.026571, maxLon: 18.402913, minLat: 39.788359, maxLat: 39.959815 },
];
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
};

function sendJson(response, status, value) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Soil-Proxy": "node-same-origin",
  });
  response.end(JSON.stringify(value));
}

function isAdminAuthorized(request) {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) return null;
  const authorization = request.headers.authorization || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  const expected = Buffer.from(expectedPassword);
  const provided = Buffer.from(match[1]);
  return expected.length === provided.length && timingSafeEqual(expected, provided);
}

async function readAdminJsonBody(request) {
  const contentType = request.headers["content-type"] || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    throw Object.assign(new Error("Il corpo deve essere JSON."), { statusCode: 415 });
  }

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    totalBytes += chunk.length;
    if (totalBytes > 16 * 1024) {
      throw Object.assign(new Error("La richiesta supera il limite di 16 KB."), { statusCode: 413 });
    }
    chunks.push(chunk);
  }
  if (!totalBytes) throw Object.assign(new Error("Il corpo JSON è vuoto."), { statusCode: 400 });

  try {
    return JSON.parse(Buffer.concat(chunks, totalBytes).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Il corpo non contiene JSON valido."), { statusCode: 400 });
  }
}

function normalizeAdminPlantName(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("it");
}

async function appendAdminPlant(record) {
  const operation = adminPlantWriteQueue.then(async () => {
    const plantsPath = path.join(rootDirectory, "data/piante.json");
    const contents = await fs.promises.readFile(plantsPath, "utf8");
    const records = JSON.parse(contents);
    if (!Array.isArray(records)) throw new Error("data/piante.json non contiene un array.");

    const normalizedName = normalizeAdminPlantName(record.display_name);
    const duplicate = records.some((existing) =>
      normalizeAdminPlantName(String(existing.display_name || "")) === normalizedName
      || Number(existing.gbif?.usageKey) === record.gbif.usageKey
    );
    if (duplicate) {
      throw Object.assign(new Error("La pianta o la chiave GBIF è già presente nel catalogo."), { statusCode: 409 });
    }

    records.push(record);
    await fs.promises.writeFile(plantsPath, `${JSON.stringify(records, null, 2)}\n`, "utf8");
    return records.length;
  });
  adminPlantWriteQueue = operation.catch(() => {});
  return operation;
}

async function handleAdminPlants(request, response) {
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }
  if (request.method !== "POST") {
    sendJson(response, 405, { error: "Usa POST per aggiungere una pianta." });
    return;
  }

  const authorized = isAdminAuthorized(request);
  if (authorized === null) {
    sendJson(response, 503, { error: "Admin non configurato: definire ADMIN_PASSWORD." });
    return;
  }
  if (!authorized) {
    sendJson(response, 401, { error: "Password admin non valida." });
    return;
  }

  try {
    const payload = await readAdminJsonBody(request);
    const displayName = typeof payload?.display_name === "string" ? payload.display_name.trim() : "";
    const gbif = payload?.gbif;
    const canonicalName = typeof gbif?.canonicalName === "string" ? gbif.canonicalName.trim() : "";
    const scientificName = typeof gbif?.scientificName === "string" ? gbif.scientificName.trim() : "";
    const usageKey = Number(gbif?.usageKey);
    const rank = typeof gbif?.rank === "string" ? gbif.rank.trim().toUpperCase() : "";
    if (!displayName || displayName.length > 200 || !canonicalName || canonicalName.length > 200
      || !scientificName || scientificName.length > 300 || !Number.isSafeInteger(usageKey) || usageKey <= 0
      || !rank || rank.length > 40) {
      sendJson(response, 400, { error: "Dati pianta non validi: servono nome scientifico, usageKey GBIF valido e rank." });
      return;
    }

    const record = {
      display_name: displayName,
      category: "Nuove piante",
      page: null,
      latin: canonicalName,
      image: null,
      gbif: { canonicalName, scientificName, usageKey, rank },
      pfaf: null,
    };
    const count = await appendAdminPlant(record);
    sendJson(response, 201, { ok: true, plant: record, count });
  } catch (error) {
    if (error.statusCode === 409) {
      sendJson(response, 409, { error: error.message });
      return;
    }
    if (error.statusCode) {
      sendJson(response, error.statusCode, { error: error.message });
      return;
    }
    console.error("Impossibile aggiungere la pianta admin:", error);
    sendJson(response, 500, { error: "Impossibile salvare la pianta nel catalogo." });
  }
}

function isAllowedGbifImageHost(url, allowedHosts) {
  return url.protocol === "https:"
    && !url.username
    && !url.password
    && !url.port
    && allowedHosts.has(url.hostname);
}

async function loadGbifImageCatalog() {
  if (!gbifImageCatalogPromise) {
    gbifImageCatalogPromise = fs.promises.readFile(path.join(rootDirectory, "data/piante.json"), "utf8")
      .then((contents) => {
        const records = JSON.parse(contents);
        if (!Array.isArray(records)) throw new Error("Il catalogo delle immagini GBIF non è un array.");
        const urls = new Set();
        const hosts = new Set();
        records.forEach((record) => {
          if (typeof record.gbif_image?.url !== "string") return;
          try {
            const imageUrl = new URL(record.gbif_image.url);
            if (!isAllowedGbifImageHost(imageUrl, gbifImageCatalogHosts)) return;
            urls.add(imageUrl.href);
            hosts.add(imageUrl.hostname);
          } catch {
            // Ignora URL malformati nel catalogo.
          }
        });
        return { urls, hosts };
      });
  }
  return gbifImageCatalogPromise;
}

async function readLimitedImage(response) {
  const declaredLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > gbifImageMaxBytes) {
    throw new Error("L'immagine supera il limite consentito di 12 MB.");
  }
  if (!response.body) throw new Error("La risposta upstream non contiene un'immagine.");

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of response.body) {
    totalBytes += chunk.length;
    if (totalBytes > gbifImageMaxBytes) throw new Error("L'immagine supera il limite consentito di 12 MB.");
    chunks.push(chunk);
  }
  if (!totalBytes) throw new Error("La risposta upstream ha restituito un'immagine vuota.");
  return Buffer.concat(chunks, totalBytes);
}

async function handleGbifImage(request, response, url) {
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Usa GET per ottenere l'immagine GBIF." });
    return;
  }

  const source = url.searchParams.get("url");
  if (!source) {
    sendJson(response, 400, { error: "Parametro url mancante." });
    return;
  }

  let target;
  try {
    target = new URL(source);
  } catch {
    sendJson(response, 400, { error: "URL immagine non valido." });
    return;
  }

  let imageCatalog;
  try {
    imageCatalog = await loadGbifImageCatalog();
  } catch (error) {
    sendJson(response, 500, { error: `Impossibile leggere il catalogo immagini: ${error.message}` });
    return;
  }
  if (!isAllowedGbifImageHost(target, imageCatalog.hosts) || !imageCatalog.urls.has(target.href)) {
    sendJson(response, 403, { error: "URL non presente tra le immagini GBIF del catalogo." });
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), gbifImageTimeoutMs);
  try {
    let upstream;
    for (let redirects = 0; redirects <= 3; redirects += 1) {
      upstream = await fetch(target, {
        headers: { Accept: "image/avif,image/webp,image/png,image/jpeg,image/gif" },
        redirect: "manual",
        signal: controller.signal,
      });
      if (upstream.status < 300 || upstream.status >= 400) break;

      if (upstream.body) await upstream.body.cancel();
      const location = upstream.headers.get("location");
      if (!location || redirects === 3) {
        sendJson(response, 502, { error: "Redirect immagine upstream assente o oltre il limite consentito." });
        return;
      }
      const redirectUrl = new URL(location, target);
      if (!isAllowedGbifImageHost(redirectUrl, imageCatalog.hosts)) {
        sendJson(response, 502, { error: "Redirect immagine verso un host non autorizzato." });
        return;
      }
      target = redirectUrl;
    }

    if (!upstream.ok) {
      sendJson(response, 502, { error: `Il server immagini ha risposto HTTP ${upstream.status}.`, upstreamStatus: upstream.status });
      return;
    }
    const contentType = (upstream.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!gbifImageContentTypes.has(contentType)) {
      sendJson(response, 502, { error: "Il server upstream non ha restituito un formato immagine supportato." });
      return;
    }

    const image = await readLimitedImage(upstream);
    response.writeHead(200, {
      "Cache-Control": "public, max-age=86400",
      "Content-Length": image.length,
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
    });
    response.end(image);
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    sendJson(response, timedOut ? 504 : 502, {
      error: timedOut
        ? "Il server immagini GBIF non ha risposto entro 8 secondi."
        : `Impossibile recuperare l'immagine GBIF: ${error.message}`,
    });
  } finally {
    clearTimeout(timeout);
  }
}

function setCorsHeaders(request, response) {
  const requestOrigin = request.headers.origin;
  const forwardedProtocol = request.headers["x-forwarded-proto"];
  const protocol = forwardedProtocol ? forwardedProtocol.split(",")[0].trim() : "http";
  const sameOrigin = request.headers.host ? `${protocol}://${request.headers.host}` : null;
  const allowedOrigin = process.env.APP_ORIGIN || sameOrigin;

  if (!requestOrigin || requestOrigin === allowedOrigin) {
    if (allowedOrigin) response.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    response.setHeader("Vary", "Origin");
  }
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Expose-Headers", "X-Soil-Layer, X-Soil-Proxy");
}

function isWithinRegion(lat, lon) {
  return lon >= regionBounds.minLon && lon <= regionBounds.maxLon
    && lat >= regionBounds.minLat && lat <= regionBounds.maxLat;
}

function layerForPoint(lat, lon) {
  const detailed = detailedLayers.find((layer) =>
    lon >= layer.minLon && lon <= layer.maxLon && lat >= layer.minLat && lat <= layer.maxLat
  );
  // Il layer 24 è solo un quadro di copertura: a Bari restituisce foglio/tile,
  // non un'unità pedologica o una classe LCC.
  return detailed ? detailed.id : "24";
}

function makeWmsUrl(layerId, lat, lon) {
  const url = new URL(wmsEndpoint);
  const params = {
    SERVICE: "WMS",
    VERSION: "1.3.0",
    REQUEST: "GetFeatureInfo",
    LAYERS: layerId,
    STYLES: "",
    FORMAT: "image/png",
    QUERY_LAYERS: layerId,
    CRS: "CRS:84",
    BBOX: `${lon - 0.005},${lat - 0.005},${lon + 0.005},${lat + 0.005}`,
    WIDTH: "101",
    HEIGHT: "101",
    I: "50",
    J: "50",
    INFO_FORMAT: "text/plain",
    FEATURE_COUNT: "5",
  };
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return url;
}

function makeFeatureInfoUrl(endpoint, layerId, lat, lon) {
  const url = new URL(endpoint);
  const params = {
    SERVICE: "WMS",
    VERSION: "1.3.0",
    REQUEST: "GetFeatureInfo",
    LAYERS: layerId,
    STYLES: "",
    FORMAT: "image/png",
    QUERY_LAYERS: layerId,
    CRS: "CRS:84",
    BBOX: `${lon - 0.005},${lat - 0.005},${lon + 0.005},${lat + 0.005}`,
    WIDTH: "101",
    HEIGHT: "101",
    I: "50",
    J: "50",
    INFO_FORMAT: "text/plain",
    FEATURE_COUNT: "5",
  };
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return url;
}

async function fetchTextWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json, text/plain, application/xml" },
      signal: controller.signal,
    });
    return { response, body: await response.text() };
  } finally {
    clearTimeout(timeout);
  }
}

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function fetchSoilGridWithRateLimit(url) {
  const task = soilGridRequestQueue.then(async () => {
    const delay = Math.max(0, 1200 - (Date.now() - lastSoilGridRequestAt));
    if (delay) await sleep(delay);
    lastSoilGridRequestAt = Date.now();
    return fetchTextWithTimeout(url, 5000);
  });
  soilGridRequestQueue = task.then(() => undefined, () => undefined);
  return task;
}

function soilGridValue(payload, property) {
  const layer = payload?.properties?.layers?.find((item) => item.name === property);
  const depth = layer?.depths?.find((item) => item.label === "0-5cm") || layer?.depths?.[0];
  const rawValue = depth?.values?.mean;
  if (rawValue === null || rawValue === undefined || !Number.isFinite(Number(rawValue))) return null;
  const divisor = Number(layer.unit_measure?.d_factor) || 1;
  return Number(rawValue) / divisor;
}

function findQueryableEsdacLayer(capabilities) {
  const layerPattern = /<Layer\b([^>]*)>([\s\S]*?)<\/Layer>/gi;
  const candidates = [];
  let match;
  while ((match = layerPattern.exec(capabilities))) {
    const nameMatch = match[2].match(/<Name>([^<]+)<\/Name>/i);
    if (!nameMatch) continue;
    const namePosition = match[0].indexOf(nameMatch[0]);
    const openings = [...match[0].slice(0, namePosition).matchAll(/<Layer\b([^>]*)>/gi)];
    const attributes = openings.at(-1)?.[1] || match[1];
    const titleMatch = match[2].match(/<Title>([^<]*)<\/Title>/i);
    candidates.push({
      name: nameMatch[1].trim(),
      title: titleMatch ? titleMatch[1].trim() : "",
      queryable: /\bqueryable=["']1["']/i.test(attributes) || /\bqueryable=["']1["']/i.test(match[1]),
    });
  }
  return candidates
    .filter((layer) => layer.queryable)
    .sort((a, b) => Number(/soil|pedolog/i.test(b.title)) - Number(/soil|pedolog/i.test(a.title)))[0] || null;
}

async function handlePugliaSoil(request, response, url) {
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Usa GET per interrogare il servizio pedologico." });
    return;
  }

  const latText = url.searchParams.get("lat");
  const lonText = url.searchParams.get("lon");
  const lat = latText === null || latText.trim() === "" ? NaN : Number(latText);
  const lon = lonText === null || lonText.trim() === "" ? NaN : Number(lonText);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
    sendJson(response, 400, { error: "Coordinate mancanti o fuori dai limiti geografici." });
    return;
  }
  if (!isWithinRegion(lat, lon)) {
    sendJson(response, 404, { error: "Il punto è fuori dall'area regionale interrogabile." });
    return;
  }

  const layerId = layerForPoint(lat, lon);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const upstream = await fetch(makeWmsUrl(layerId, lat, lon), {
      headers: { Accept: "text/plain" },
      signal: controller.signal,
    });
    const body = await upstream.text();
    if (!upstream.ok) {
      sendJson(response, 502, { error: `Il WMS regionale ha risposto HTTP ${upstream.status}.` });
      return;
    }

    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Soil-Layer": layerId,
      "X-Soil-Proxy": "node-same-origin",
    });
    response.end(body);
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    sendJson(response, timedOut ? 504 : 502, {
      error: timedOut
        ? "Il WMS regionale non ha risposto entro 5 secondi."
        : "Impossibile raggiungere il WMS regionale.",
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function handleCreaSoil(request, response) {
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Usa GET per interrogare CREA." });
    return;
  }
  try {
    const { response: upstream, body } = await fetchTextWithTimeout(creaEndpoint);
    if (!upstream.ok) {
      sendJson(response, 502, { error: `CREA ha risposto HTTP ${upstream.status}.`, upstreamStatus: upstream.status });
      return;
    }

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      sendJson(response, 502, { error: "CREA ha risposto, ma il contenuto non è JSON utilizzabile.", upstreamStatus: upstream.status });
      return;
    }
    if (!Array.isArray(data) && (!data || typeof data !== "object" || Object.keys(data).length === 0)) {
      sendJson(response, 502, { error: "CREA non ha restituito dati utilizzabili.", upstreamStatus: upstream.status });
      return;
    }
    sendJson(response, 200, { ok: true, data, upstreamStatus: upstream.status });
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    sendJson(response, timedOut ? 504 : 502, {
      error: timedOut ? "CREA non ha risposto entro 5 secondi." : "Impossibile raggiungere il servizio CREA.",
    });
  }
}

async function handleEsdacSoil(request, response, url) {
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Usa GET per interrogare ESDAC." });
    return;
  }
  const latText = url.searchParams.get("lat");
  const lonText = url.searchParams.get("lon");
  const lat = latText === null || latText.trim() === "" ? NaN : Number(latText);
  const lon = lonText === null || lonText.trim() === "" ? NaN : Number(lonText);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
    sendJson(response, 400, { error: "Coordinate mancanti o fuori dai limiti geografici." });
    return;
  }

  try {
    const capabilitiesUrl = new URL(esdacEndpoint);
    capabilitiesUrl.searchParams.set("SERVICE", "WMS");
    capabilitiesUrl.searchParams.set("VERSION", "1.3.0");
    capabilitiesUrl.searchParams.set("REQUEST", "GetCapabilities");
    const { response: capabilitiesResponse, body: capabilities } = await fetchTextWithTimeout(capabilitiesUrl);
    if (!capabilitiesResponse.ok) {
      sendJson(response, 502, { error: `ESDAC GetCapabilities ha risposto HTTP ${capabilitiesResponse.status}.`, upstreamStatus: capabilitiesResponse.status });
      return;
    }
    const layer = findQueryableEsdacLayer(capabilities);
    if (!layer) {
      sendJson(response, 502, { error: "ESDAC non espone un layer WMS interrogabile." });
      return;
    }

    const infoUrl = makeFeatureInfoUrl(esdacEndpoint, layer.name, lat, lon);
    const { response: infoResponse, body } = await fetchTextWithTimeout(infoUrl);
    if (!infoResponse.ok) {
      sendJson(response, 502, { error: `ESDAC GetFeatureInfo ha risposto HTTP ${infoResponse.status}.`, upstreamStatus: infoResponse.status });
      return;
    }
    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Soil-Layer": layer.name,
      "X-Soil-Proxy": "node-same-origin",
    });
    response.end(body);
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    sendJson(response, timedOut ? 504 : 502, {
      error: timedOut
        ? "ESDAC non ha risposto entro 5 secondi."
        : "Impossibile raggiungere ESDAC (servizio WMS non disponibile o redirect non valido).",
    });
  }
}

function makeSoilGridUrl(lat, lon, property) {
  const url = new URL(soilGridEndpoint);
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("property", property);
  url.searchParams.set("depth", "0-5cm");
  url.searchParams.set("value", "mean");
  return url;
}

async function handleSoilGrid(request, response, url) {
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Usa GET per interrogare SoilGrids." });
    return;
  }
  const latText = url.searchParams.get("lat");
  const lonText = url.searchParams.get("lon");
  const lat = latText === null || latText.trim() === "" ? NaN : Number(latText);
  const lon = lonText === null || lonText.trim() === "" ? NaN : Number(lonText);
  const property = url.searchParams.get("property");
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180
    || !soilGridProperties.has(property)) {
    sendJson(response, 400, { error: "Coordinate o proprietà SoilGrids non valide." });
    return;
  }

  const requestedProperties = await Promise.all(soilGridPropertyOrder.map(async (soilProperty) => {
    const upstreamUrl = makeSoilGridUrl(lat, lon, soilProperty);
    try {
      const { response: upstream, body } = await fetchSoilGridWithRateLimit(upstreamUrl);
      if (!upstream.ok) {
        return {
          layer: null,
          request: {
            property: soilProperty,
            url: upstreamUrl.href,
            status: upstream.status,
            available: false,
            error: `SoilGrids ha risposto HTTP ${upstream.status}${body ? `: ${body.slice(0, 240)}` : "."}`,
          },
        };
      }

      let payload;
      try {
        payload = JSON.parse(body);
      } catch {
        throw new Error("risposta SoilGrids non JSON");
      }
      const layer = payload?.properties?.layers?.find((item) => item.name === soilProperty) || null;
      if (!layer) throw new Error(`proprietà ${soilProperty} assente nella risposta`);
      return {
        layer,
        request: {
          property: soilProperty,
          url: upstreamUrl.href,
          status: upstream.status,
          available: Number.isFinite(soilGridValue(payload, soilProperty)),
          error: null,
        },
      };
    } catch (error) {
      const timedOut = error && error.name === "AbortError";
      return {
        layer: null,
        request: {
          property: soilProperty,
          url: upstreamUrl.href,
          status: timedOut ? 504 : "network error",
          available: false,
          error: timedOut
            ? "SoilGrids non ha risposto entro 5 secondi."
            : `Impossibile raggiungere SoilGrids: ${error.message}`,
        },
      };
    }
  }));
  const layers = requestedProperties.flatMap((result) => result.layer ? [result.layer] : []);
  const errors = requestedProperties.flatMap((result) =>
    result.request.error ? [{ property: result.request.property, message: result.request.error }] : []
  );
  const raw = {
    type: "Feature",
    geometry: { type: "Point", coordinates: [lon, lat] },
    properties: { layers },
  };
  const payload = {
    ok: layers.length > 0,
    fetchedAt: new Date().toISOString(),
    lat,
    lon,
    source: "SoilGrids (ISRIC)",
    raw,
    requests: requestedProperties.map((result) => result.request),
    errors,
  };
  try {
    sendJson(response, layers.length ? 200 : 502, payload);
  } catch (error) {
    sendJson(response, 500, { error: `Errore interno nel proxy SoilGrids: ${error.message}` });
  }
}

function distanceBetweenCoordinatesKm(lat1, lon1, lat2, lon2) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const latitudeDelta = radians(lat2 - lat1);
  const longitudeDelta = radians(lon2 - lon1);
  const haversine = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function parseCsvRow(line) {
  const fields = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      fields.push(field);
      field = "";
    } else {
      field += character;
    }
  }
  fields.push(field);
  return fields;
}

function parseArpaWindCsv(csv) {
  const lines = String(csv).trim().split(/\r?\n/);
  if (lines.length < 2) throw new Error("ARPA non ha restituito osservazioni del vento.");
  const headers = parseCsvRow(lines.shift()).map((header) => header.trim());
  const column = (name) => headers.indexOf(name);
  const indices = {
    date: column("data_ora"),
    mean: column("velocita_vento_avg"),
    max: column("velocita_vento_max"),
    windCode: column("cod_validazione_velocita_vento"),
    direction: column("direzione_vento_gradi"),
    directionCode: column("cod_validazione_direzione_vento"),
  };
  if (Object.values(indices).some((index) => index < 0)) {
    throw new Error("CSV ARPA senza le colonne del vento attese.");
  }

  const toNumber = (value) => {
    if (!value || value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 && number !== -999 ? number : null;
  };
  let meanSum = 0;
  let meanCount = 0;
  let maxGust = null;
  let directionX = 0;
  let directionY = 0;
  let directionCount = 0;
  let periodStart = null;
  let periodEnd = null;

  for (const line of lines) {
    if (!line.trim()) continue;
    const row = parseCsvRow(line);
    if (row[indices.windCode] !== "1") continue;
    const mean = toNumber(row[indices.mean]);
    const maximum = toNumber(row[indices.max]);
    if (mean !== null) {
      meanSum += mean;
      meanCount += 1;
      periodStart = !periodStart || row[indices.date] < periodStart ? row[indices.date] : periodStart;
      periodEnd = !periodEnd || row[indices.date] > periodEnd ? row[indices.date] : periodEnd;
    }
    if (maximum !== null) maxGust = maxGust === null ? maximum : Math.max(maxGust, maximum);

    const direction = toNumber(row[indices.direction]);
    if (row[indices.directionCode] === "1" && direction !== null && direction < 360) {
      const radians = direction * Math.PI / 180;
      const weight = mean !== null && mean > 0 ? mean : 1;
      directionX += Math.cos(radians) * weight;
      directionY += Math.sin(radians) * weight;
      directionCount += 1;
    }
  }
  if (!meanCount && maxGust === null) throw new Error("ARPA non ha restituito misure del vento validate.");

  return {
    meanSpeed: meanCount ? meanSum / meanCount : null,
    maxGust,
    direction: directionCount
      ? (Math.atan2(directionY, directionX) * 180 / Math.PI + 360) % 360
      : null,
    periodStart,
    periodEnd,
  };
}

async function fetchArpaWind(lat, lon) {
  const { response: stationResponse, body: stationBody } =
    await fetchTextWithTimeout(arpaMeteoStationsEndpoint, windFetchTimeoutMs);
  if (!stationResponse.ok) throw new Error(`Elenco stazioni ARPA: HTTP ${stationResponse.status}.`);
  const stationPayload = JSON.parse(stationBody);
  const stations = (stationPayload.features || [])
    .filter((feature) => feature.properties?.rete === "Meteo")
    .map((feature) => {
      const [stationLon, stationLat] = feature.geometry?.coordinates || [];
      return {
        id: String(feature.properties.id_station || ""),
        name: String(feature.properties.comune || feature.properties.indirizzo || "").trim(),
        lat: Number(stationLat),
        lon: Number(stationLon),
      };
    })
    .filter((station) => station.id && station.name && Number.isFinite(station.lat) && Number.isFinite(station.lon))
    .map((station) => ({
      ...station,
      distanceKm: distanceBetweenCoordinatesKm(lat, lon, station.lat, station.lon),
    }))
    .sort((first, second) => first.distanceKm - second.distanceKm);

  const nearest = stations[0];
  if (!nearest || nearest.distanceKm > maxArpaStationDistanceKm) {
    return {
      data: null,
      reason: nearest
        ? `La stazione ARPA più vicina (${nearest.name}) dista ${nearest.distanceKm.toFixed(1)} km.`
        : "Nessuna stazione ARPA della rete Meteo disponibile.",
    };
  }

  const dataUrl = new URL(arpaMeteoDataEndpoint);
  dataUrl.searchParams.set("id_station", nearest.id);
  dataUrl.searchParams.set("year", String(new Date().getFullYear()));
  const { response: dataResponse, body } = await fetchTextWithTimeout(dataUrl, windFetchTimeoutMs);
  if (!dataResponse.ok) throw new Error(`Dati ARPA per ${nearest.name}: HTTP ${dataResponse.status}.`);

  return {
    data: {
      ...parseArpaWindCsv(body),
      source: `ARPA Puglia — ${nearest.name}`,
      sourceId: "arpaWind",
      station: nearest.name,
      stationDistanceKm: Number(nearest.distanceKm.toFixed(1)),
      maxGustLabel: "Massimo registrato da ARPA (serie 30 minuti)",
      units: { speed: "m/s", direction: "°" },
    },
    reason: "",
  };
}

function nasaPowerValue(parameters, name, key = "ANN") {
  const value = Number(parameters?.[name]?.[key]);
  return Number.isFinite(value) && value !== -999 ? value : null;
}

async function fetchNasaPowerWind(lat, lon) {
  const nasaUrl = new URL(nasaPowerWindEndpoint);
  nasaUrl.searchParams.set("parameters", "WS2M,WS2M_MAX,WD2M");
  nasaUrl.searchParams.set("community", "RE");
  nasaUrl.searchParams.set("longitude", String(lon));
  nasaUrl.searchParams.set("latitude", String(lat));
  nasaUrl.searchParams.set("format", "JSON");
  const { response, body } = await fetchTextWithTimeout(nasaUrl, windFetchTimeoutMs);
  if (!response.ok) throw new Error(`NASA POWER ha risposto HTTP ${response.status}.`);
  const payload = JSON.parse(body);
  const parameters = payload?.properties?.parameter || {};
  const monthlyMaxima = Object.entries(parameters.WS2M_MAX || {})
    .filter(([month]) => month !== "ANN")
    .map(([, value]) => Number(value))
    .filter((value) => Number.isFinite(value) && value !== -999);
  const meanSpeed = nasaPowerValue(parameters, "WS2M");
  const maxGust = nasaPowerValue(parameters, "WS2M_MAX")
    ?? (monthlyMaxima.length ? Math.max(...monthlyMaxima) : null);
  const direction = nasaPowerValue(parameters, "WD2M");
  if (meanSpeed === null && maxGust === null && direction === null) {
    throw new Error("NASA POWER non ha restituito valori del vento utilizzabili.");
  }

  return {
    source: "NASA POWER",
    sourceId: "nasaPowerWind",
    meanSpeed,
    maxGust,
    maxGustLabel: "Massimo climatologico WS2M_MAX (non raffica osservata)",
    direction,
    units: { speed: "m/s", direction: "°" },
    period: payload.header?.range || "Climatologia NASA POWER",
  };
}

async function handleWind(request, response, url) {
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Usa GET per interrogare i dati del vento." });
    return;
  }

  const latText = url.searchParams.get("lat");
  const lonText = url.searchParams.get("lon");
  const lat = latText === null || latText.trim() === "" ? NaN : Number(latText);
  const lon = lonText === null || lonText.trim() === "" ? NaN : Number(lonText);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
    sendJson(response, 400, { error: "Coordinate mancanti o fuori dai limiti geografici." });
    return;
  }

  let fallbackReason = "";
  try {
    const arpa = await fetchArpaWind(lat, lon);
    if (arpa.data) {
      const { periodStart, periodEnd } = arpa.data;
      arpa.data.period = periodStart && periodEnd
        ? `${periodStart} – ${periodEnd}`
        : `Serie annuale ${new Date().getFullYear()}`;
      sendJson(response, 200, arpa.data);
      return;
    }
    fallbackReason = arpa.reason;
  } catch (error) {
    fallbackReason = `ARPA Puglia non disponibile: ${error.message}`;
    console.warn("Recupero vento ARPA non riuscito; provo NASA POWER:", error);
  }

  try {
    const nasa = await fetchNasaPowerWind(lat, lon);
    sendJson(response, 200, { ...nasa, fallbackReason });
  } catch (error) {
    console.error("Recupero vento NASA POWER non riuscito:", error);
    sendJson(response, 502, {
      error: "Nessuna fonte del vento ha restituito dati utilizzabili.",
      fallbackReason,
      nasaError: error.message,
    });
  }
}

async function serveStatic(request, response, url) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400);
    response.end("Percorso non valido.");
    return;
  }
  if (pathname.split("/").some((part) => part.startsWith("."))) {
    response.writeHead(404);
    response.end("Non trovato.");
    return;
  }

  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = path.resolve(rootDirectory, relativePath);
  const pathFromRoot = path.relative(rootDirectory, filePath);
  if (pathFromRoot.startsWith("..") || path.isAbsolute(pathFromRoot)) {
    response.writeHead(403);
    response.end("Accesso negato.");
    return;
  }

  try {
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile()) throw new Error("Non è un file.");
    response.writeHead(200, {
      "Cache-Control": "no-cache",
      "Content-Length": stat.size,
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    const stream = fs.createReadStream(filePath);
    stream.on("error", () => {
      if (!response.headersSent) response.writeHead(500);
      response.end();
    });
    stream.pipe(response);
  } catch {
    response.writeHead(404);
    response.end("Non trovato.");
  }
}

const server = http.createServer(async (request, response) => {
  // Basic Auth (escludi /api/ per non bloccare le chiamate interne)
  if (!request.url.startsWith("/api/")) {
    const users = process.env.BASIC_AUTH_USERS
      ? JSON.parse(process.env.BASIC_AUTH_USERS)
      : {};
    const authHeader = request.headers.authorization || "";
    let isAuthorized = false;
    if (authHeader.startsWith("Basic ")) {
      try {
        const [user, pass] = Buffer.from(authHeader.slice(6), "base64").toString().split(":");
        if (users[user] && users[user] === pass) isAuthorized = true;
      } catch (e) { /* header malformato */ }
    }
    if (!isAuthorized) {
      response.writeHead(401, {
        "WWW-Authenticate": 'Basic realm="Erbario Privato"',
        "Content-Type": "text/plain; charset=utf-8"
      });
      response.end("Accesso riservato.");
      return;
    }
  }
  const url = new URL(request.url, "http://localhost");
  if (url.pathname.startsWith("/api/")) setCorsHeaders(request, response);

  if (url.pathname === "/api/puglia-soil") {
    await handlePugliaSoil(request, response, url);
    return;
  }
  if (url.pathname === "/api/crea-soil") {
    await handleCreaSoil(request, response);
    return;
  }
  if (url.pathname === "/api/esdac-soil") {
    await handleEsdacSoil(request, response, url);
    return;
  }
  if (url.pathname === "/api/soilgrids") {
    await handleSoilGrid(request, response, url);
    return;
  }
  if (url.pathname === "/api/wind") {
    await handleWind(request, response, url);
    return;
  }
  if (url.pathname === "/api/gbif-image") {
    await handleGbifImage(request, response, url);
    return;
  }
  if (url.pathname === "/api/admin/plants") {
    await handleAdminPlants(request, response);
    return;
  }
  await serveStatic(request, response, url);
});

const port = process.env.PORT || 8080;
server.listen(port, "0.0.0.0", () => {
  console.log(`Erbario disponibile su http://localhost:${port}`);
});
