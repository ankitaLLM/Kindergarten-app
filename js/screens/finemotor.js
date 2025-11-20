/**
 * Fine Motor & Tracing Screen
 */

window.FineMotorScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-finemotor';

        container.appendChild(window.UI.createHeader('Tracing Fun', true));

        const gameArea = document.createElement('div');
        gameArea.className = 'flex-center';
        gameArea.style.flexDirection = 'column';

        const instruction = document.createElement('h2');
        instruction.textContent = 'Trace the letter A!';
        gameArea.appendChild(instruction);

        // Canvas Wrapper
        const canvasContainer = document.createElement('div');
        canvasContainer.style.position = 'relative';
        canvasContainer.style.marginTop = 'var(--spacing-md)';
        canvasContainer.style.backgroundColor = 'white';
        canvasContainer.style.borderRadius = 'var(--radius-lg)';
        canvasContainer.style.boxShadow = 'var(--shadow-md)';

        const width = 300;
        const height = 300;

        // Background Canvas (The Guide)
        const bgCanvas = document.createElement('canvas');
        bgCanvas.width = width;
        bgCanvas.height = height;
        bgCanvas.style.position = 'absolute';
        bgCanvas.style.top = '0';
        bgCanvas.style.left = '0';
        bgCanvas.style.pointerEvents = 'none';
        canvasContainer.appendChild(bgCanvas);

        // Drawing Canvas
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.style.touchAction = 'none';
        canvasContainer.appendChild(canvas);

        gameArea.appendChild(canvasContainer);

        // Draw Guide
        const bgCtx = bgCanvas.getContext('2d');
        bgCtx.font = '250px Arial';
        bgCtx.fillStyle = '#eee';
        bgCtx.textAlign = 'center';
        bgCtx.textBaseline = 'middle';
        bgCtx.fillText('A', width / 2, height / 2);

        // Dotted line guide
        bgCtx.strokeStyle = '#ccc';
        bgCtx.lineWidth = 2;
        bgCtx.setLineDash([10, 10]);
        bgCtx.strokeText('A', width / 2, height / 2);

        // Tracing Logic
        const ctx = canvas.getContext('2d');
        let isDrawing = false;

        const startDraw = (e) => {
            isDrawing = true;
            draw(e);
        };

        const endDraw = () => {
            isDrawing = false;
            ctx.beginPath();
            // Check coverage (simplified)
            // In a real app, we'd check pixel overlap with the guide
        };

        const draw = (e) => {
            if (!isDrawing) return;

            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX || e.touches[0].clientX) - rect.left;
            const y = (e.clientY || e.touches[0].clientY) - rect.top;

            ctx.lineWidth = 20;
            ctx.lineCap = 'round';
            ctx.strokeStyle = 'rgba(255, 107, 107, 0.5)'; // Semi-transparent red

            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
        };

        canvas.addEventListener('mousedown', startDraw);
        canvas.addEventListener('mouseup', endDraw);
        canvas.addEventListener('mousemove', draw);

        canvas.addEventListener('touchstart', startDraw);
        canvas.addEventListener('touchend', endDraw);
        canvas.addEventListener('touchmove', draw);

        const resetBtn = window.UI.createButton({
            text: 'Reset',
            variant: 'secondary',
            onClick: () => ctx.clearRect(0, 0, width, height)
        });
        resetBtn.style.marginTop = 'var(--spacing-md)';
        gameArea.appendChild(resetBtn);

        container.appendChild(gameArea);
        return container;
    }
};
