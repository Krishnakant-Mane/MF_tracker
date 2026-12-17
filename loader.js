// Lazy loader for the split MF Tracker JSON files.
const RAW_BASE =
  "https://raw.githubusercontent.com/Krishnakant-Mane/MF_tracker/main/";

const cache = new Map();

export async function loadJson(path) {
  if (!cache.has(path)) {
    const promise = fetch(`${RAW_BASE}${path}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
        return res.json();
      })
      .catch((err) => {
        cache.delete(path);
        throw err;
      });
    cache.set(path, promise);
  }
  return cache.get(path);
}

// Small/common data needed to initialize the dashboard.
export async function loadDashboardCore() {
  const [config, funds, shared, securities] = await Promise.all([
    loadJson("data/config.json"),
    loadJson("data/funds.json"),
    loadJson("data/shared.json"),
    loadJson("data/securities.json"),
  ]);
  return { config, funds, shared, securities };
}

export function loadIndices() {
  return loadJson("data/indices.json");
}

const CATEGORIES = new Set([
  "contra", "divyield", "flexi", "hybrid", "hybrid_debt",
  "hybrid_index", "hybrid_nav", "mid", "multi", "sect_bfsi",
  "sect_consumption", "sect_health", "sect_infra", "sect_mfg",
  "sect_psu", "sect_tech", "small", "thematic", "value",
]);

export function loadCategory(category) {
  if (!CATEGORIES.has(category)) throw new Error(`Unknown category: ${category}`);
  return loadJson(`data/cat/${category}.json`);
}
