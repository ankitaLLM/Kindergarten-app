/**
 * Art & Music Screen
 */

window.ArtScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-art';

        container.appendChild(window.UI.createHeader('Art & Creativity', true));

        const gameArea = document.createElement('div');
        gameArea.className = 'flex-center';
        gameArea.style.flexDirection = 'column';
        gameArea.style.gap = 'var(--spacing-md)';

        // Controls
        const controls = document.createElement('div');
        controls.className = 'flex-center';
        controls.style.gap = 'var(--spacing-sm)';
        controls.style.flexWrap = 'wrap';

        const colors = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
        let currentColor = colors[0];

        colors.forEach(color => {
            const btn = document.createElement('button');
            btn.style.width = '40px';
            btn.style.height = '40px';
            btn.style.borderRadius = '50%';
            btn.style.backgroundColor = color;
            btn.style.border = '2px solid white';
            btn.style.boxShadow = 'var(--shadow-sm)';

            btn.onclick = () => {
                currentColor = color;
                // Visual feedback for selection could be added here
            };
            controls.appendChild(btn);
        });

        const clearBtn = window.UI.createButton({
            text: 'Clear 🗑️',
            variant: 'warning',
            size: 'sm',
            onClick: () => this.clearCanvas()
        });
        controls.appendChild(clearBtn);

        gameArea.appendChild(controls);

        // Canvas
        const canvasContainer = document.createElement('div');
        canvasContainer.style.position = 'relative';
        canvasContainer.style.boxShadow = 'var(--shadow-md)';
        canvasContainer.style.borderRadius = 'var(--radius-md)';
        canvasContainer.style.overflow = 'hidden';
        canvasContainer.style.backgroundColor = 'white';

        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 400;
        canvas.style.touchAction = 'none'; // Prevent scrolling while drawing
        canvasContainer.appendChild(canvas);
        gameArea.appendChild(canvasContainer);

        // Drawing Logic
        const ctx = canvas.getContext('2d');
        let isDrawing = false;

        const startDraw = (e) => {
            isDrawing = true;
            draw(e);
        };

        const endDraw = () => {
            isDrawing = false;
            ctx.beginPath();
        };

        const draw = (e) => {
            if (!isDrawing) return;

            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX || e.touches[0].clientX) - rect.left;
            const y = (e.clientY || e.touches[0].clientY) - rect.top;

            ctx.lineWidth = 5;
            ctx.lineCap = 'round';
            ctx.strokeStyle = currentColor;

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

        this.canvas = canvas;
        this.ctx = ctx;

        container.appendChild(gameArea);
        return container;
    },

    clearCanvas() {
        if (this.ctx && this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
};
