/**
 * Numeracy Screen
 */

window.NumeracyScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-numeracy';

        // Header
        const header = window.UI.createHeader('123 Math', true);
        container.appendChild(header);

        // Game Area
        const gameArea = document.createElement('div');
        gameArea.className = 'flex-center';
        gameArea.style.flexDirection = 'column';
        gameArea.style.gap = 'var(--spacing-lg)';
        gameArea.style.padding = 'var(--spacing-lg)';
        gameArea.style.backgroundColor = 'white';
        gameArea.style.borderRadius = 'var(--radius-lg)';
        gameArea.style.boxShadow = 'var(--shadow-md)';
        gameArea.style.maxWidth = '800px';
        gameArea.style.margin = '0 auto';

        // Question Container
        const questionContainer = document.createElement('div');
        questionContainer.style.textAlign = 'center';
        gameArea.appendChild(questionContainer);

        // Objects to count
        const objectsContainer = document.createElement('div');
        objectsContainer.className = 'flex-center';
        objectsContainer.style.gap = 'var(--spacing-sm)';
        objectsContainer.style.flexWrap = 'wrap';
        objectsContainer.style.marginBottom = 'var(--spacing-lg)';
        objectsContainer.style.minHeight = '150px';
        questionContainer.appendChild(objectsContainer);

        // Options
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'flex-center';
        optionsContainer.style.gap = 'var(--spacing-md)';
        gameArea.appendChild(optionsContainer);

        // Feedback
        const feedback = document.createElement('div');
        feedback.style.height = '50px';
        feedback.style.fontSize = '1.5rem';
        feedback.style.fontWeight = 'bold';
        feedback.style.textAlign = 'center';
        gameArea.appendChild(feedback);

        // Game Logic
        const startNewRound = () => {
            // Clear previous
            objectsContainer.innerHTML = '';
            optionsContainer.innerHTML = '';
            feedback.textContent = '';

            // Generate random number 1-10
            const target = Math.floor(Math.random() * 10) + 1;
            const emojis = ['🍎', '🍌', '🐱', '🐶', '🚗', '⭐', '🎈'];
            const emoji = emojis[Math.floor(Math.random() * emojis.length)];

            // Render objects
            for (let i = 0; i < target; i++) {
                const el = document.createElement('div');
                el.textContent = emoji;
                el.style.fontSize = '3rem';
                el.className = 'animate-pop';
                el.style.animationDelay = `${i * 0.1}s`;
                objectsContainer.appendChild(el);
            }

            // Generate options (1 correct, 2 wrong)
            const options = [target];
            while (options.length < 3) {
                const wrong = Math.floor(Math.random() * 10) + 1;
                if (!options.includes(wrong)) options.push(wrong);
            }
            // Shuffle
            options.sort(() => Math.random() - 0.5);

            // Render options
            options.forEach(num => {
                const btn = window.UI.createButton({
                    text: num.toString(),
                    size: 'lg',
                    variant: 'secondary',
                    onClick: () => checkAnswer(num, target)
                });
                optionsContainer.appendChild(btn);
            });
        };

        const checkAnswer = (selected, correct) => {
            if (selected === correct) {
                window.SoundUtils.play('correct');
                feedback.textContent = 'Correct! 🎉';
                feedback.style.color = 'var(--color-success)';

                // Save progress (simplified)
                window.StorageUtils.save('numeracy', { lastScore: 100 }); // Placeholder score

                setTimeout(startNewRound, 1500);
            } else {
                window.SoundUtils.play('wrong');
                feedback.textContent = 'Try again! 🤔';
                feedback.style.color = 'var(--color-warning)';
            }
        };

        // Start first round
        startNewRound();

        container.appendChild(gameArea);
        return container;
    }
};
