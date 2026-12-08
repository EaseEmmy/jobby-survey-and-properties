document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  navigation.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

document.querySelectorAll('.faq-item button').forEach(button => {
  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(!isExpanded));
    panel.hidden = isExpanded;
  });
});

const marquee = document.querySelector('.hero-marquee');
const marqueeToggle = document.querySelector('.marquee-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (marquee && marqueeToggle) {
  const updateMarqueeControl = () => {
    marqueeToggle.hidden = reducedMotion.matches;
    if (reducedMotion.matches) marquee.classList.add('is-paused');
  };

  marqueeToggle.addEventListener('click', () => {
    const isPaused = marquee.classList.toggle('is-paused');
    marqueeToggle.setAttribute('aria-pressed', String(isPaused));
    marqueeToggle.setAttribute('aria-label', isPaused ? 'Play image marquee' : 'Pause image marquee');
    marqueeToggle.textContent = isPaused ? 'Play' : 'Pause';
  });

  reducedMotion.addEventListener('change', updateMarqueeControl);
  updateMarqueeControl();
}

function openWhatsApp(message) {
  const url = `https://wa.me/2348020846535?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

const heroQuestion = document.querySelector('#hero-question');
const heroError = document.querySelector('#hero-error');
document.querySelector('.whatsapp-submit')?.addEventListener('click', () => {
  const question = heroQuestion.value.trim();
  if (!question) {
    heroError.textContent = 'Please tell us a little about what you need.';
    heroQuestion.focus();
    return;
  }
  heroError.textContent = '';
  openWhatsApp(`Hello Jobby Surveys & Properties, I would like help with: ${question}`);
});

document.querySelectorAll('.service-link').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    openWhatsApp(`Hello Jobby Surveys & Properties, I would like to ask about ${link.dataset.service}.`);
  });
});

const form = document.querySelector('.enquiry-form');
form?.addEventListener('submit', event => {
  const requiredFields = form.querySelectorAll('[required]');
  let firstInvalid = null;
  requiredFields.forEach(field => {
    const invalid = !field.value.trim();
    field.classList.toggle('invalid', invalid);
    if (invalid && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    event.preventDefault();
    form.querySelector('.form-status').textContent = 'Please complete the required fields.';
    firstInvalid.focus();
  }
});

form?.querySelectorAll('[required]').forEach(field => {
  field.addEventListener('input', () => {
    if (field.value.trim()) field.classList.remove('invalid');
  });
});

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();
