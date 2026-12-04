const NexusCharts = {
    drawLineChart: (canvasId, dataPoints, color) => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        // Ajuste para alta densidade (Retina)
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;

        ctx.clearRect(0, 0, width, height);

        // Desenhar Fundo
        ctx.fillStyle = 'rgba(255,255,255,0.02)';
        ctx.fillRect(0, 0, width, height);

        // Desenhar Linha
        ctx.beginPath();
        ctx.strokeStyle = color || '#00f2ff';
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';

        const stepX = width / (dataPoints.length - 1);

        dataPoints.forEach((point, i) => {
            const x = i * stepX;
            const y = height - (point / 100 * height);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });

        ctx.stroke();

        // Gradiente sob a linha
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, color.replace(')', ', 0.3)').replace('rgb', 'rgba'));
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fill();
    }
};
