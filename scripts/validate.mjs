import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const root = process.cwd();
const htmlPath = resolve(root, "index.html");
assert.ok(existsSync(htmlPath), "index.html não encontrado.");
const html = readFileSync(htmlPath, "utf8");

const localAssets = [
  ...[...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]),
  ...[...html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["']/gi)].map(match => match[1])
].filter(path => !/^(?:https?:)?\/\//i.test(path) && !path.startsWith("data:"));
for (const asset of localAssets) {
  assert.ok(existsSync(resolve(root, asset)), "Recurso local ausente: " + asset);
}

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, "Há IDs duplicados no HTML.");

const jsFiles = [
  "assets/js/data.js",
  "assets/js/settings.js",
  "assets/js/charts.js",
  "assets/js/renderer.js",
  "assets/js/navigation.js",
  "assets/js/app.js"
];
for (const file of jsFiles) {
  assert.ok(existsSync(resolve(root, file)), "Arquivo JavaScript ausente: " + file);
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  assert.equal(result.status, 0, "Erro de sintaxe em " + file + ":\n" + result.stderr);
}

const navigation = readFileSync(resolve(root, "assets/js/navigation.js"), "utf8");
const renderer = readFileSync(resolve(root, "assets/js/renderer.js"), "utf8");
const navKeys = [...navigation.matchAll(/([a-z]+):["'][^"']+["']/g)].map(match => match[1]);
const viewMap = renderer.match(/const views=\{([^}]+)\}/);
assert.ok(viewMap, "Mapa de páginas do Renderer não encontrado.");
for (const key of navKeys) {
  assert.ok(new RegExp("\\b" + key + "\\s*,?").test(viewMap[1]), "Página sem renderização: " + key);
}

console.log("Validação concluída: " + jsFiles.length + " arquivos JS, " + localAssets.length + " recursos locais e " + navKeys.length + " páginas verificadas.");
