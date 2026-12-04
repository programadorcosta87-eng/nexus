const DataSimulator = (() => {
  const history = { cpu:[22,28,25,34,31,42,36,39,33,45,40,37], memory:[48,49,50,52,51,54,53,55,54,57,56,55], network:[120,145,132,180,165,210,195,230,205,250,225,240] };
  const servers = [
    {id:1,name:"NEXUS-CORE-01",region:"São Paulo, BR",status:"Online",cpu:32,memory:58,uptime:"18d 04h"},
    {id:2,name:"NEXUS-API-02",region:"Rio de Janeiro, BR",status:"Online",cpu:47,memory:64,uptime:"12d 11h"},
    {id:3,name:"NEXUS-DB-01",region:"São Paulo, BR",status:"Atenção",cpu:76,memory:82,uptime:"6d 02h"},
    {id:4,name:"NEXUS-WORKER-03",region:"Salvador, BR",status:"Online",cpu:21,memory:44,uptime:"24d 19h"}
  ];
  const activities = [];
  function sample(){return Math.max(5,Math.min(95,Math.round(30+Math.random()*35)));}
  function push(key,value,max=24){history[key].push(value);if(history[key].length>max)history[key].shift();}
  function refresh(){
    const cpu=sample(),memory=Math.round(42+Math.random()*35),network=Math.round(100+Math.random()*420);
    push("cpu",cpu);push("memory",memory);push("network",network);
    servers.forEach(s=>{if(s.status!=="Offline"){s.cpu=Math.max(5,Math.min(95,Math.round(s.cpu+(Math.random()*14-7))));s.memory=Math.max(25,Math.min(94,Math.round(s.memory+(Math.random()*8-4))));}});
    activities.unshift({title:"Amostra demonstrativa atualizada",detail:"Indicadores locais foram recalculados.",time:new Date().toLocaleTimeString("pt-BR")});
    if(activities.length>12)activities.pop();
    return snapshot();
  }
  function snapshot(){return {history,servers,activities,cpu:history.cpu.at(-1),memory:history.memory.at(-1),network:history.network.at(-1)};}
  function getServers(){return servers.map(s=>({...s}));}
  function getActivities(){return activities.slice();}
  return {history,refresh,snapshot,getServers,getActivities};
})();