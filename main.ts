// Beach Picnic — Spot the Difference (make.fun entry point, Node 22)
// Hands the game in: copies game/ and screenshots/ beside this file to /output
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader) and writes
// /output/dossier.json with buildDossier from the kit's vendor/makefun-game.ts.
// The playable game is the static page in game/index.html (offline, no network):
// two canvas beach scenes with 7 differences to find by mouse or keyboard.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const gamePath = join(root, "game", "index.html");
if (!existsSync(gamePath)) {
  console.error("missing game/index.html");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("Beach Picnic spot-the-difference: game, screenshots and dossier.json written to " + out);
