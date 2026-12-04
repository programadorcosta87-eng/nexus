const Renderer = {
    renderDashboard: () => {
        const pageContent = document.getElementById('page-content');
        pageContent.innerHTML = `
            <h1>Visão Geral</h1>
            <div class="dashboard-grid">
                <div class="card">
                    <div class="card-title">CPU</div>
                    <div class="card-value" id="cpu-value">${DataSimulator.history.cpu[DataSimulator.history.cpu.length - 1]}%</div>
                    <div class="chart-container"><canvas id="cpu-chart"></canvas></div>
                </div>
                <div class="card">
                    <div class="card-title">Memória</div>
                    <div class="card-value" id="mem-value">${DataSimulator.history.memory[DataSimulator.history.memory.length - 1]}%</div>
                    <div class="chart-container"><canvas id="mem-chart"></canvas></div>
                </div>
            </div>
        `;

        Renderer.updateDashboardCharts();
    },

    updateDashboardCharts: () => {
        NexusCharts.drawLineChart('cpu-chart', DataSimulator.history.cpu, 'rgb(0, 242, 255)');
        NexusCharts.drawLineChart('mem-chart', DataSimulator.history.memory, 'rgb(255, 0, 255)');
    },

    renderServers: () => {
        const pageContent = document.getElementById('page-content');
        const servers = DataSimulator.getServers();

        pageContent.innerHTML = '<h1>Servidores</h1><table class="data-table"><thead><tr><th style="border-radius: var(--radius) 0 0 var(--radius);">Nome</th><th>Status</th><th>CPU</th><th style="border-radius: 0 var(--radius) var(--radius) 0;">Memória</th></tr></thead><tbody id="server-table-body"></tbody></table>';

        const tbody = document.getElementById('server-table-body');

        servers.forEach(s => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight:600;">${s.name}</td>
                <td><span class="status-badge ${s.status.toLowerCase()}">${s.status}</span></td>
                <td>${s.cpu}%</td>
                <td>${s.mem}%</td>
            `;
            tbody.appendChild(tr);
        });
    },

    renderSettings: () => {
        const pageContent = document.getElementById('page-content');
        pageContent.innerHTML = `
            <h1>Configurações</h1>
            <div class="card" style="max-width: 500px;">
                <h3 style="margin-bottom: 20px; color: var(--primary);">Preferências do Sistema</h3>
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 10px; color: var(--text-dim);">Intervalo de Atualização (ms):</label>
                    <input type="number" id="update-interval" value="${SettingsManager.settings.updateInterval}" class="input-field">
                </div>
                <button id="save-settings" class="btn btn-primary">Salvar Alterações</button>
            </div>
        `;

        document.getElementById('save-settings').addEventListener('click', () => {
            const interval = parseInt(document.getElementById('update-interval').value);
            SettingsManager.save({ updateInterval: interval });

            // Feedback Visual
            const btn = document.getElementById('save-settings');
            const originalText = btn.textContent;
            btn.textContent = 'Salvo!';
            btn.style.backgroundColor = '#00ff64';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
            }, 2000);
        });
    }
};
