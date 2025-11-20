/**
 * Shapes & Colors Screen
 */

window.ShapesScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-shapes';

        container.appendChild(window.UI.createHeader('Shapes & Colors', true));

        const gameArea = document.createElement('div');
        gameArea.className = 'flex-center';
        gameArea.style.flexDirection = 'column';
        gameArea.style.gap = 'var(--spacing-lg)';

        const instruction = document.createElement('h2');
        instruction.textContent = 'Find the Red Circle! 🔴';
        gameArea.appendChild(instruction);

        const shapesContainer = document.createElement('div');
        shapesContainer.className = 'flex-center';
        shapesContainer.style.gap = 'var(--spacing-md)';
        shapesContainer.style.flexWrap = 'wrap';
        gameArea.appendChild(shapesContainer);

        // Simple Game Logic
        const shapes = [
            { type: 'circle', color: 'red', icon: '🔴' },
            { type: 'square', color: 'blue', icon: '🟦' },
            { type: 'triangle', color: 'green', icon: '🔺' },
            { type: 'circle', color: 'yellow', icon: '🟡' },
        ];

        let currentTarget = shapes[0];

        const renderShapes = () => {
            shapesContainer.innerHTML = '';
            // Shuffle
            const shuffled = [...shapes].sort(() => Math.random() - 0.5);

            shuffled.forEach(shape => {
                const btn = document.createElement('button');
                btn.textContent = shape.icon;
                btn.style.fontSize = '4rem';
                btn.style.background = 'none';
                btn.style.transition = 'transform 0.2s';

                btn.onmouseenter = () => btn.style.transform = 'scale(1.1)';
                btn.onmouseleave = () => btn.style.transform = 'scale(1)';

                btn.onclick = () => {
                    if (shape === currentTarget) {
                        window.SoundUtils.play('correct');
                        instruction.textContent = 'Yay! Correct!';
                        setTimeout(nextRound, 1000);
                    } else {
                        window.SoundUtils.play('wrong');
                        btn.style.transform = 'translateX(10px)';
                        setTimeout(() => btn.style.transform = 'translateX(0)', 100);
                    }
                };
                shapesContainer.appendChild(btn);
            });
        };

        const nextRound = () => {
            currentTarget = shapes[Math.floor(Math.random() * shapes.length)];
            // Capitalize first letter
            const color = currentTarget.color.charAt(0).toUpperCase() + currentTarget.color.slice(1);
            const type = currentTarget.type.charAt(0).toUpperCase() + currentTarget.type.slice(1);
            instruction.textContent = `Find the ${color} ${type}! ${currentTarget.icon}`;
            renderShapes();
        };

        renderShapes();
        container.appendChild(gameArea);

        return container;
    }
};
