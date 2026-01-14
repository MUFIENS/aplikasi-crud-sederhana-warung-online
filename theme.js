// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get theme toggle button and icon
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;
    
    // Load saved theme from localStorage or default to light
    // Note: Theme is already set by inline script in <head> to prevent FOUC
    const savedTheme = html.getAttribute('data-bs-theme') || localStorage.getItem('theme') || 'light';
    html.setAttribute('data-bs-theme', savedTheme);
    
    // Ensure body background matches theme
    if (savedTheme === 'dark') {
        html.style.backgroundColor = '#212529';
        document.body.style.backgroundColor = '#212529';
    } else {
        html.style.backgroundColor = '#ffffff';
        document.body.style.backgroundColor = '#ffffff';
    }
    
    updateThemeIcon(savedTheme);
    
    // Theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = html.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            // Update theme
            html.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Update background colors immediately
            if (newTheme === 'dark') {
                html.style.backgroundColor = '#212529';
                document.body.style.backgroundColor = '#212529';
            } else {
                html.style.backgroundColor = '#ffffff';
                document.body.style.backgroundColor = '#ffffff';
            }
            
            updateThemeIcon(newTheme);
            
            // Add animation effect
            themeToggle.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                themeToggle.style.transform = 'rotate(0deg)';
            }, 300);
        });
    }
    
    // Update theme icon based on current theme
    function updateThemeIcon(theme) {
        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.className = 'bi bi-moon-fill';
            } else {
                themeIcon.className = 'bi bi-sun-fill';
            }
        }
    }
    
    // Listen for system theme changes
    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addListener(function(e) {
            // Only auto-switch if user hasn't manually set a preference
            if (!localStorage.getItem('theme')) {
                const newTheme = e.matches ? 'dark' : 'light';
                html.setAttribute('data-bs-theme', newTheme);
                updateThemeIcon(newTheme);
            }
        });
    }
});
