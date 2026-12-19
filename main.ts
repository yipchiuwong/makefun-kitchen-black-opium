// Kitchen Perfumery: inspired-by Black Opium recipe (<=1000 chars).
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

const entry = [
  "Inspired-by Black Opium kitchen perfume, 30.00g batch (~13% oils)",
  "Top: pear fragrance oil 0.35g, pink pepper oil 0.15g, orange blossom absolute 0.45g. Heart: black coffee fragrance oil 0.85g, jasmine absolute 0.55g. Base: vanilla absolute 1.05g, patchouli oil 0.25g, cedarwood oil 0.25g. Plus perfumer's alcohol (96% ethanol) 26.10g.",
  "Mix: on a 0.01g scale, weigh base oils into a clean dark-glass bottle, then heart, then top. Add alcohol slowly, cap, shake 30 seconds.",
  "Macerate cool and dark 3-4 weeks; shake gently daily in week 1, then every few days. Rest 48h and blotter-test: pear/pink-pepper sparkle over jasmine/orange-blossom white flowers, black-coffee heart, vanilla-patchouli-cedar dry-down. Too sweet next batch: cut vanilla 0.10g, add 0.10g alcohol.",
  "Safety: skin-safe oils only, within supplier limits; gloves on, alcohol away from flame. Patch-test 1 drop inside elbow for 24-48h; skip if itch/redness. Avoid eyes/broken skin; label/date, keep from children.",
].join("\n");

writeFileSync(out + "/entry.txt", entry + "\n");
console.log(`entry chars (incl. trailing newline): ${entry.length + 1}`);
