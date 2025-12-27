// Selecting elements
const themeBtn = document.getElementById('theme-toggle');
const actionBtn = document.getElementById('action-btn');
const contentDiv = document.getElementById('dynamic-content');

// Theme Toggle Logic
themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});

// Action Button Logic
actionBtn.addEventListener('click', () => {
    contentDiv.innerHTML = `
        <p style="color: green; font-weight: bold;">
            🚀 JavaScript is working perfectly!
        </p>
    `;
    actionBtn.style.display = 'none';
});