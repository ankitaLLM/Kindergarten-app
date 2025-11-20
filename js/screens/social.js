/**
 * Social & Emotional Screen
 */

window.SocialScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-social';

        container.appendChild(window.UI.createHeader('Feelings & Friends', true));

        const gameArea = document.createElement('div');
        gameArea.style.textAlign = 'center';

        const question = document.createElement('h2');
        question.textContent = 'Who feels Happy?';
        gameArea.appendChild(question);

        const facesContainer = document.createElement('div');
        facesContainer.className = 'flex-center';
        facesContainer.style.gap = 'var(--spacing-lg)';
        facesContainer.style.marginTop = 'var(--spacing-lg)';
        gameArea.appendChild(facesContainer);

        const emotions = [
            { name: 'Happy', icon: '😄' },
            { name: 'Sad', icon: '😢' },
            { name: 'Angry', icon: '😠' },
            { name: 'Surprised', icon: '😲' },
        ];

        let targetEmotion = emotions[0];

        const renderFaces = () => {
            facesContainer.innerHTML = '';
            emotions.forEach(emo => {
                const btn = document.createElement('button');
                btn.textContent = emo.icon;
                btn.style.fontSize = '5rem';
                btn.style.background = 'none';
                btn.style.transition = 'transform 0.2s';

                btn.onclick = () => {
                    if (emo === targetEmotion) {
                        window.SoundUtils.play('correct');
                        nextRound();
                    } else {
                        window.SoundUtils.play('wrong');
                    }
                };

                facesContainer.appendChild(btn);
            });
        };

        const nextRound = () => {
            targetEmotion = emotions[Math.floor(Math.random() * emotions.length)];
            question.textContent = `Who feels ${targetEmotion.name}?`;
        };

        renderFaces();
        nextRound(); // Init text

        container.appendChild(gameArea);
        return container;
    }
};
