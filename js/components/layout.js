/**
 * Layout Component (iOS Style)
 */

window.Layout = {
    render(content, activeRoute) {
        const container = document.createElement('div');
        container.className = 'app-layout';

        // Main Content Area
        const main = document.createElement('main');
        main.className = 'main-content';
        main.style.paddingBottom = 'var(--spacing-xl)'; // Extra space for tab bar
        main.appendChild(content);
        container.appendChild(main);

        // Bottom Tab Bar
        const tabBar = document.createElement('nav');
        tabBar.className = 'glass';
        tabBar.style.position = 'fixed';
        tabBar.style.bottom = '0';
        tabBar.style.left = '0';
        tabBar.style.width = '100%';
        tabBar.style.height = 'calc(60px + var(--safe-bottom))';
        tabBar.style.paddingBottom = 'var(--safe-bottom)';
        tabBar.style.display = 'flex';
        tabBar.style.justifyContent = 'space-around';
        tabBar.style.alignItems = 'center';
        tabBar.style.zIndex = '1000';
        tabBar.style.borderTop = '0.5px solid rgba(0,0,0,0.1)';

        const tabs = [
            { id: 'home', icon: '🏠', label: 'Home' },
            { id: 'literacy', icon: '🅰️', label: 'Learn' }, // Quick link to a module or a "Learn" hub
            { id: 'dashboard', icon: '⚙️', label: 'Settings' },
        ];

        tabs.forEach(tab => {
            const btn = document.createElement('button');
            btn.style.background = 'none';
            btn.style.border = 'none';
            btn.style.display = 'flex';
            btn.style.flexDirection = 'column';
            btn.style.alignItems = 'center';
            btn.style.gap = '4px';
            btn.style.color = activeRoute === tab.id ? 'var(--color-primary)' : '#8E8E93'; // iOS Gray
            btn.style.transition = 'color 0.2s';

            const icon = document.createElement('span');
            icon.textContent = tab.icon;
            icon.style.fontSize = '1.5rem';

            const label = document.createElement('span');
            label.textContent = tab.label;
            label.style.fontSize = '0.7rem';
            label.style.fontWeight = '500';

            btn.appendChild(icon);
            btn.appendChild(label);

            btn.onclick = () => {
                // Simple haptic feedback pattern
                if (navigator.vibrate) navigator.vibrate(10);
                window.location.hash = tab.id;
            };

            tabBar.appendChild(btn);
        });

        container.appendChild(tabBar);

        return container;
    }
};
