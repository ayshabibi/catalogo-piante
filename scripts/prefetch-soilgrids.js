const fs = require("node:fs/promises");
const path = require("node:path");

const rootDirectory = path.resolve(__dirname, "..");
const outputDirectory = path.join(rootDirectory, "data", "soilgrids");
const endpoint = "https://rest.isric.org/soilgrids/v2.0/properties/query";
const properties = ["phh2o", "clay", "sand", "soc", "cec"];
const locations = [
  { name: "Bari", lat: 41.12, lon: 16.87 },
  { name: "Area coperta", lat: 40.95, lon: 16.8 },
  { name: "Milano", lat: 45.46, lon: 9.19 },
  { name: "Palermo", lat: 38.12, lon: 13.36 },
];

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function roundedCoordinate(value) {
  return Number(value.toFixed(3));
}

function layerForProperty(payload, property) {
  return payload?.properties?.layers?.find((layer) => layer.name === property) || null;
}

function hasFiniteMean(layer) {
  const depth = layer?.depths?.find((item) => item.label === "0-5cm") || layer?.depths?.[0];
  const value = depth?.values?.mean;
  return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
}

async function fetchProperty(lat, lon, property) {
  const url = new URL(endpoint);
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("property", property);
  url.searchParams.set("depth", "0-5cm");
  url.searchParams.set("value", "mean");

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10000),
  });
  const body = await response.text();
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}${body ? `: ${body.slice(0, 240)}` : ""}`);
    error.status = response.status;
    throw error;
  }

  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    throw new Error("risposta SoilGrids non JSON");
  }
  const layer = layerForProperty(payload, property);
  if (!layer) throw new Error(`proprietà ${property} assente nella risposta`);
  return { layer, url: url.href, status: response.status };
}

async function main() {
  await fs.mkdir(outputDirectory, { recursive: true });
  let ok = 0;
  let ko = 0;
  let requestCount = 0;

  for (const location of locations) {
    const lat = roundedCoordinate(location.lat);
    const lon = roundedCoordinate(location.lon);
    console.log(`Fetching ${location.name} (${lat}, ${lon})...`);

    const layers = [];
    const errors = [];
    const requests = [];
    for (const property of properties) {
      if (requestCount > 0) await sleep(1200);
      requestCount += 1;
      try {
        const result = await fetchProperty(lat, lon, property);
        layers.push(result.layer);
        requests.push({
          property,
          url: result.url,
          status: result.status,
          requestSucceeded: true,
          available: hasFiniteMean(result.layer),
        });
      } catch (error) {
        const url = new URL(endpoint);
        url.searchParams.set("lon", String(lon));
        url.searchParams.set("lat", String(lat));
        url.searchParams.set("property", property);
        url.searchParams.set("depth", "0-5cm");
        url.searchParams.set("value", "mean");
        const message = error instanceof Error ? error.message : String(error);
        errors.push({ property, message });
        requests.push({
          property,
          url: url.href,
          status: Number.isFinite(error.status) ? error.status : "request error",
          requestSucceeded: false,
          available: false,
          error: message,
        });
      }
    }

    if (layers.length === 0) {
      ko += 1;
      const failures = errors.map(({ property, message }) => `${property} (${message})`).join("; ");
      console.error(`Errore per ${location.name}: nessuna proprietà SoilGrids recuperabile; nessun file creato. ${failures}`);
      continue;
    }

    const payload = {
      fetchedAt: new Date().toISOString(),
      lat,
      lon,
      name: location.name,
      source: "SoilGrids (ISRIC)",
      raw: {
        type: "Feature",
        geometry: { type: "Point", coordinates: [lon, lat] },
        properties: { layers },
      },
      requests,
      errors,
    };
    const filePath = path.join(outputDirectory, `${lat}_${lon}.json`);
    await fs.writeFile(filePath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(`Salvato: ${path.relative(rootDirectory, filePath)}`);

    if (errors.length) {
      ko += 1;
      console.error(`Errore per ${location.name}: ${errors.map(({ property, message }) => `${property} (${message})`).join("; ")}`);
    } else {
      ok += 1;
    }
  }

  console.log(`Riepilogo SoilGrids: ok=${ok}, ko=${ko}`);
  if (ko > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`Errore nello script di pre-download: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
