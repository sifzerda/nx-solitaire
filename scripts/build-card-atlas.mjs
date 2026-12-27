// Run with ImageMagick 7 installed: node scripts/build-card-atlas.mjs
// Original card artwork is retained. Runtime assets are sized for the board's
// maximum ~100 CSS-pixel card width, including high-density displays.
import { readdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const directory = "public/cards";
const files = readdirSync(directory).filter(name => /^(A|[2-9]|10|J|Q|K)[CDHS]\.webp$/.test(name)).sort();
if (files.length !== 52) throw new Error("Expected 52 card faces");
const columns = 8, rows = 7, width = 288, height = 418;
const atlas = "deck-atlas-v1.webp", back = "deck-back-v1.webp";
execFileSync("magick", ["montage", ...files.map(name => `${directory}/${name}`), "-thumbnail", `${width}x${height}!`, "-geometry", `${width}x${height}+0+0`, "-tile", `${columns}x${rows}`, "-background", "white", "-quality", "90", `${directory}/${atlas}`]);
execFileSync("magick", [`${directory}/FDC.webp`, "-resize", "288x", "-quality", "90", `${directory}/${back}`]);
writeFileSync("components/cardAtlas.json", JSON.stringify({ columns, rows, width, height, atlas: `/cards/${atlas}`, back: `/cards/${back}`, files }, null, 2) + "\n");
