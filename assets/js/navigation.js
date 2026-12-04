document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.sidebar nav ul li a');
    const pageContent = document.getElementById('page-content');

    // Default load
    loadPage('dashboard');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const page = link.getAttribute('data-page');
            loadPage(page);
        });
    });

    function loadPage(page) {
        pageContent.innerHTML = ''; // Clear previous content

        switch(page) {
            case 'dashboard':
                Renderer.renderDashboard();
                break;
            case 'servers':
                Renderer.renderServers();
                break;
            case 'settings':
                Renderer.renderSettings();
                break;
            default:
                pageContent.innerHTML = `<h1>Página: ${page.charAt(0).toUpperCase() + page.slice(1)}</h1><p>Conteúdo da seção ${page} em desenvolvimento.</p>`;
        }
    }
});
