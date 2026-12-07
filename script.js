// Navbar scroll state
const navbar = document.getElementById('navbar');
const scrollBug = document.getElementById('scrollBug');
let previousScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  if (scrollBug) {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(window.scrollY / maxScroll, 1);
    const isMovingDown = window.scrollY >= previousScrollY;
    if (window.scrollY > 90) {
      scrollBug.classList.add('is-visible');
      scrollBug.classList.toggle('is-reversing', !isMovingDown);
      scrollBug.style.left = `${5 + progress * 82}%`;
      scrollBug.style.top = `${18 + progress * 58}%`;
    } else {
      scrollBug.classList.remove('is-visible');
    }
    previousScrollY = window.scrollY;
  }
}, { passive: true });

// Micro-simulação de incidente: uma demonstração rápida do impacto de encontrar
// um produto quebrado. Aparece na entrada e aguarda a recuperação automática.
const incidentDemo = document.getElementById('incidentDemo');
const incidentContinue = document.getElementById('incidentContinue');
const incidentSkip = document.getElementById('incidentSkip');
const incidentTrigger = document.getElementById('incidentTrigger');
const incidentTitle = document.getElementById('incidentTitle');
const incidentMessage = document.getElementById('incidentMessage');
const incidentReveal = document.getElementById('incidentReveal');

if (incidentDemo) {
  let revealTimer;

  const finishIncident = () => {
    incidentDemo.classList.add('incident-demo--revealed');
    const isEnglish = document.documentElement.lang === 'en';
    incidentContinue.hidden = true;
    incidentContinue.textContent = isEnglish ? 'I understand. Go to portfolio' : 'Entendi. Ir para o portfólio';
    incidentReveal.classList.add('is-visible');
    revealTimer = window.setTimeout(() => {
      incidentContinue.hidden = false;
      incidentContinue.focus();
    }, 2800);
  };

  const closeIncident = () => {
    clearTimeout(revealTimer);
    document.body.classList.remove('incident-open');
    incidentDemo.classList.add('is-closing');
    window.setTimeout(() => {
      incidentDemo.hidden = true;
      incidentDemo.classList.remove('is-closing', 'incident-demo--revealed');
      incidentReveal.classList.remove('is-visible');
      incidentContinue.hidden = false;
      incidentContinue.textContent = document.documentElement.lang === 'en' ? 'Try again' : 'Tentar novamente';
      incidentDemo.setAttribute('aria-hidden', 'true');
      incidentTrigger?.focus();
    }, 260);
  };

  const openIncident = () => {
    incidentDemo.hidden = false;
    incidentDemo.setAttribute('aria-hidden', 'false');
    document.body.classList.add('incident-open');
    incidentContinue.focus();
  };

  incidentTrigger?.addEventListener('click', openIncident);
  incidentContinue.addEventListener('click', () => {
    if (incidentDemo.classList.contains('incident-demo--revealed')) closeIncident();
    else finishIncident();
  });
  incidentSkip?.addEventListener('click', closeIncident);
  incidentDemo.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeIncident();
  });
}

// Carrossel do Sobre: transforma o currículo em uma sequência curta e navegável.
const aboutCarousel = document.getElementById('aboutCarousel');

if (aboutCarousel) {
  const aboutSlides = [...aboutCarousel.querySelectorAll('[data-about-slide]')];
  const aboutDots = [...aboutCarousel.querySelectorAll('[data-about-to]')];
  const aboutCounter = aboutCarousel.querySelector('[data-about-counter]');
  const aboutTopic = aboutCarousel.querySelector('[data-about-topic]');
  const aboutProgress = aboutCarousel.querySelector('[data-about-progress]');
  const aboutPrev = aboutCarousel.querySelector('[data-about-prev]');
  const aboutNext = aboutCarousel.querySelector('[data-about-next]');
  let aboutIndex = 0;

  const renderAboutSlide = (nextIndex) => {
    aboutIndex = (nextIndex + aboutSlides.length) % aboutSlides.length;
    aboutSlides.forEach((slide, index) => {
      const active = index === aboutIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    aboutDots.forEach((dot, index) => {
      const active = index === aboutIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
    if (aboutCounter) aboutCounter.textContent = `${String(aboutIndex + 1).padStart(2, '0')} / ${String(aboutSlides.length).padStart(2, '0')}`;
    if (aboutTopic) aboutTopic.textContent = aboutSlides[aboutIndex].dataset.topic;
    if (aboutProgress) aboutProgress.style.width = `${((aboutIndex + 1) / aboutSlides.length) * 100}%`;
  };

  aboutPrev?.addEventListener('click', () => renderAboutSlide(aboutIndex - 1));
  aboutNext?.addEventListener('click', () => renderAboutSlide(aboutIndex + 1));
  aboutDots.forEach((dot) => dot.addEventListener('click', () => renderAboutSlide(Number(dot.dataset.aboutTo))));
  aboutCarousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') renderAboutSlide(aboutIndex - 1);
    if (event.key === 'ArrowRight') renderAboutSlide(aboutIndex + 1);
  });
  renderAboutSlide(0);
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// Preparação para analytics: só envia eventos se um provedor compatível estiver configurado.
const trackEvent = (name, params = {}) => {
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...params });
  if (typeof window.gtag === 'function') window.gtag('event', name, params);
};

document.querySelectorAll('[data-track]').forEach((element) => {
  element.addEventListener('click', () => trackEvent(element.dataset.track, {
    location: element.dataset.trackLocation || 'page',
    language: document.documentElement.lang
  }));
});

// Scroll-reveal (Intersection Observer — no external lib)
const revealEls = document.querySelectorAll(
  '.card, .diff-card, .projeto-card, .tag, .contact-link'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(22px)';
  el.style.transition = `opacity .4s ease ${i * 0.035}s, transform .4s ease ${i * 0.035}s`;
  observer.observe(el);
});
