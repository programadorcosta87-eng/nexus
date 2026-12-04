import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";

const root = process.cwd();
const read = path => readFileSync(resolve(root, path), "utf8");
const events = [];
const store = new Map();
const canvasCalls = [];
const canvasContext = {
  setTransform() {}, clearRect() {}, beginPath() {},
  moveTo(x, y) { canvasCalls.push([x, y]); },
  lineTo(x, y) { canvasCalls.push([x, y]); },
  stroke() {}, fill() {}, closePath() {}, arc() {}, fillText() {},
  createLinearGradient() { return { addColorStop() {} }; }
};
const canvas = {
  width: 0, height: 0,
  getBoundingClientRect() { return { width: 320, height: 180 }; },
  getContext() { return canvasContext; }
};
const page = { innerHTML: "", focus() {} };
const context = vm.createContext({
  console,
  Math,
  Date,
  document: {
    getElementById(id) { return id === "page-content" ? page : id.endsWith("-chart") ? canvas : null; },
    querySelectorAll() { return []; }
  },
  window: {
    devicePixelRatio: 1,
    dispatchEvent(event) { events.push(event); }
  },
  CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
  localStorage: {
    getItem(key) { return store.has(key) ? store.get(key) : null; },
    setItem(key, value) { store.set(key, value); }
  }
});

vm.runInContext(read("assets/js/data.js"), context);
const initial = vm.runInContext("DataSimulator.snapshot()", context);
assert.equal(initial.servers.length, 4, "Inventário demonstrativo deve conter quatro servidores.");
vm.runInContext("DataSimulator.refresh()", context);
const refreshed = vm.runInContext("DataSimulator.snapshot()", context);
assert.equal(refreshed.history.cpu.length, 13, "Atualização deve acrescentar uma amostra.");
assert.ok(Number.isFinite(refreshed.cpu) && refreshed.cpu >= 5 && refreshed.cpu <= 95, "CPU fora dos limites esperados.");

vm.runInContext(read("assets/js/settings.js"), context);
assert.equal(vm.runInContext("SettingsManager.settings.updateInterval", context), 3000);
vm.runInContext("SettingsManager.save({ updateInterval: 5000, animationsEnabled: false })", context);
assert.equal(JSON.parse(store.get("nexus_settings")).updateInterval, 5000, "Preferência não foi persistida.");
assert.equal(events.length, 1, "Evento de atualização das configurações não foi emitido.");
assert.throws(() => vm.runInContext("SettingsManager.save({ updateInterval: 999 })", context), /intervalo/i);

vm.runInContext(read("assets/js/charts.js"), context);
canvasCalls.length = 0;
vm.runInContext('NexusCharts.drawLineChart("network-chart", [120, 250, 500], "#39d9ee", " KB/s")', context);
const yValues = canvasCalls.map(point => point[1]);
assert.ok(yValues.length > 0, "Gráfico de rede não desenhou pontos.");
assert.ok(Math.min(...yValues) >= 0 && Math.max(...yValues) <= 180, "Gráfico de rede desenhou pontos fora do canvas.");

vm.runInContext(read("assets/js/renderer.js"), context);
for (const route of ["dashboard", "monitoring", "servers", "network", "analysis", "activities", "reports", "settings"]) {
  vm.runInContext("Renderer.render(" + JSON.stringify(route) + ")", context);
  assert.ok(page.innerHTML.includes("<h1>"), "Página sem título renderizado: " + route);
}

console.log("Testes de execução concluídos: simulador, preferências, validação de limites, escala do gráfico e oito páginas.");
