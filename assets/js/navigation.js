const Navigation = (() => {
  const labels={dashboard:"Visão geral",monitoring:"Monitoramento",servers:"Servidores",network:"Rede",analysis:"Análises",activities:"Atividades",reports:"Relatórios",settings:"Configurações"};
  let current="dashboard";
  function navigate(page){if(!labels[page])page="dashboard";current=page;document.querySelectorAll("[data-page]").forEach(link=>{const active=link.dataset.page===page;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");});document.getElementById("current-section").textContent=labels[page];Renderer.render(page);document.getElementById("page-content").focus({preventScroll:true});}
  function init(){document.querySelectorAll("[data-page]").forEach(link=>link.addEventListener("click",event=>{event.preventDefault();const page=link.dataset.page;if(location.hash!=="#"+page)history.replaceState(null,"","#"+page);navigate(page);}));window.addEventListener("hashchange",()=>navigate(location.hash.slice(1)));navigate(location.hash.slice(1)||"dashboard");}
  return {init,navigate,get current(){return current;},labels};
})();