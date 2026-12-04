document.addEventListener("DOMContentLoaded",()=>{
  const clock=document.getElementById("clock"),search=document.getElementById("global-search"),refreshButton=document.getElementById("refresh-button");
  let timer=null,paused=false;
  function toast(message){const region=document.getElementById("toast-region"),node=document.createElement("div");node.className="toast";node.textContent=message;region.appendChild(node);setTimeout(()=>node.remove(),3200);}
  function tickClock(){clock.textContent=new Date().toLocaleTimeString("pt-BR");}
  function refresh(){DataSimulator.refresh();Renderer.render(Navigation.current);toast("Amostras demonstrativas atualizadas.");}
  function startTimer(){if(timer)clearInterval(timer);timer=setInterval(()=>{if(!paused){DataSimulator.refresh();if(["dashboard","monitoring","network","analysis","servers","activities"].includes(Navigation.current))Renderer.render(Navigation.current);}},SettingsManager.settings.updateInterval);}
  function csvDownload(name,rows){const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(";")).join("\r\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);toast("Relatório exportado.");}
  document.addEventListener("click",event=>{const button=event.target.closest("[data-action]");if(!button)return;const action=button.dataset.action;try{
    if(action==="refresh")refresh();
    if(action==="save-settings"){const interval=Number(document.getElementById("update-interval").value),animations=document.getElementById("animations").value==="true";SettingsManager.save({updateInterval:interval,animationsEnabled:animations});document.body.classList.toggle("no-motion",!animations);startTimer();Renderer.render("settings");toast("Configurações salvas neste navegador.");}
    if(action==="reset-settings"){SettingsManager.save(SettingsManager.defaults);startTimer();Renderer.render("settings");toast("Preferências restauradas.");}
    if(action==="export-servers"){const servers=DataSimulator.getServers();csvDownload("nexus-servidores-demo.csv",[["Servidor","Região","Status","CPU (%)","Memória (%)","Uptime"],...servers.map(s=>[s.name,s.region,s.status,s.cpu,s.memory,s.uptime])]);}
    if(action==="export-metrics"){const h=DataSimulator.history;csvDownload("nexus-metricas-demo.csv",[["Amostra","CPU (%)","Memória (%)","Rede (KB/s)"],...h.cpu.map((v,i)=>[i+1,v,h.memory[i],h.network[i]])]);}
  }catch(error){toast(error.message||"Não foi possível concluir a ação.");}});
  search.addEventListener("input",()=>Renderer.filter(search.value));
  refreshButton.addEventListener("click",refresh);
  window.addEventListener("settingsUpdated",startTimer);
  window.addEventListener("resize",()=>Renderer.render(Navigation.current));
  tickClock();setInterval(tickClock,1000);
  document.body.classList.toggle("no-motion",!SettingsManager.settings.animationsEnabled);
  Navigation.init();startTimer();
  console.info("NEXUS inicializado. Modo demonstrativo ativo; nenhuma telemetria real conectada.");
});