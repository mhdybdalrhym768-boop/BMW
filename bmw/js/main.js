document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navbarLinks = document.querySelector('.navbar__links');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isActive = navbarLinks.classList.toggle('active');
      mobileMenuBtn.setAttribute('aria-expanded', isActive);
    });
  }

  // Smooth Scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        // Close menu on mobile
        navbarLinks.classList.remove('active');
        if (mobileMenuBtn) {
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Intersection Observer for Scroll Reveals
  const revealElements = document.querySelectorAll('.hidden');
  
  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        
        // If it's the stats container, trigger the counter animation
        if (entry.target.classList.contains('stats__container')) {
          startCounters();
        }

        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Stats Counter Animation
  function startCounters() {
    const counters = document.querySelectorAll('.counter');
    const duration = 2000; // Duration in ms

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const isDecimal = target % 1 !== 0;
      let startTime = null;

      const updateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        // easeOutQuart
        const easeOut = 1 - Math.pow(1 - progress, 4);
        const currentCount = target * easeOut;

        if (isDecimal) {
          counter.innerText = currentCount.toFixed(1);
        } else {
          counter.innerText = Math.floor(currentCount);
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target;
        }
      };

      requestAnimationFrame(updateCount);
    });
  }
});
