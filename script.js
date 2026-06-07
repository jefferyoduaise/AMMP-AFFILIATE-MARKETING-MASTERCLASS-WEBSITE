// ============================================================
//  AMMP — Affiliate Marketing Masterclass Platform
//  JavaScript · Jeffery Ubaroghene Oduaise · CEO
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- CUSTOM CURSOR ---- */
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');

  if (window.innerWidth > 900) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
      setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top  = e.clientY + 'px';
      }, 80);
    });

    document.querySelectorAll('a, button, .ebook-card, .feat-card, .skill-pill').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(2)';
        cursorFollower.style.transform = 'translate(-50%,-50%) scale(1.5)';
        cursorFollower.style.opacity = '0.8';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%,-50%) scale(1)';
        cursorFollower.style.opacity = '0.5';
      });
    });
  } else {
    cursor.style.display = 'none';
    cursorFollower.style.display = 'none';
  }

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('active', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    const spans = hamburger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* ---- REVEAL ON SCROLL ---- */
  const reveals = document.querySelectorAll('.reveal, .feat-card, .ebook-card, .testi-card, .about-card-wrap, .contact-item, .about-text, .platform-desc');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ---- COUNTER ANIMATION ---- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const start = performance.now();

    function update(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(update);
  }

  /* ---- SMOOTH SCROLL FOR ALL ANCHOR LINKS ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  /* ---- EBOOK CARD TILT EFFECT ---- */
  document.querySelectorAll('.ebook-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      const rotateX = ((y - midY) / midY) * -5;
      const rotateY = ((x - midX) / midX) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- HERO PARTICLE EFFECT (subtle) ---- */
  const hero = document.querySelector('.hero');
  if (hero && window.innerWidth > 900) {
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position: absolute;
        width: ${Math.random() * 3 + 1}px;
        height: ${Math.random() * 3 + 1}px;
        background: rgba(245,158,11,${Math.random() * 0.4 + 0.1});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatDot ${Math.random() * 8 + 6}s ease-in-out infinite;
        animation-delay: ${Math.random() * 6}s;
        pointer-events: none;
      `;
      hero.appendChild(dot);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatDot {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
        33% { transform: translate(${Math.random() > .5 ? '' : '-'}${Math.floor(Math.random()*20)+10}px, -${Math.floor(Math.random()*20)+10}px) scale(1.2); opacity: 0.8; }
        66% { transform: translate(-${Math.floor(Math.random()*10)+5}px, ${Math.floor(Math.random()*15)+5}px) scale(0.9); opacity: 0.5; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ---- FEAT CARDS STAGGER ---- */
  document.querySelectorAll('.feat-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 0.1}s`;
  });

  /* ---- SELAR LINK TRACKING ---- */
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const ebookTitle = btn.closest('.ebook-card').querySelector('.cover-content h3').textContent;
      console.log(`[AMMP] Purchase click: ${ebookTitle}`);
      // Analytics tracking would go here
    });
  });

  /* ---- TYPING EFFECT ON HERO SUB ---- */
  function typeEffect(element, speed = 18) {
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    let i = 0;
    const timer = setInterval(() => {
      element.innerHTML = text.slice(0, i);
      i++;
      if (i > text.length) clearInterval(timer);
    }, speed);
  }

  /* ---- SCROLL PROGRESS BAR ---- */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px;
    background: linear-gradient(90deg, #f59e0b, #d97706);
    z-index: 9999; transition: width .1s ease;
    width: 0%;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });

  /* ---- PLATFORM CARDS HOVER GLOW ---- */
  document.querySelectorAll('.feat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(245,158,11,0.12) 0%, rgba(255,255,255,0.05) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

});

/* ---- CONTACT FORM ---- */
function sendMessage() {
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();
  const btn = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');

  if (!name || !email || !message) {
    alert('Please fill in all fields before sending.');
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  btn.textContent = 'Sending…';
  btn.style.opacity = '.7';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Message Sent! ✓';
    btn.style.background = '#10b981';
    btn.style.opacity = '1';
    success.style.display = 'block';

    document.getElementById('fname').value = '';
    document.getElementById('femail').value = '';
    document.getElementById('fmessage').value = '';

    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
      success.style.display = 'none';
    }, 4000);
  }, 1200);
}

/* ---- NEWSLETTER ---- */
function subscribeNewsletter() {
  const email = document.getElementById('nlEmail').value.trim();
  const success = document.getElementById('nlSuccess');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  success.style.display = 'block';
  document.getElementById('nlEmail').value = '';

  setTimeout(() => {
    success.style.display = 'none';
  }, 4000);
}
