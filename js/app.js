/**
 * Main Application Logic & Router
 */

const App = {
    routes: {
        'home': window.HomeScreen,
        'literacy': window.LiteracyScreen,
        'numeracy': window.NumeracyScreen,
        'shapes': window.ShapesScreen,
        'science': window.ScienceScreen,
        'social': window.SocialScreen,
        'art': window.ArtScreen,
        'finemotor': window.FineMotorScreen,
        'calendar': window.CalendarScreen,
        'assessment': window.AssessmentScreen,
        'dashboard': window.DashboardScreen,
        // Add other routes here as they are imported
    },

    init() {
        // Handle navigation events
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());

        console.log('Kindergarten App Initialized');
    },

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const appContainer = document.getElementById('app');

        // Simple middleware or cleanup could go here
        appContainer.innerHTML = '';

        const ScreenComponent = this.routes[hash];

        if (ScreenComponent && typeof ScreenComponent.render === 'function') {
            const screenContent = ScreenComponent.render();

            // Wrap in Layout (except maybe for special full-screen intros, but for now all get layout)
            const layout = window.Layout.render(screenContent, hash);
            appContainer.appendChild(layout);
        } else if (this.routes['home']) {
            // Fallback to home
            window.location.hash = 'home';
        } else {
            appContainer.innerHTML = '<h1>Loading...</h1>';
        }
    },

    navigateTo(route) {
        window.location.hash = route;
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Load Theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    App.init();
});
