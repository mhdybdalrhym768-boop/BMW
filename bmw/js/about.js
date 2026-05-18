document.addEventListener('DOMContentLoaded', () => {
  // Parallax Background for Heritage Hero
  const parallaxBg = document.getElementById('parallax-bg');

  if (parallaxBg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          // Subtle downward movement on scroll
          parallaxBg.style.transform = `translateY(${scrolled * 0.4}px) scale(1.1)`;
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // The counter logic is handled globally in main.js
  // (Intersection Observer automatically triggers startCounters() if needed, 
  // but let's ensure it handles non `.stats__container` instances too if we prefer)
  
  // Custom observer for the about page counter
  const aboutCounterParent = document.querySelector('.values');
  const aboutCounters = aboutCounterParent ? aboutCounterParent.querySelectorAll('.counter') : [];

  if (aboutCounters.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutCounters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            let startTime = null;

            const updateCount = (timestamp) => {
              if (!startTime) startTime = timestamp;
              const progress = Math.min((timestamp - startTime) / duration, 1);
              const easeOut = 1 - Math.pow(1 - progress, 4);
              const currentCount = target * easeOut;

              counter.innerText = Math.floor(currentCount);

              if (progress < 1) {
                requestAnimationFrame(updateCount);
              } else {
                counter.innerText = target;
              }
            };
            requestAnimationFrame(updateCount);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(aboutCounterParent);
  }
});
