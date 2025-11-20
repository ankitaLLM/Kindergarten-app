/**
 * Assessment & Review Screen
 */

window.AssessmentScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-assessment';

        container.appendChild(window.UI.createHeader('Quiz Time! ⭐', true));

        const gameArea = document.createElement('div');
        gameArea.style.maxWidth = '800px';
        gameArea.style.margin = '0 auto';
        gameArea.style.textAlign = 'center';
        gameArea.style.backgroundColor = 'white';
        gameArea.style.padding = 'var(--spacing-lg)';
        gameArea.style.borderRadius = 'var(--radius-lg)';
        gameArea.style.boxShadow = 'var(--shadow-md)';

        // State
        let score = 0;
        let questionIndex = 0;
        const totalQuestions = 5;

        // Question Bank (Simplified)
        const questions = [
            { q: 'Which is the letter A?', options: ['A', 'B', 'C'], answer: 'A' },
            { q: 'How many apples? 🍎🍎', options: ['1', '2', '3'], answer: '2' },
            { q: 'Find the Circle', options: ['🔺', '🔴', '🟦'], answer: '🔴' },
            { q: 'Which is living?', options: ['🪨', '🚗', '🐶'], answer: '🐶' },
            { q: 'Who is Happy?', options: ['😢', '😄', '😠'], answer: '😄' },
        ];

        // Shuffle questions
        const quizQuestions = questions.sort(() => Math.random() - 0.5).slice(0, totalQuestions);

        const renderQuestion = () => {
            gameArea.innerHTML = '';

            if (questionIndex >= totalQuestions) {
                renderSummary();
                return;
            }

            const currentQ = quizQuestions[questionIndex];

            const progress = document.createElement('div');
            progress.textContent = `Question ${questionIndex + 1} of ${totalQuestions}`;
            progress.style.marginBottom = 'var(--spacing-md)';
            progress.style.color = 'var(--color-text)';
            gameArea.appendChild(progress);

            const qText = document.createElement('h2');
            qText.textContent = currentQ.q;
            qText.style.marginBottom = 'var(--spacing-lg)';
            gameArea.appendChild(qText);

            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'flex-center';
            optionsDiv.style.gap = 'var(--spacing-md)';
            optionsDiv.style.flexWrap = 'wrap';

            currentQ.options.forEach(opt => {
                const btn = window.UI.createButton({
                    text: opt,
                    size: 'lg',
                    variant: 'secondary',
                    onClick: () => handleAnswer(opt, currentQ.answer)
                });
                optionsDiv.appendChild(btn);
            });

            gameArea.appendChild(optionsDiv);
        };

        const handleAnswer = (selected, correct) => {
            if (selected === correct) {
                window.SoundUtils.play('correct');
                score++;
            } else {
                window.SoundUtils.play('wrong');
            }
            questionIndex++;
            renderQuestion();
        };

        const renderSummary = () => {
            gameArea.innerHTML = '';

            const title = document.createElement('h1');
            title.textContent = 'Great Job!';
            gameArea.appendChild(title);

            const scoreText = document.createElement('h2');
            scoreText.textContent = `You got ${score} out of ${totalQuestions} stars!`;
            scoreText.style.margin = 'var(--spacing-lg) 0';
            gameArea.appendChild(scoreText);

            const stars = document.createElement('div');
            stars.style.fontSize = '4rem';
            stars.textContent = '⭐'.repeat(score);
            gameArea.appendChild(stars);

            const homeBtn = window.UI.createButton({
                text: 'Back to Home',
                variant: 'primary',
                onClick: () => window.location.hash = 'home'
            });
            homeBtn.style.marginTop = 'var(--spacing-xl)';
            gameArea.appendChild(homeBtn);

            // Save result
            window.StorageUtils.save('assessment', { lastScore: score, total: totalQuestions });
        };

        renderQuestion();
        container.appendChild(gameArea);

        return container;
    }
};
