// Dark Mode Toggle
const toggleBtn = document.getElementById('darkmodeToggle');
const rootEl = document.documentElement;

function setTheme(theme) {
    rootEl.setAttribute('data-theme', theme);
    localStorage.setItem('ashu-printing-theme', theme);
    toggleBtn.textContent = theme === 'dark' ? "🌙" : "🌓";
}

toggleBtn.onclick = () => {
    const isDark = rootEl.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
};

(function initTheme() {
    const saved = localStorage.getItem('ashu-printing-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (prefersDark ? 'dark' : 'light'));
})();

// Mobile Nav Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.onclick = () => {
    navLinks.classList.toggle('show');
    menuToggle.textContent = navLinks.classList.contains('show') ? "✖" : "☰";
};
// Hide menu when link clicked (mobile UX)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 670) {
            navLinks.classList.remove('show');
            menuToggle.textContent = "☰";
        }
    });
});

// Simple contact form disable default submission (for demo)
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thank you for reaching out to Ashu Printing Shop! We'll respond soon.");
    e.target.reset();
});