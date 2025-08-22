document.addEventListener('DOMContentLoaded', () => {

  /* ========= Typewriter ========== */
  const typingText = "a Full Stack Developer | I build web applications with passion and precision.";
  const typingEl = document.getElementById('typing');
  let tIndex = 0;
  function typeLoop() {
    if (!typingEl) return;
    if (tIndex < typingText.length) {
      typingEl.textContent += typingText.charAt(tIndex++);
      setTimeout(typeLoop, 35);
    } else {
      setTimeout(() => { typingEl.textContent = ''; tIndex = 0; typeLoop(); }, 3200);
    }
  }
  typeLoop();

  /* ===== Mobile menu toggle ===== */
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', () => {
      mainNav.style.display = (mainNav.style.display === 'flex') ? 'none' : 'flex';
    });
  }

  /* ===== Smooth scroll & active nav highlight ===== */
  const navLinks = document.querySelectorAll('.nav-link');
  function setActiveNav() {
    const offset = window.innerHeight * 0.4;
    let current = '';
    document.querySelectorAll('section[id]').forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= offset) { current = sec.id; }
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href')?.slice(1) === current));
  }
  window.addEventListener('scroll', setActiveNav);
  window.addEventListener('load', setActiveNav);

  /* ===== Re-usable intersection observer for scroll animations ===== */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.project-card').forEach(card => observer.observe(card));

});