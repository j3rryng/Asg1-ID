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

const form = document.getElementById('emailForm');
const input = document.getElementById('emailInput');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = input.value.trim();

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    alert('Please enter your email address.');
    return;
  }
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address (e.g., user@example.com).');
    return;
  }

  //restrict to allowed domains
  const allowed = ['@gmail.com', '@yahoo.com', '@outlook.com', '@123.com'];
  const domain = email.slice(email.indexOf('@'));
  if (!allowed.some(d => domain.endsWith(d))) {
    alert('We currently accept addresses ending with: ' + allowed.join(', '));
    return;
  }

  alert('Thank you for subscribing!');
  input.value = '';
});

// Allow Enter key to submit
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') form.dispatchEvent(new Event('submit'));
});