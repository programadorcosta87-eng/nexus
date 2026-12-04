const DataSimulator = {
    // Histórico para gráficos reais
    history: {
        cpu: [20, 25, 30, 22, 45, 30, 60],
        memory: [40, 42, 45, 43, 44, 48, 50],
        network: [100, 150, 300, 250, 400, 350, 500]
    },

    getCPUUsage: function() {
        const val = Math.floor(Math.random() * 30) + 20; // 20-50%
        this.history.cpu.push(val);
        if (this.history.cpu.length > 20) this.history.cpu.shift();
        return val;
    },

    getMemoryUsage: function() {
        const val = Math.floor(Math.random() * 20) + 40; // 40-60%
        this.history.memory.push(val);
        if (this.history.memory.length > 20) this.history.memory.shift();
        return val;
    },

    getNetworkTraffic: function() {
        const val = Math.floor(Math.random() * 500) + 100; // 100-600 KB/s
        this.history.network.push(val);
        if (this.history.network.length > 20) this.history.network.shift();
        return val;
    },

    getServers: function() {
        return [
            { id: 1, name: 'SRV-ALPHA', status: 'Ativo', cpu: 25, mem: 40 },
            { id: 2, name: 'SRV-BETA', status: 'Ativo', cpu: 60, mem: 55 },
            { id: 3, name: 'SRV-GAMMA', status: 'Manutenção', cpu: 0, mem: 0 }
        ];
    }
};
