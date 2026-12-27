import atlas from "./cardAtlas.json";

export const GAME_ASSET_URLS = Object.freeze([atlas.atlas, atlas.back, "/paper.webp"]);

const faces = new Map(atlas.files.map((file, index) => [
  `/cards/${file}`,
  Object.freeze({
    backgroundImage: `url("${atlas.atlas}")`,
    backgroundSize: `${atlas.columns * 100}% ${atlas.rows * 100}%`,
    backgroundPosition: `${(index % atlas.columns) * 100 / (atlas.columns - 1)}% ${Math.floor(index / atlas.columns) * 100 / (atlas.rows - 1)}%`,
  }),
]));

export function cardFaceStyle(image) {
  return faces.get(image) ?? { backgroundImage: image ? `url("${image}")` : "none", backgroundSize: "contain", backgroundPosition: "center" };
}

// Retain successful image objects for the session; concurrent starts share
// requests and failed assets can be retried without downloading the others.
const loaded = new Map();
let pending;
let ready = false;

export function gameAssetsReady() {
  return ready;
}

function loadImage(url) {
  if (loaded.has(url)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const image = new Image();
    const finish = error => {
      clearTimeout(timer);
      image.onload = null;
      image.onerror = null;
      if (error) reject(error);
      else {
        loaded.set(url, image);
        resolve();
      }
    };
    let decoding = false;
    let settled = false;
    // A timed-out request must not later populate the successful cache.
    const complete = error => {
      if (settled) return;
      settled = true;
      finish(error);
    };
    const timer = setTimeout(() => complete(new Error(`Timed out loading ${url}`)), 30000);
    image.onload = () => {
      if (decoding || settled) return;
      decoding = true;
      if (typeof image.decode !== "function") complete();
      else image.decode().then(() => complete(), complete);
    };
    image.onerror = () => complete(new Error(`Unable to load ${url}`));
    image.src = url;
    if (image.complete && image.naturalWidth) image.onload();
  });
}

export function prepareGameAssets() {
  if (ready) return Promise.resolve();
  if (!pending) {
    // Wait for every request to settle before allowing retries.
    pending = Promise.allSettled(GAME_ASSET_URLS.map(loadImage)).then(results => {
      const failed = results.find(result => result.status === "rejected");
      if (failed) throw failed.reason;
      ready = true;
    }).finally(() => { pending = undefined; });
  }
  return pending;
}
