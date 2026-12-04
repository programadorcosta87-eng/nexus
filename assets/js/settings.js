const SettingsManager = {
    settings: {
        updateInterval: 3000,
        animationsEnabled: true,
        theme: 'dark'
    },

    init: function() {
        const saved = localStorage.getItem('nexus_settings');
        if (saved) {
            try {
                this.settings = JSON.parse(saved);
            } catch (e) {
                console.error("Erro ao carregar configurações", e);
            }
        }
    },

    save: function(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
        localStorage.setItem('nexus_settings', JSON.stringify(this.settings));

        // Disparar evento para componentes ouvintes
        window.dispatchEvent(new CustomEvent('settingsUpdated'));
    }
};

SettingsManager.init();
