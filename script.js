/**
 * DHARMESH VASIYA PORTFOLIO - script.js
 * Features:
 *  1. Custom cursor — dot + ring + canvas particle spark trail
 *  2. Sticky navbar
 *  3. Hamburger menu
 *  4. Active nav link on scroll
 *  5. Scroll reveal animations
 *  6. Skill bar fill on scroll
 *  7. Animated counters
 *  8. Contact form validation
 *  9. Smooth scrolling
 * 10. Hero orb parallax on mouse
 * 11. Project card 3D tilt
 * 12. Hero section load animation
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ================================================
     1. CUSTOM CURSOR — Dot + Ring + Particle Canvas
  ================================================ */

  const cursorDot  = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const canvas     = document.getElementById('cursorCanvas');
  const ctx        = canvas ? canvas.getContext('2d') : null;

  // Skip cursor logic on touch devices
  const isTouchDevice = () => window.matchMedia('(pointer: coarse)').matches;

  if (!isTouchDevice() && cursorDot && cursorRing && canvas && ctx) {

    /* --- Canvas sizing --- */
    const resizeCanvas = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    /* --- Particle class --- */
    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        // Random velocity burst
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.5 + 0.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 1; // slight upward drift
        this.alpha = 1;
        this.radius = Math.random() * 3 + 1;
        // Cycle through brand colors
        const palette = [
          '0,198,255',   // cyan
          '247,37,133',  // pink
          '114,9,183',   // purple
          '76,201,240',  // light blue
          '255,255,255', // white
        ];
        this.color = palette[Math.floor(Math.random() * palette.length)];
        this.decay = Math.random() * 0.018 + 0.012;
      }
      update() {
        this.x  += this.vx;
        this.y  += this.vy;
        this.vy += 0.06; // gravity
        this.vx *= 0.97; // drag
        this.alpha -= this.decay;
      }
      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = Math.max(this.alpha, 0);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${this.color}, 0.8)`;
        ctx.fill();
        ctx.restore();
      }
      isDead() { return this.alpha <= 0; }
    }

    let particles = [];

    /* --- Mouse position tracking --- */
    let mouseX = -200, mouseY = -200;
    // Ring lags behind with lerp
    let ringX = -200, ringY = -200;
    let lastX = -200, lastY = -200;
    let isMoving = false;
    let moveTimer;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Move dot instantly
      cursorDot.style.left  = mouseX + 'px';
      cursorDot.style.top   = mouseY + 'px';

      // Spawn particles only when moving fast enough
      const dx = mouseX - lastX;
      const dy = mouseY - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 4) {
        // Spawn 2-4 particles per movement event
        const count = Math.floor(dist / 6) + 1;
        for (let i = 0; i < Math.min(count, 4); i++) {
          // Spread spawn point slightly along movement direction
          const t = i / Math.max(count, 1);
          const px = lastX + dx * t + (Math.random() - 0.5) * 4;
          const py = lastY + dy * t + (Math.random() - 0.5) * 4;
          particles.push(new Particle(px, py));
        }
      }

      lastX = mouseX;
      lastY = mouseY;
      isMoving = true;
      clearTimeout(moveTimer);
      moveTimer = setTimeout(() => { isMoving = false; }, 100);
    });

    /* --- Hover state: enlarge ring when over links/buttons --- */
    const interactables = 'a, button, input, textarea, [role="button"], .skill-card, .project-card, .edu-card, .fab';
    document.querySelectorAll(interactables).forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    /* --- Click pulse --- */
    document.addEventListener('mousedown', () => {
      document.body.classList.add('cursor-click');
      // Burst of particles on click
      for (let i = 0; i < 14; i++) {
        particles.push(new Particle(mouseX, mouseY));
      }
    });
    document.addEventListener('mouseup', () => {
      setTimeout(() => document.body.classList.remove('cursor-click'), 150);
    });

    /* --- Hide cursor when leaving window --- */
    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity  = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity  = '1';
      cursorRing.style.opacity = '1';
    });

    /* --- Animation loop --- */
    const animate = () => {
      // Clear canvas each frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lerp ring towards cursor
      const lerpFactor = 0.12;
      ringX += (mouseX - ringX) * lerpFactor;
      ringY += (mouseY - ringY) * lerpFactor;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';

      // Update + draw particles
      particles = particles.filter(p => !p.isDead());
      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });

      requestAnimationFrame(animate);
    };
    animate();

  } // end custom cursor block


  /* ================================================
     2. STICKY NAVBAR
  ================================================ */
  const navbar = document.getElementById('navbar');

  const handleNavbar = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleNavbar, { passive: true });
  handleNavbar();


  /* ================================================
     3. HAMBURGER MENU
  ================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });


  /* ================================================
     4. ACTIVE NAV LINK ON SCROLL
  ================================================ */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });


  /* ================================================
     5. SCROLL REVEAL
  ================================================ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = parseInt(el.dataset.delay || 0);
        setTimeout(() => el.classList.add('visible'), delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ================================================
     6. SKILL BAR FILL
  ================================================ */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        setTimeout(() => { fill.style.width = fill.dataset.width + '%'; }, 300);
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  skillFills.forEach(fill => skillObserver.observe(fill));


  /* ================================================
     7. ANIMATED COUNTERS
  ================================================ */
  const counters = document.querySelectorAll('.stat-num');

  const animateCounter = (el, target) => {
    let current = 0;
    const step  = target / (1400 / 16);
    const update = () => {
      current += step;
      if (current >= target) { el.textContent = target; return; }
      el.textContent = Math.floor(current);
      requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.target));
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(counter => counterObserver.observe(counter));


  /* ================================================
     8. CONTACT FORM VALIDATION
  ================================================ */
  const contactForm  = document.getElementById('contactForm');
  const formSuccess  = document.getElementById('formSuccess');
  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError    = document.getElementById('nameError');
  const emailError   = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  const showError  = (el, errEl, msg) => { el.classList.add('error'); errEl.textContent = msg; };
  const clearError = (el, errEl)       => { el.classList.remove('error'); errEl.textContent = ''; };
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  nameInput.addEventListener('blur',    () => {
    const v = nameInput.value.trim();
    if (!v) showError(nameInput, nameError, 'Name is required.');
    else if (v.length < 2) showError(nameInput, nameError, 'At least 2 characters.');
    else clearError(nameInput, nameError);
  });
  emailInput.addEventListener('blur',   () => {
    const v = emailInput.value.trim();
    if (!v) showError(emailInput, emailError, 'Email is required.');
    else if (!validEmail(v)) showError(emailInput, emailError, 'Enter a valid email.');
    else clearError(emailInput, emailError);
  });
  messageInput.addEventListener('blur', () => {
    const v = messageInput.value.trim();
    if (!v) showError(messageInput, messageError, 'Message is required.');
    else if (v.length < 10) showError(messageInput, messageError, 'At least 10 characters.');
    else clearError(messageInput, messageError);
  });

  [nameInput, emailInput, messageInput].forEach(el => {
    el.addEventListener('input', () => el.classList.remove('error'));
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    const nv = nameInput.value.trim();
    if (!nv) { showError(nameInput, nameError, 'Name is required.'); ok = false; }
    else if (nv.length < 2) { showError(nameInput, nameError, 'At least 2 characters.'); ok = false; }
    else clearError(nameInput, nameError);

    const ev = emailInput.value.trim();
    if (!ev) { showError(emailInput, emailError, 'Email is required.'); ok = false; }
    else if (!validEmail(ev)) { showError(emailInput, emailError, 'Enter a valid email.'); ok = false; }
    else clearError(emailInput, emailError);

    const mv = messageInput.value.trim();
    if (!mv) { showError(messageInput, messageError, 'Message is required.'); ok = false; }
    else if (mv.length < 10) { showError(messageInput, messageError, 'At least 10 characters.'); ok = false; }
    else clearError(messageInput, messageError);

    if (ok) {
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled  = true;

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        btn.disabled  = false;
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1800);
    }
  });


  /* ================================================
     9. SMOOTH SCROLL
  ================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
      }
    });
  });


  /* ================================================
     10. HERO ORB PARALLAX
  ================================================ */
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      document.querySelectorAll('.hero-orb').forEach((orb, i) => {
        const f = (i + 1) * 20;
        orb.style.transform = `translate(${x * f}px, ${y * f}px)`;
      });
    });
  }


  /* ================================================
     11. PROJECT CARD 3D TILT
  ================================================ */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transition = 'transform 0.08s ease';
      card.style.transform  = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s ease';
      card.style.transform  = '';
    });
  });


  /* ================================================
     12. HERO LOAD ANIMATION
  ================================================ */
  window.addEventListener('load', () => {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 200 + i * 130);
    });
  });


  /* ================================================
     13. RE-REGISTER new interactable elements 
         for cursor hover (dynamically added ones)
  ================================================ */
  if (!isTouchDevice()) {
    const addCursorHover = () => {
      document.querySelectorAll('.skill-card, .edu-card, .timeline-card').forEach(el => {
        if (!el.dataset.cursorBound) {
          el.dataset.cursorBound = '1';
          el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
          el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        }
      });
    };
    // Run once elements are revealed
    setTimeout(addCursorHover, 1000);
  }

}); // end DOMContentLoaded