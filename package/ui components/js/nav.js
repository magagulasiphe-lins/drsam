const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
const background = document.getElementById('landing-section')

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
});


background.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
    }
});