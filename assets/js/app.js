document.addEventListener('DOMContentLoaded', () => {
    // Relógio Digital
    function updateClock() {
        const clockElement = document.getElementById('clock');
        if (clockElement) {
            const now = new Date();
            clockElement.textContent = now.toLocaleTimeString('pt-BR');
        }
    }

    setInterval(updateClock, 1000);
    updateClock();

    // Dashboard Auto-update Logic usando o histórico e configurações
    let updateIntervalId;

    function startAutoUpdate() {
        if (updateIntervalId) clearInterval(updateIntervalId);

        const interval = SettingsManager.settings.updateInterval || 3000;

        updateIntervalId = setInterval(() => {
            const activeLink = document.querySelector('.sidebar nav ul li a.active');
            if (activeLink && activeLink.getAttribute('data-page') === 'dashboard') {
                // Atualiza os dados no simulador (que já joga pro histórico)
                const newCpu = DataSimulator.getCPUUsage();
                const newMem = DataSimulator.getMemoryUsage();

                // Atualiza o texto de forma segura
                const cpuVal = document.getElementById('cpu-value');
                const memVal = document.getElementById('mem-value');

                if (cpuVal) cpuVal.textContent = newCpu + '%';
                if (memVal) memVal.textContent = newMem + '%';

                // Redesenha os gráficos com os dados novos
                if (typeof Renderer !== 'undefined' && Renderer.updateDashboardCharts) {
                    Renderer.updateDashboardCharts();
                }
            }
        }, interval);
    }

    // Iniciar loop
    startAutoUpdate();

    // Ouvinte para reajustar o intervalo se as configurações mudarem
    window.addEventListener('settingsUpdated', () => {
        startAutoUpdate();
    });

    console.log("NEXUS Dashboard inicializado com sucesso.");
});
