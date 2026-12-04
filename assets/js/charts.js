const NexusCharts = {
  drawMultiLineChart(id, series) {
    const canvas = document.getElementById(id);
    if (!canvas || !Array.isArray(series) || !series.length) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width, h = rect.height, pad = 22;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(145,166,194,.18)";
    for (let i = 0; i < 4; i++) {
      const y = pad + i * (h - pad * 1.5) / 3;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - 5, y); ctx.stroke();
    }
    series.forEach(item => {
      const values = (Array.isArray(item.values) ? item.values : []).map(Number).filter(Number.isFinite);
      if (!values.length) return;
      const coords = values.map((value, i) => ({
        x: pad + i * (w - pad - 8) / Math.max(1, values.length - 1),
        y: h - pad - Math.max(0, Math.min(100, value)) / 100 * (h - pad * 1.7)
      }));
      ctx.beginPath();
      coords.forEach((point, i) => i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
      ctx.strokeStyle = item.color || "#39d9ee";
      ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
    });
  },

  drawLineChart(id, points, color = "#39d9ee", suffix = "%") {
    const canvas = document.getElementById(id);
    if (!canvas || !Array.isArray(points) || !points.length) return;
    const values = points.map(Number).filter(Number.isFinite);
    if (!values.length) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width, h = rect.height, pad = 22;
    const min = Math.min(0, ...values);
    // Escala adaptável: também funciona para tráfego em centenas ou milhares de KB/s.
    const max = Math.max(100, ...values);
    const range = Math.max(1, max - min);
    ctx.clearRect(0, 0, w, h);
    ctx.font = "10px system-ui";
    ctx.fillStyle = "#8193ac";
    ctx.strokeStyle = "rgba(145,166,194,.18)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const y = pad + i * (h - pad * 1.5) / 3;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - 5, y); ctx.stroke();
    }
    const coords = values.map((value, i) => ({
      x: pad + i * (w - pad - 8) / Math.max(1, values.length - 1),
      y: h - pad - (value - min) / range * (h - pad * 1.7)
    }));
    const gradient = ctx.createLinearGradient(0, pad, 0, h);
    gradient.addColorStop(0, color + "44");
    gradient.addColorStop(1, color + "00");
    ctx.beginPath();
    coords.forEach((point, i) => i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    const last = coords[coords.length - 1];
    ctx.lineTo(last.x, h - pad); ctx.lineTo(coords[0].x, h - pad); ctx.closePath();
    ctx.fillStyle = gradient; ctx.fill();
    ctx.beginPath();
    coords.forEach((point, i) => i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.arc(last.x, last.y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.fillStyle = "#a7b8ce";
    ctx.fillText(Math.round(values[values.length - 1]) + suffix, Math.max(pad, last.x - 48), Math.max(12, last.y - 10));
  }
};
