/* ---- dropdown toggle ---- */
document.querySelectorAll('.drop-toggle').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const menu = this.nextElementSibling;
    const isOpen = menu.style.display === 'flex';
    document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
    if (!isOpen) menu.style.display = 'flex';
  });
});

/* ---- hamburger toggle ---- */
const hamburger = document.getElementById('hamburger');
const mainNav   = document.getElementById('mainNav');
hamburger.addEventListener('click', () => {
  mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
});

function scrollToSection() {
    document.getElementById("tour-section").scrollIntoView({
        behavior: "smooth"
    });
}