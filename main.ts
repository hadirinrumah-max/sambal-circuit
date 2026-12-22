// Sambal Circuit entry builder (Node 22+).
// Copies the static game into out/ and writes a plain-language dossier
// describing the entry. Run: node main.ts
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL(".", import.meta.url).pathname;
const out = join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

function list(dir: string, prefix = ""): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory()
      ? list(p, `${prefix}${name}/`)
      : [`${prefix}${name}`];
  });
}

const dossier = {
  title: "Sambal Circuit",
  kind: "original top-down kart racer, static browser game, no network requests",
  how_to_play:
    "Open game/index.html in a desktop browser. Arrow keys or WASD drive, " +
    "SPACE uses the held item, P pauses, R restarts. Mouse hold also steers.",
  features: [
    "closed circuit with kerbs, grandstand, lake and scenery",
    "6-kart starting grid: player plus 5 AI rivals",
    "3 laps with lap counter, live standings and position HUD",
    "item boxes granting a chili boost, a shield, or an oil slick",
    "countdown start, chequered start/finish line, finish results panel",
    "synth sound effects, pause and instant restart",
  ],
  files: list(out),
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`Sambal Circuit: wrote ${dossier.files.length} files to out/`);
