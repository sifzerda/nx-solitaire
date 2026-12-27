import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createDeck } from "../components/createGame";
import atlas from "../components/cardAtlas.json";
import { cardFaceStyle, GAME_ASSET_URLS } from "../components/gameAssets";

test("all 52 card faces use unique positions in the same atlas", () => {
  const styles = createDeck().map(card => cardFaceStyle(card.image));
  expect(atlas.files).toHaveLength(52);
  expect(new Set(styles.map(style => style.backgroundPosition)).size).toBe(52);
  for (const style of styles) {
    expect(style.backgroundImage).toBe(`url("${atlas.atlas}")`);
    expect(style.backgroundSize).toBe("800% 700%");
  }
  expect(cardFaceStyle("/test.webp").backgroundImage).toBe('url("/test.webp")');
});

test("three startup assets exist and are smaller than the original complete deck", () => {
  const path = url => join(process.cwd(), "public", url);
  const original = [...createDeck().map(card => card.image), "/cards/FDC.webp", "/paper.webp"];
  const sum = urls => urls.reduce((total, url) => total + statSync(path(url)).size, 0);
  expect(GAME_ASSET_URLS).toHaveLength(3);
  expect(sum(GAME_ASSET_URLS)).toBeLessThan(sum(original));
  for (const url of GAME_ASSET_URLS) {
    const bytes = readFileSync(path(url));
    expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
  }
});

describe("asset preparation", () => {
  let originalImage, requests;
  beforeEach(() => {
    jest.resetModules();
    originalImage = global.Image;
    requests = [];
    global.Image = class {
      constructor() {
        this.decode = jest.fn(() => Promise.resolve());
        requests.push(this);
      }
    };
  });
  afterEach(() => { global.Image = originalImage; });

  test("concurrent calls share requests and wait for decoding; later calls use cached assets", async () => {
    const { prepareGameAssets, gameAssetsReady } = require("../components/gameAssets");
    let resolveDecode;
    const first = prepareGameAssets();
    expect(prepareGameAssets()).toBe(first);
    expect(requests).toHaveLength(3);
    requests[0].decode.mockImplementation(() => new Promise(resolve => { resolveDecode = resolve; }));
    requests.forEach(image => image.onload());
    expect(gameAssetsReady()).toBe(false);
    resolveDecode();
    await first;
    expect(gameAssetsReady()).toBe(true);
    await prepareGameAssets();
    expect(requests).toHaveLength(3);
  });

  test("a failed asset is retried without requesting successful assets again", async () => {
    const { prepareGameAssets, gameAssetsReady } = require("../components/gameAssets");
    const first = prepareGameAssets();
    requests[0].onerror();
    requests.slice(1).forEach(image => image.onload());
    await expect(first).rejects.toThrow("Unable to load");
    expect(gameAssetsReady()).toBe(false);
    const second = prepareGameAssets();
    expect(requests).toHaveLength(4);
    expect(requests[3].src).toBe(requests[0].src);
    requests[3].onload();
    await second;
    expect(gameAssetsReady()).toBe(true);
  });
});
