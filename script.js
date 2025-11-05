// Mobile Menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Scroll-based fade-in animation
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

fadeEls.forEach(el => observer.observe(el));

// Contact form
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill out all fields!');
    return;
  }

  alert(`Thanks, ${name}! Your message has been sent.`);
  form.reset();
});


  // Hover animation effect
  document.querySelectorAll('#projects a').forEach(link => {
    link.addEventListener('mouseover', () => {
      link.style.transform = 'scale(1.05)';
      link.style.boxShadow = '0 0 20px rgba(255,255,255,0.3)';
    });
    link.addEventListener('mouseout', () => {
      link.style.transform = 'scale(1)';
      link.style.boxShadow = '0 0 10px rgba(255,255,255,0.1)';
    });
  });
