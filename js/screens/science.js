/**
 * Science Screen
 */

window.ScienceScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-science';

        container.appendChild(window.UI.createHeader('World Around Us', true));

        const gameArea = document.createElement('div');
        gameArea.style.maxWidth = '800px';
        gameArea.style.margin = '0 auto';
        gameArea.style.textAlign = 'center';

        const title = document.createElement('h2');
        title.textContent = 'Living or Non-Living?';
        gameArea.appendChild(title);

        const itemDisplay = document.createElement('div');
        itemDisplay.style.fontSize = '6rem';
        itemDisplay.style.margin = 'var(--spacing-lg) 0';
        itemDisplay.className = 'animate-pop';
        gameArea.appendChild(itemDisplay);

        const controls = document.createElement('div');
        controls.className = 'flex-center';
        controls.style.gap = 'var(--spacing-xl)';

        const btnLiving = window.UI.createButton({
            text: 'Living 🌱',
            size: 'lg',
            variant: 'success',
            onClick: () => checkAnswer(true)
        });

        const btnNonLiving = window.UI.createButton({
            text: 'Non-Living 🪨',
            size: 'lg',
            variant: 'secondary',
            onClick: () => checkAnswer(false)
        });

        controls.appendChild(btnLiving);
        controls.appendChild(btnNonLiving);
        gameArea.appendChild(controls);

        // Data
        const items = [
            { icon: '🐶', living: true },
            { icon: '🌳', living: true },
            { icon: '🚗', living: false },
            { icon: '🦋', living: true },
            { icon: '📱', living: false },
            { icon: '🧸', living: false }, // Tricky! Teddy bear
        ];

        let currentItem = null;

        const nextItem = () => {
            currentItem = items[Math.floor(Math.random() * items.length)];
            itemDisplay.textContent = currentItem.icon;
            // Reset animation
            itemDisplay.classList.remove('animate-pop');
            void itemDisplay.offsetWidth; // Trigger reflow
            itemDisplay.classList.add('animate-pop');
        };

        const checkAnswer = (isLiving) => {
            if (isLiving === currentItem.living) {
                window.SoundUtils.play('correct');
                nextItem();
            } else {
                window.SoundUtils.play('wrong');
            }
        };

        nextItem();
        container.appendChild(gameArea);
        return container;
    }
};
