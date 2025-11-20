/**
 * UI Component Helpers (iOS Style)
 */

window.UI = {
    createButton({ text, icon, onClick, variant = 'primary', size = 'md' }) {
        const btn = document.createElement('button');

        // iOS Button Styles
        btn.style.backgroundColor = `var(--color-${variant})`;
        btn.style.color = 'white';
        btn.style.width = '100%'; // Full width by default on mobile
        btn.style.padding = size === 'lg' ? '16px' : '12px';
        btn.style.borderRadius = '12px'; // iOS rounded rect
        btn.style.fontSize = size === 'lg' ? '1.1rem' : '1rem';
        btn.style.fontWeight = '600';
        btn.style.transition = 'opacity 0.2s, transform 0.1s';
        btn.style.display = 'flex';
        btn.style.justifyContent = 'center';
        btn.style.alignItems = 'center';
        btn.style.gap = '8px';

        // Active state simulation
        btn.onmousedown = () => btn.style.opacity = '0.7';
        btn.onmouseup = () => btn.style.opacity = '1';
        btn.ontouchstart = () => btn.style.opacity = '0.7';
        btn.ontouchend = () => btn.style.opacity = '1';

        if (icon) {
            btn.innerHTML = `<span>${icon}</span> <span>${text}</span>`;
        } else {
            btn.textContent = text;
        }

        if (onClick) {
            btn.addEventListener('click', onClick);
        }

        return btn;
    },

    createCard({ title, icon, color, onClick }) {
        const card = document.createElement('div');
        card.className = 'animate-pop';

        // iOS Card Styles
        card.style.backgroundColor = 'white';
        card.style.borderRadius = 'var(--radius-md)';
        card.style.padding = 'var(--spacing-md)';
        card.style.boxShadow = 'var(--shadow-sm)';
        card.style.cursor = 'pointer';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'center';
        card.style.justifyContent = 'center';
        card.style.gap = 'var(--spacing-sm)';
        card.style.aspectRatio = '1'; // Square cards
        card.style.position = 'relative';
        card.style.overflow = 'hidden';

        // Touch feedback
        card.onmousedown = () => card.style.transform = 'scale(0.96)';
        card.onmouseup = () => card.style.transform = 'scale(1)';
        card.onmouseleave = () => card.style.transform = 'scale(1)';
        card.ontouchstart = () => card.style.transform = 'scale(0.96)';
        card.ontouchend = () => card.style.transform = 'scale(1)';
        card.style.transition = 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)';

        // Icon Background (Soft)
        const iconBg = document.createElement('div');
        iconBg.style.position = 'absolute';
        iconBg.style.top = '0';
        iconBg.style.left = '0';
        iconBg.style.width = '100%';
        iconBg.style.height = '100%';
        iconBg.style.backgroundColor = color;
        iconBg.style.opacity = '0.1';
        card.appendChild(iconBg);

        // Icon
        const iconEl = document.createElement('div');
        iconEl.style.fontSize = '3.5rem';
        iconEl.textContent = icon || '★';
        iconEl.style.zIndex = '1';
        card.appendChild(iconEl);

        // Title
        const titleEl = document.createElement('h3');
        titleEl.textContent = title;
        titleEl.style.color = 'var(--color-text)';
        titleEl.style.fontSize = '1.1rem';
        titleEl.style.textAlign = 'center';
        titleEl.style.zIndex = '1';
        card.appendChild(titleEl);

        if (onClick) {
            card.addEventListener('click', onClick);
        }

        return card;
    },

    createHeader(title, showBack = false) {
        const header = document.createElement('header');
        header.className = 'glass';
        header.style.position = 'sticky';
        header.style.top = '0';
        header.style.zIndex = '100';
        header.style.padding = 'var(--spacing-sm) var(--spacing-md)';
        header.style.paddingTop = 'calc(var(--spacing-sm) + var(--safe-top))';
        header.style.display = 'flex';
        header.style.alignItems = 'center';
        header.style.justifyContent = 'space-between';

        if (showBack) {
            const backBtn = document.createElement('button');
            backBtn.textContent = '‹ Back';
            backBtn.style.fontSize = '1.1rem';
            backBtn.style.color = 'var(--color-secondary)'; // iOS Blue-ish
            backBtn.style.background = 'none';
            backBtn.style.padding = '8px 0';
            backBtn.onclick = () => window.location.hash = 'home';
            header.appendChild(backBtn);
        } else {
            // Spacer to keep title centered if no back button
            const spacer = document.createElement('div');
            spacer.style.width = '40px';
            header.appendChild(spacer);
        }

        const h1 = document.createElement('h1');
        h1.textContent = title;
        h1.style.fontSize = '1.2rem';
        h1.style.flex = '1';
        h1.style.textAlign = 'center';
        header.appendChild(h1);

        // Right side spacer
        const rightSpacer = document.createElement('div');
        rightSpacer.style.width = '40px'; // Match back button width approx
        header.appendChild(rightSpacer);

        return header;
    }
};
