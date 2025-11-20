/**
 * Parent / Teacher Dashboard Screen
 */

window.DashboardScreen = {
    render() {
        const container = document.createElement('div');
        container.className = 'screen-dashboard';

        container.appendChild(window.UI.createHeader('Parent Dashboard', true));

        const content = document.createElement('div');
        content.style.maxWidth = '800px';
        content.style.margin = '0 auto';
        content.style.padding = 'var(--spacing-lg)';
        content.style.backgroundColor = 'white';
        content.style.borderRadius = 'var(--radius-lg)';
        content.style.boxShadow = 'var(--shadow-md)';

        // Settings
        const settings = document.createElement('div');
        settings.style.marginBottom = 'var(--spacing-xl)';
        settings.innerHTML = '<h3>Settings</h3>';

        const diffLabel = document.createElement('label');
        diffLabel.textContent = 'Difficulty: ';
        diffLabel.style.marginRight = 'var(--spacing-sm)';

        const select = document.createElement('select');
        select.innerHTML = `
            <option value="easy">Easy (Age 3-4)</option>
            <option value="medium" selected>Medium (Age 4-5)</option>
            <option value="hard">Hard (Age 5-6)</option>
        `;
        select.style.padding = '0.5rem';
        select.style.borderRadius = 'var(--radius-sm)';

        settings.appendChild(diffLabel);
        settings.appendChild(select);

        // Theme Toggle
        const themeDiv = document.createElement('div');
        themeDiv.style.marginTop = 'var(--spacing-md)';
        themeDiv.className = 'flex-center';
        themeDiv.style.justifyContent = 'flex-start';
        themeDiv.style.gap = 'var(--spacing-sm)';

        const themeLabel = document.createElement('label');
        themeLabel.textContent = 'Dark Mode: ';

        const themeToggle = document.createElement('button');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? 'ON 🌙' : 'OFF ☀️';
        themeToggle.style.padding = '8px 16px';
        themeToggle.style.borderRadius = '20px';
        themeToggle.style.backgroundColor = isDark ? '#34C759' : '#E5E5EA';
        themeToggle.style.color = isDark ? 'white' : 'black';

        themeToggle.onclick = () => {
            document.body.classList.toggle('dark-mode');
            const newIsDark = document.body.classList.contains('dark-mode');
            themeToggle.textContent = newIsDark ? 'ON 🌙' : 'OFF ☀️';
            themeToggle.style.backgroundColor = newIsDark ? '#34C759' : '#E5E5EA';
            themeToggle.style.color = newIsDark ? 'white' : 'black';
            localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
        };

        themeDiv.appendChild(themeLabel);
        themeDiv.appendChild(themeToggle);
        settings.appendChild(themeDiv);

        content.appendChild(settings);

        // Progress Report
        const report = document.createElement('div');
        report.innerHTML = '<h3>Progress Report</h3>';

        const progressData = window.StorageUtils.getAll();
        const modules = [
            { id: 'literacy', name: 'Literacy' },
            { id: 'numeracy', name: 'Numeracy' },
            { id: 'assessment', name: 'Assessment' },
        ];

        if (Object.keys(progressData).length === 0) {
            report.innerHTML += '<p>No activity recorded yet.</p>';
        } else {
            const list = document.createElement('ul');
            list.style.listStyle = 'none';
            list.style.padding = '0';

            modules.forEach(mod => {
                const data = progressData[mod.id];
                if (data) {
                    const li = document.createElement('li');
                    li.style.padding = 'var(--spacing-sm)';
                    li.style.borderBottom = '1px solid #eee';
                    li.style.display = 'flex';
                    li.style.justifyContent = 'space-between';

                    const name = document.createElement('span');
                    name.textContent = mod.name;
                    name.style.fontWeight = 'bold';

                    const detail = document.createElement('span');
                    if (data.lastScore !== undefined) {
                        detail.textContent = `Last Score: ${data.lastScore}`;
                    } else {
                        detail.textContent = 'Active';
                    }

                    li.appendChild(name);
                    li.appendChild(detail);
                    list.appendChild(li);
                }
            });
            report.appendChild(list);
        }

        content.appendChild(report);

        // Clear Data Button
        const clearBtn = window.UI.createButton({
            text: 'Reset All Progress',
            variant: 'warning',
            size: 'sm',
            onClick: () => {
                if (confirm('Are you sure you want to clear all progress?')) {
                    localStorage.clear();
                    window.location.reload();
                }
            }
        });
        clearBtn.style.marginTop = 'var(--spacing-xl)';
        content.appendChild(clearBtn);

        container.appendChild(content);
        return container;
    }
};
