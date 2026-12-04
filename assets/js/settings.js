const SettingsManager = (() => {
  const defaults = { updateInterval: 3000, animationsEnabled: true, theme: "dark" };
  let settings = { ...defaults };

  function normalize(value) {
    const interval = Number(value.updateInterval);
    return {
      ...defaults,
      updateInterval: Number.isFinite(interval) && interval >= 1000 && interval <= 60000
        ? Math.round(interval) : defaults.updateInterval,
      animationsEnabled: typeof value.animationsEnabled === "boolean"
        ? value.animationsEnabled : defaults.animationsEnabled
    };
  }

  function read() {
    try {
      const raw = localStorage.getItem("nexus_settings");
      settings = raw ? normalize(JSON.parse(raw)) : { ...defaults };
    } catch (error) {
      console.warn("Não foi possível ler as preferências locais.", error);
      settings = { ...defaults };
    }
  }

  function save(changes) {
    const next = normalize({ ...settings, ...changes });
    if (changes.updateInterval !== undefined) {
      const requested = Number(changes.updateInterval);
      if (!Number.isFinite(requested) || requested < 1000 || requested > 60000) {
        throw new Error("O intervalo deve ficar entre 1.000 e 60.000 ms.");
      }
    }
    try {
      localStorage.setItem("nexus_settings", JSON.stringify(next));
    } catch (error) {
      throw new Error("O navegador não permitiu salvar as preferências.");
    }
    settings = next;
    window.dispatchEvent(new CustomEvent("settingsUpdated", { detail: { ...settings } }));
    return { ...settings };
  }

  read();
  return {
    get settings() { return { ...settings }; },
    save,
    defaults: { ...defaults }
  };
})();
