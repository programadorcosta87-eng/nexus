const SettingsManager = (() => {
  const defaults={updateInterval:3000,animationsEnabled:true,theme:"dark"};
  let settings={...defaults};
  function read(){try{const raw=localStorage.getItem("nexus_settings");if(raw){const parsed=JSON.parse(raw);settings={...defaults,...parsed};}}catch(error){console.warn("Não foi possível ler as preferências locais.",error);settings={...defaults};}}
  function save(changes){const next={...settings,...changes};const interval=Number(next.updateInterval);if(!Number.isFinite(interval)||interval<1000||interval>60000)throw new Error("O intervalo deve ficar entre 1.000 e 60.000 ms.");next.updateInterval=Math.round(interval);settings=next;try{localStorage.setItem("nexus_settings",JSON.stringify(settings));}catch(error){throw new Error("O navegador não permitiu salvar as preferências.");}window.dispatchEvent(new CustomEvent("settingsUpdated",{detail:{...settings}}));return {...settings};}
  read();
  return {get settings(){return {...settings};},save,defaults:{...defaults}};
})();