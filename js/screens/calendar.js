/**
 * Calendar & Routine Screen
 */

window.CalendarScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-calendar';

        container.appendChild(window.UI.createHeader('My Day', true));

        const content = document.createElement('div');
        content.style.display = 'flex';
        content.style.flexDirection = 'column';
        content.style.gap = 'var(--spacing-lg)';
        content.style.maxWidth = '800px';
        content.style.margin = '0 auto';

        // Date Display
        const dateCard = document.createElement('div');
        dateCard.className = 'activity-card';
        dateCard.style.backgroundColor = 'var(--color-accent)';
        dateCard.style.color = 'var(--color-text)';
        dateCard.style.textAlign = 'center';

        const now = new Date();
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

        dateCard.innerHTML = `
            <h2>Today is</h2>
            <h1 style="font-size: 3rem; margin: 1rem 0">${days[now.getDay()]}</h1>
            <h3>${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}</h3>
        `;
        content.appendChild(dateCard);

        // Routine Builder
        const routineSection = document.createElement('div');
        routineSection.innerHTML = '<h2>My Routine</h2>';

        const routineList = document.createElement('div');
        routineList.style.display = 'grid';
        routineList.style.gap = 'var(--spacing-sm)';
        routineList.style.marginTop = 'var(--spacing-md)';

        const routines = [
            { time: 'Morning', icon: '🌅', text: 'Wake Up' },
            { time: 'Morning', icon: '🦷', text: 'Brush Teeth' },
            { time: 'Afternoon', icon: '🏫', text: 'School / Learn' },
            { time: 'Afternoon', icon: '🥪', text: 'Lunch' },
            { time: 'Evening', icon: '🧸', text: 'Play Time' },
            { time: 'Night', icon: '🌙', text: 'Sleep' },
        ];

        routines.forEach(item => {
            const row = document.createElement('div');
            row.style.display = 'flex';
            row.style.alignItems = 'center';
            row.style.padding = 'var(--spacing-sm)';
            row.style.backgroundColor = 'white';
            row.style.borderRadius = 'var(--radius-sm)';
            row.style.boxShadow = 'var(--shadow-sm)';

            const icon = document.createElement('span');
            icon.textContent = item.icon;
            icon.style.fontSize = '2rem';
            icon.style.marginRight = 'var(--spacing-md)';

            const text = document.createElement('span');
            text.textContent = item.text;
            text.style.fontSize = '1.2rem';
            text.style.fontWeight = 'bold';
            text.style.flex = '1';

            const check = document.createElement('input');
            check.type = 'checkbox';
            check.style.width = '24px';
            check.style.height = '24px';
            check.style.cursor = 'pointer';

            row.appendChild(icon);
            row.appendChild(text);
            row.appendChild(check);

            routineList.appendChild(row);
        });

        routineSection.appendChild(routineList);
        content.appendChild(routineSection);

        container.appendChild(content);
        return container;
    }
};
