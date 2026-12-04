const NexusCharts = {
  drawMultiLineChart(id,series){
    const canvas=document.getElementById(id);if(!canvas||!series?.length)return;const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);const ctx=canvas.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);const w=rect.width,h=rect.height,pad=22;ctx.clearRect(0,0,w,h);ctx.strokeStyle="rgba(145,166,194,.13)";for(let i=0;i<4;i++){const y=pad+i*(h-pad*1.5)/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-5,y);ctx.stroke();}series.forEach(item=>{const vals=item.values.map(Number);const coords=vals.map((v,i)=>({x:pad+i*(w-pad-8)/Math.max(1,vals.length-1),y:h-pad-v/100*(h-pad*1.7)}));ctx.beginPath();coords.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.strokeStyle=item.color;ctx.lineWidth=2.5;ctx.lineJoin="round";ctx.stroke();});
  },
  drawLineChart(id,points,color="#39d9ee",suffix="%"){
    const canvas=document.getElementById(id);if(!canvas||!Array.isArray(points)||!points.length)return;
    const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);
    const ctx=canvas.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);
    const w=rect.width,h=rect.height,pad=22,values=points.map(Number).filter(Number.isFinite);if(!values.length)return;
    const min=Math.min(0,...values),max=Math.max(100,...values),range=Math.max(1,max-min);
    ctx.clearRect(0,0,w,h);ctx.font="10px system-ui";ctx.fillStyle="#8193ac";ctx.strokeStyle="rgba(145,166,194,.13)";ctx.lineWidth=1;
    for(let i=0;i<4;i++){const y=pad+i*(h-pad*1.5)/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-5,y);ctx.stroke();}
    const coords=values.map((v,i)=>({x:pad+i*(w-pad-8)/Math.max(1,values.length-1),y:h-pad-(v-min)/range*(h-pad*1.7)}));
    const gradient=ctx.createLinearGradient(0,pad,0,h);gradient.addColorStop(0,color+"44");gradient.addColorStop(1,color+"00");
    ctx.beginPath();coords.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.lineTo(coords.at(-1).x,h-pad);ctx.lineTo(coords[0].x,h-pad);ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
    ctx.beginPath();coords.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.lineJoin="round";ctx.lineCap="round";ctx.stroke();
    const last=coords.at(-1);ctx.beginPath();ctx.arc(last.x,last.y,3.5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
    ctx.fillStyle="#a7b8ce";ctx.fillText(Math.round(values.at(-1))+suffix,Math.max(pad,last.x-34),Math.max(12,last.y-10));
  }
};