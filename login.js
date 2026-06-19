/* ============================================================
   login.js — Login page logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* Particles */
  initParticles('bg-canvas');

  /* Animate stat counters */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    setTimeout(() => animateCount(el, target, 1400, suffix), 400);
  });

  /* Password toggle */
  const pwInput  = document.getElementById('password');
  const pwToggle = document.getElementById('pwToggle');
  const eyeIcon  = document.getElementById('eyeIcon');
  const eyeOpen  = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
  const eyeClose = `<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>`;

  pwToggle.addEventListener('click', () => {
    const show = pwInput.type === 'password';
    pwInput.type = show ? 'text' : 'password';
    eyeIcon.innerHTML = show ? eyeClose : eyeOpen;
  });

  /* Form submit */
  const form      = document.getElementById('loginForm');
  const submitBtn = document.getElementById('submitBtn');
  const errBox    = document.getElementById('errBox');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass  = document.getElementById('password').value;

    errBox.classList.remove('show');

    if (!email || !pass) {
      errBox.classList.add('show');
      return;
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    /* Demo auth — replace with real API call */
    setTimeout(() => {
      if (email === 'admin@pixelforge.studio' && pass === 'password123') {
        localStorage.setItem('pf_user', JSON.stringify({
          name: 'Alex Chen',
          role: 'Lead Artist',
          email: email,
          avatar: 'AC',
          isAdmin: true
        }));
        window.location.href = 'dashboard.html';
      } else {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        errBox.classList.add('show');
        /* shake animation */
        const card = document.querySelector('.login-card');
        card.animate([
          { transform:'translateX(0)' },
          { transform:'translateX(-8px)' },
          { transform:'translateX(8px)' },
          { transform:'translateX(-5px)' },
          { transform:'translateX(5px)' },
          { transform:'translateX(0)' }
        ], { duration: 400, easing:'ease-in-out' });
      }
    }, 1600);
  });

  /* Enter key support */
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !submitBtn.classList.contains('loading')) {
      form.requestSubmit();
    }
  });
});