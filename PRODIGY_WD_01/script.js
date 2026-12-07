const navbar = document.getElementById('navbar');
const links = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section');
function updateNavigation() {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    let current = 'home';
    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= window.innerHeight / 2) current = section.id;
    });
    links.forEach(link => {
        const active = link.hash === '#' + current;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
links.forEach(link => {
    link.addEventListener('mouseenter', () => link.style.color = '#38bdf8');
    link.addEventListener('mouseleave', () => link.style.color = '');
});
updateNavigation();
