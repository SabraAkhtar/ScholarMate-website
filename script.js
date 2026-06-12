/* ============================================
   ScholarMate Consultant — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Page Loader ----
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 400);
    });
    // Fallback: hide loader after 3 seconds
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  const scrollTopBtn = document.querySelector('.scroll-top');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll to top button
    if (scrollTopBtn) {
      if (scrollY > 500) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }

    // Active nav link
    updateActiveNavLink();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on load

  // ---- Mobile Menu ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinkItems = document.querySelectorAll('.nav-link');

  function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
  }

  navLinkItems.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && hamburger && hamburger.classList.contains('active')) {
      closeMenu();
    }
  });

  // ---- Smooth Scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Active Nav Link on Scroll ----
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  // ---- Scroll Animations (Intersection Observer) ----
  const animatedElements = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    const animObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          animObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => animObserver.observe(el));
  } else {
    // Fallback: show all
    animatedElements.forEach(el => el.classList.add('animated'));
  }

  // ---- Animated Counters ----
  const counters = document.querySelectorAll('[data-target]');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(ease * (target - start) + start);

      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // ---- Testimonial Carousel ----
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.carousel-dot');
  let currentSlide = 0;
  let totalSlides = dots.length;
  let autoplayInterval;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;

    if (track) {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  if (totalSlides > 0) {
    goToSlide(0);
    startAutoplay();
  }

  // Pause on hover
  const carouselEl = document.querySelector('.testimonial-carousel');
  if (carouselEl) {
    carouselEl.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carouselEl.addEventListener('mouseleave', startAutoplay);
  }

  // Touch swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  if (carouselEl) {
    carouselEl.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselEl.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToSlide(currentSlide + 1);
        } else {
          goToSlide(currentSlide - 1);
        }
        resetAutoplay();
      }
    }, { passive: true });
  }

  // ---- FAQ Accordion ----
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all
        faqItems.forEach(other => other.classList.remove('active'));

        // Toggle current
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // ---- Timeline Animation ----
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const timelineProgress = document.querySelector('.timeline-progress');

  if (timelineSteps.length > 0 && 'IntersectionObserver' in window) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Activate steps sequentially
          timelineSteps.forEach((step, index) => {
            setTimeout(() => {
              step.classList.add('active');
            }, index * 300);
          });

          // Animate progress bar
          if (timelineProgress) {
            setTimeout(() => {
              timelineProgress.style.width = '100%';
            }, 200);
          }

          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    timelineObserver.observe(document.querySelector('.timeline'));
  }

  // ---- Contact Form Handling ----
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Gather values
      const name = this.querySelector('#form-name').value.trim();
      const email = this.querySelector('#form-email').value.trim();
      const phone = this.querySelector('#form-phone').value.trim();
      const service = this.querySelector('#form-service').value;
      const message = this.querySelector('#form-message-input').value.trim();

      // Validation
      if (!name || !email || !phone || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate submission
      const submitBtn = this.querySelector('.form-submit');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Send data to Web3Forms
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: "YOUR_WEB3FORMS_KEY_HERE", // User needs to insert their key
          name: name,
          email: email,
          phone: phone,
          service: service,
          message: message
        })
      })
      .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
          showFormMessage('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
          contactForm.reset();
        } else {
          console.log(response);
          showFormMessage('Oops! Something went wrong. ' + json.message, 'error');
        }
      })
      .catch(error => {
        console.log(error);
        showFormMessage('Oops! Something went wrong. Please try again.', 'error');
      })
      .finally(() => {
        submitBtn.textContent = 'Send Message ✉️';
        submitBtn.disabled = false;
      });
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormMessage(text, type) {
    if (formMessage) {
      formMessage.textContent = text;
      formMessage.className = 'form-message ' + type;

      // Auto hide after 5 seconds
      setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.style.display = 'none';
      }, 5000);
    }
  }

  // ---- Scroll To Top ----
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Typewriter Effect ----
  const typedElement = document.querySelector('.hero-typed');
  if (typedElement) {
    const phrases = [
      'Study in the UK 🇬🇧',
      'Study in the USA 🇺🇸',
      'Study in Canada 🇨🇦',
      'Study in Australia 🇦🇺',
      'Study in Germany 🇩🇪',
      'Study in Turkey 🇹🇷',
      'Achieve Your Dreams 🎓'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function type() {
      const current = phrases[phraseIndex];

      if (isDeleting) {
        typedElement.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
      } else {
        typedElement.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80;
      }

      if (!isDeleting && charIndex === current.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    }

    type();
  }

  // ---- Parallax Floating Shapes ----
  const shapes = document.querySelectorAll('.shape');
  
  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768) return;
    
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 0.5;
      const dx = (x - 0.5) * speed * 40;
      const dy = (y - 0.5) * speed * 40;
      shape.style.transform = `translate(${dx}px, ${dy}px)`;
    });
  }, { passive: true });

  // ---- Hero Slider ----
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroPrevBtn = document.getElementById('hero-prev');
  const heroNextBtn = document.getElementById('hero-next');
  
  if (heroSlides.length > 0) {
    let currentHeroSlide = 0;
    let heroAutoplay;

    function goToHeroSlide(index) {
      heroSlides[currentHeroSlide].classList.remove('active');
      if (heroDots[currentHeroSlide]) heroDots[currentHeroSlide].classList.remove('active');
      
      currentHeroSlide = index;
      if (currentHeroSlide < 0) currentHeroSlide = heroSlides.length - 1;
      if (currentHeroSlide >= heroSlides.length) currentHeroSlide = 0;
      
      heroSlides[currentHeroSlide].classList.add('active');
      if (heroDots[currentHeroSlide]) heroDots[currentHeroSlide].classList.add('active');
    }

    function nextHeroSlide() {
      goToHeroSlide(currentHeroSlide + 1);
    }

    function prevHeroSlide() {
      goToHeroSlide(currentHeroSlide - 1);
    }

    function resetHeroAutoplay() {
      clearInterval(heroAutoplay);
      heroAutoplay = setInterval(nextHeroSlide, 5000);
    }

    if (heroPrevBtn) {
      heroPrevBtn.addEventListener('click', () => {
        prevHeroSlide();
        resetHeroAutoplay();
      });
    }

    if (heroNextBtn) {
      heroNextBtn.addEventListener('click', () => {
        nextHeroSlide();
        resetHeroAutoplay();
      });
    }

    heroDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToHeroSlide(index);
        resetHeroAutoplay();
      });
    });

    // Start autoplay
    heroAutoplay = setInterval(nextHeroSlide, 5000);

    // Touch swipe support for Hero Slider
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      let heroTouchStartX = 0;
      let heroTouchEndX = 0;

      heroSection.addEventListener('touchstart', (e) => {
        heroTouchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      heroSection.addEventListener('touchend', (e) => {
        heroTouchEndX = e.changedTouches[0].screenX;
        const diff = heroTouchStartX - heroTouchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            nextHeroSlide();
          } else {
            prevHeroSlide();
          }
          resetHeroAutoplay();
        }
      }, { passive: true });
    }
  }

  // ---- ESC key closes mobile menu ----
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });

  // ---- Theme Toggle (Light/Dark Mode) ----
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  
  if (themeToggle) {
    // Check for saved theme
    const savedTheme = localStorage.getItem('scholarmate_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('scholarmate_theme', newTheme);
      
      themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
  }

});
