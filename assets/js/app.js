document.addEventListener("DOMContentLoaded", () => {
  const clock = document.getElementById("clock");
  const search = document.getElementById("global-search");
  const refreshButton = document.getElementById("refresh-button");
  let timer = null;

  function toast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    region.appendChild(node);
    setTimeout(() => node.remove(), 3200);
  }

  function tickClock() {
    if (clock) clock.textContent = new Date().toLocaleTimeString("pt-BR");
  }

  function refresh() {
    DataSimulator.refresh();
    Renderer.render(Navigation.current);
    if (search) Renderer.filter(search.value);
    toast("Amostras demonstrativas atualizadas.");
  }

  function startTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
      DataSimulator.refresh();
      if (["dashboard", "monitoring", "network", "analysis", "servers", "activities"].includes(Navigation.current)) {
        Renderer.render(Navigation.current);
        if (search) Renderer.filter(search.value);
      }
    }, SettingsManager.settings.updateInterval);
  }

  function csvDownload(name, rows) {
    const csv = rows.map(row => row.map(value =>
      '"' + String(value ?? "").replace(/"/g, '""') + '"'
    ).join(";")).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    // Revogar imediatamente pode interromper o download em alguns navegadores móveis.
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast("Relatório exportado.");
  }

  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const button = target?.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    try {
      if (action === "refresh") refresh();
      if (action === "save-settings") {
        const intervalInput = document.getElementById("update-interval");
        const animationInput = document.getElementById("animations");
        if (!intervalInput || !animationInput) throw new Error("Não foi possível localizar os campos de configuração.");
        const interval = Number(intervalInput.value);
        const animations = animationInput.value === "true";
        SettingsManager.save({ updateInterval: interval, animationsEnabled: animations });
        document.body.classList.toggle("no-motion", !animations);
        startTimer();
        Renderer.render("settings");
        toast("Configurações salvas neste navegador.");
      }
      if (action === "reset-settings") {
        SettingsManager.save(SettingsManager.defaults);
        document.body.classList.toggle("no-motion", !SettingsManager.settings.animationsEnabled);
        startTimer();
        Renderer.render("settings");
        toast("Preferências restauradas.");
      }
      if (action === "export-servers") {
        const servers = DataSimulator.getServers();
        csvDownload("nexus-servidores-demo.csv", [
          ["Servidor", "Região", "Status", "CPU (%)", "Memória (%)", "Uptime"],
          ...servers.map(server => [server.name, server.region, server.status, server.cpu, server.memory, server.uptime])
        ]);
      }
      if (action === "export-metrics") {
        const history = DataSimulator.history;
        csvDownload("nexus-metricas-demo.csv", [
          ["Amostra", "CPU (%)", "Memória (%)", "Rede (KB/s)"],
          ...history.cpu.map((value, index) => [index + 1, value, history.memory[index], history.network[index]])
        ]);
      }
    } catch (error) {
      toast(error.message || "Não foi possível concluir a ação.");
    }
  });

  if (search) search.addEventListener("input", () => Renderer.filter(search.value));
  if (refreshButton) refreshButton.addEventListener("click", refresh);
  window.addEventListener("settingsUpdated", startTimer);
  window.addEventListener("resize", () => {
    Renderer.render(Navigation.current);
    if (search) Renderer.filter(search.value);
  });

  tickClock();
  setInterval(tickClock, 1000);
  document.body.classList.toggle("no-motion", !SettingsManager.settings.animationsEnabled);
  Navigation.init();
  startTimer();
  console.info("NEXUS inicializado. Modo demonstrativo ativo; nenhuma telemetria real conectada.");
});
