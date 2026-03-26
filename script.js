/* ============================================
   BRÜDER COFFEE — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     NAVBAR: scroll effect
  ────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load


  /* ──────────────────────────────────────────
     MOBILE NAV
  ────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const openMobileNav = () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileNav = () => {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', openMobileNav);
  mobileClose.addEventListener('click', closeMobileNav);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileNav));


  /* ──────────────────────────────────────────
     MENU TABS
  ────────────────────────────────────────── */
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update tab states
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update panel states
      panels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `tab-${target}`) {
          panel.classList.add('active');
        }
      });
    });
  });


  /* ──────────────────────────────────────────
     SCROLL REVEAL (Intersection Observer)
  ────────────────────────────────────────── */
  const revealElements = document.querySelectorAll(
    '.about-grid, .menu-header, .menu-tabs, .menu-content, ' +
    '.gallery-header, .gallery-grid, .gallery-ig, ' +
    '.member-inner, .visit-grid, .footer-inner'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));


  /* ──────────────────────────────────────────
     SMOOTH ACTIVE NAV LINK HIGHLIGHTING
  ────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${id}`) {
              link.style.color = 'var(--gold)';
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(section => sectionObserver.observe(section));


  /* ──────────────────────────────────────────
     GALLERY ITEM PARALLAX ON HOVER
  ────────────────────────────────────────── */
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      const visual = item.querySelector('.gi-visual');
      if (visual) {
        visual.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
      }
    });

    item.addEventListener('mouseleave', () => {
      const visual = item.querySelector('.gi-visual');
      if (visual) {
        visual.style.transform = '';
      }
    });
  });


  /* ──────────────────────────────────────────
     MEMBERSHIP CARD TILT EFFECT
  ────────────────────────────────────────── */
  const memberCard = document.querySelector('.member-card');

  if (memberCard) {
    memberCard.addEventListener('mousemove', (e) => {
      const rect = memberCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * 12;
      const rotateY = (x - 0.5) * 12;
      memberCard.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    memberCard.addEventListener('mouseleave', () => {
      memberCard.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
      memberCard.style.transition = 'transform 0.5s ease';
    });

    memberCard.addEventListener('mouseenter', () => {
      memberCard.style.transition = 'transform 0.1s ease';
    });
  }


  /* ──────────────────────────────────────────
     HERO PARALLAX (subtle background)
  ────────────────────────────────────────── */
  const heroBg = document.querySelector('.hero-bg');

  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroBg.style.transform = `translateY(${scrolled * 0.2}px)`;
    }, { passive: true });
  }


  /* ──────────────────────────────────────────
     SMOOTH SCROLL for anchor links
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ──────────────────────────────────────────
     MARQUEE: pause on hover
  ────────────────────────────────────────── */
  const marqueeTrack = document.querySelector('.marquee-track');
  const marqueeWrap = document.querySelector('.marquee-wrap');

  if (marqueeWrap && marqueeTrack) {
    marqueeWrap.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeWrap.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

});
