// ===========================
// MOBILE MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// ===========================
// FORM SUBMIT
// ===========================
function handleSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('emailInput').value.trim();
  const name  = document.getElementById('nameInput').value.trim();

  if (!email || !email.includes('@')) {
    const input = document.getElementById('emailInput');
    input.style.borderColor = '#E24B4A';
    input.focus();
    return;
  }

  // TODO: Remplacez ce bloc par votre intégration ESP
  // Exemple Mailchimp (remplacez l'URL par votre endpoint):
  //   fetch('https://yourlist.us1.list-manage.com/subscribe/post', {
  //     method: 'POST',
  //     body: new URLSearchParams({ EMAIL: email, FNAME: name, ... })
  //   })
  // Exemple Brevo / ConvertKit / MailerLite : similaire

  console.log('Nouvel abonné :', { name, email });

  // Affiche le message de succès
  const form    = document.getElementById('signupForm');
  const success = document.getElementById('successMsg');
  form.style.display    = 'none';
  success.style.display = 'flex';
}

// ===========================
// SCROLL ANIMATIONS
// ===========================
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  const animated = document.querySelectorAll(
    '.profile-card, .tool-card, .benefit-item, .testi-card'
  );
  animated.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ${i * 0.08}s ease, transform 0.5s ${i * 0.08}s ease`;
    observer.observe(el);
  });
});

document.addEventListener('animationend', () => {}, { passive: true });

// Helper appelé par IntersectionObserver
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
  document.head.appendChild(style);
});
