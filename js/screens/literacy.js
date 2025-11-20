/**
 * Literacy Screen
 */

window.LiteracyScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-literacy';

        // Header
        const header = window.UI.createHeader('Literacy & Phonics', true);
        container.appendChild(header);

        // Activity Selection (Tabs or Cards)
        // For simplicity, we'll start with the Letter Board directly visible

        const intro = document.createElement('p');
        intro.textContent = 'Tap a letter to hear its sound!';
        intro.style.textAlign = 'center';
        intro.style.fontSize = '1.5rem';
        intro.style.marginBottom = 'var(--spacing-md)';
        container.appendChild(intro);

        // Letter Grid
        const grid = document.createElement('div');
        grid.style.display = 'grid';
        grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(60px, 1fr))';
        grid.style.gap = 'var(--spacing-sm)';
        grid.style.padding = 'var(--spacing-md)';
        grid.style.maxWidth = '800px';
        grid.style.margin = '0 auto';

        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

        letters.forEach(letter => {
            const btn = document.createElement('button');
            btn.textContent = letter;
            btn.style.fontSize = '2rem';
            btn.style.padding = '1rem';
            btn.style.borderRadius = 'var(--radius-md)';
            btn.style.backgroundColor = 'white';
            btn.style.border = '2px solid var(--color-primary)';
            btn.style.color = 'var(--color-text)';
            btn.style.boxShadow = 'var(--shadow-sm)';
            btn.style.cursor = 'pointer';
            btn.style.transition = 'transform 0.1s, background-color 0.2s';

            btn.onmousedown = () => btn.style.transform = 'scale(0.95)';
            btn.onmouseup = () => btn.style.transform = 'scale(1)';

            btn.onclick = () => {
                // Play sound
                window.SoundUtils.play('click');

                // Visual feedback
                btn.style.backgroundColor = 'var(--color-accent)';
                setTimeout(() => btn.style.backgroundColor = 'white', 300);

                // Show large letter modal or animation (simplified here)
                this.showLetterPopup(letter);
            };

            grid.appendChild(btn);
        });

        container.appendChild(grid);

        return container;
    },

    showLetterPopup(letter) {
        // Simple overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '1000';
        overlay.onclick = () => overlay.remove();

        const card = document.createElement('div');
        card.className = 'animate-pop';
        card.style.backgroundColor = 'white';
        card.style.padding = '3rem';
        card.style.borderRadius = 'var(--radius-lg)';
        card.style.textAlign = 'center';
        card.style.minWidth = '300px';

        const bigLetter = document.createElement('h1');
        bigLetter.textContent = `${letter} ${letter.toLowerCase()}`;
        bigLetter.style.fontSize = '6rem';
        bigLetter.style.color = 'var(--color-primary)';
        bigLetter.style.marginBottom = '1rem';
        card.appendChild(bigLetter);

        const word = document.createElement('p');
        word.textContent = `is for... [Word starting with ${letter}]`; // Placeholder
        word.style.fontSize = '1.5rem';
        card.appendChild(word);

        overlay.appendChild(card);
        document.body.appendChild(overlay);
    }
};
