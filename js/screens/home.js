/**
 * Home Screen
 */

window.HomeScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-home';

        // Header
        const header = document.createElement('header');
        header.style.textAlign = 'center';
        header.style.padding = 'var(--spacing-xl) var(--spacing-md)';
        header.style.background = 'linear-gradient(135deg, var(--color-primary), var(--color-accent))';
        header.style.color = 'white';
        header.style.borderRadius = '0 0 var(--radius-lg) var(--radius-lg)';
        header.style.marginBottom = 'var(--spacing-lg)';

        const title = document.createElement('h1');
        title.textContent = 'Kindergarten Adventure!';
        title.style.fontSize = '2.5rem';
        title.style.textShadow = '2px 2px 0 rgba(0,0,0,0.1)';
        header.appendChild(title);

        const subtitle = document.createElement('p');
        subtitle.textContent = 'Pick an activity to start learning';
        subtitle.style.fontSize = '1.2rem';
        subtitle.style.marginTop = 'var(--spacing-sm)';
        header.appendChild(subtitle);

        container.appendChild(header);

        // Grid
        const grid = document.createElement('div');
        grid.className = 'container grid-menu';

        const modules = [
            { id: 'literacy', title: 'ABC Literacy', icon: '🅰️', color: '#FF6B6B' },
            { id: 'numeracy', title: '123 Math', icon: '🔢', color: '#4ECDC4' },
            { id: 'shapes', title: 'Shapes & Colors', icon: '🔺', color: '#FFE66D' },
            { id: 'science', title: 'Science & World', icon: '🌍', color: '#95E1D3' },
            { id: 'social', title: 'Feelings & Friends', icon: '😊', color: '#F7D794' },
            { id: 'art', title: 'Art & Music', icon: '🎨', color: '#D4A5A5' },
            { id: 'finemotor', title: 'Tracing', icon: '✏️', color: '#A8D8EA' },
            { id: 'calendar', title: 'Calendar', icon: '📅', color: '#AA96DA' },
            { id: 'assessment', title: 'Quiz Time', icon: '⭐', color: '#FCBAD3' },
            { id: 'dashboard', title: 'Parents', icon: '👨‍👩‍👧‍👦', color: '#95A5A6' },
        ];

        modules.forEach(mod => {
            const card = window.UI.createCard({
                title: mod.title,
                icon: mod.icon,
                color: mod.color,
                onClick: () => window.location.hash = mod.id
            });
            grid.appendChild(card);
        });

        container.appendChild(grid);

        return container;
    }
};
