// Mobile nav toggle + basic interactions
(function(){
  const btn = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      const isOpen = menu.getAttribute('aria-hidden') === 'false';
      menu.setAttribute('aria-hidden', String(!isOpen));
      menu.style.display = isOpen ? 'none' : 'block';
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  // Set year in footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Hook demo CTAs to show a simple message (replace with real form or link)
  const demoBtns = document.querySelectorAll('#request-demo, #request-demo-2, .mobile-cta');
  demoBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Replace this with modal, navigation or API call
      alert('Thanks — demo request received. We will contact you shortly.');
    });
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

})();