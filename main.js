// main.js
document.addEventListener('DOMContentLoaded', () => {
  // year in footer
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const expanded = mainNav.style.display === 'block';
      mainNav.style.display = expanded ? '' : 'block';
      navToggle.setAttribute('aria-expanded', !expanded);
    });

    // close nav on link click (mobile)
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 640) mainNav.style.display = '';
      });
    });
  }

  // contact form validation + fake submit
  const form = document.getElementById('contactForm');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const msgEl = document.getElementById('formMsg');

      if (!name || !email || !message) {
        msgEl.textContent = 'Please fill all required fields.';
        msgEl.style.color = 'crimson';
        return;
      }
      // basic email check
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        msgEl.textContent = 'Please enter a valid email address.';
        msgEl.style.color = 'crimson';
        return;
      }

      // simulate success (replace with real endpoint)
      msgEl.textContent = 'Sending…';
      msgEl.style.color = 'black';
      setTimeout(() => {
        msgEl.textContent = 'Thanks — your message was sent!';
        msgEl.style.color = 'green';
        form.reset();
      }, 800);
    });
  }
});
