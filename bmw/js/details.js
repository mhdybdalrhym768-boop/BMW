document.addEventListener('DOMContentLoaded', () => {
  // Thumbnail Switcher Logic
  const mainImage = document.getElementById('main-image');
  const thumbBtns = document.querySelectorAll('.thumb-btn');

  if (mainImage && thumbBtns.length > 0) {
    thumbBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        // Remove active class from all
        thumbBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        this.classList.add('active');

        // Swap image src with a slight fade effect
        const newSrc = this.querySelector('img').src;
        mainImage.classList.add('fade');
        
        setTimeout(() => {
          mainImage.src = newSrc;
          mainImage.classList.remove('fade');
        }, 300); // Wait for CSS transition (0.4s setup in CSS, 0.3s delay here creates smoothness)
      });
    });
  }

  // Scroll Parallax Effect on Main Image
  const parallaxImg = document.querySelector('.parallax-img');
  
  if (parallaxImg) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Only do this on desktop for performance and visual sanity
          if (window.innerWidth >= 1024) {
            const scrolled = window.scrollY;
            parallaxImg.style.transform = `translateY(${scrolled * 0.15}px) scale(1.05)`;
          } else {
            parallaxImg.style.transform = `translateY(0) scale(1)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });

    // Reset on resize
    window.addEventListener('resize', () => {
      if (window.innerWidth < 1024) {
        parallaxImg.style.transform = `translateY(0) scale(1)`;
      }
    });
  }

  // ----------------------------------------------------------------------
  // Robust Image Loading, Lazy Loading, and Fallbacks
  // ----------------------------------------------------------------------
  const detailImages = document.querySelectorAll('.gallery__main-image, .thumb-img');
  
  const getFallbackUrl = (img) => {
    // Generate a beautiful, high-quality, generic dark luxury placeholder
    const w = img.classList.contains('thumb-img') ? 400 : 1200;
    const h = img.classList.contains('thumb-img') ? 250 : 675; // 16:9 ratio approx
    const text = img.alt ? encodeURIComponent(img.alt) : 'BMW+Luxury';
    return `https://placehold.co/${w}x${h}/111111/a855f7?text=${text}&font=Montserrat`;
  };

  detailImages.forEach(img => {
    // Enable lazy loading natively
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }

    const handleLoad = () => {
      img.classList.add('img-loaded-state');
    };

    const handleError = () => {
      console.warn(`[BMW Error] Image failed to load: ${img.src}. Using generic premium fallback.`);
      const fallback = getFallbackUrl(img);
      if (img.src !== fallback) {
        img.src = fallback;
      }
    };

    img.addEventListener('load', handleLoad);
    img.addEventListener('error', handleError);

    // If already loaded (cached) before JS runs
    if (img.complete) {
      if (img.naturalWidth > 0) {
        handleLoad();
      } else {
        // Broken image in cache
        handleError();
      }
    }
  });

});
