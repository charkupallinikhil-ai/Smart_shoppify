const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const sections = document.querySelectorAll('section[id]');
const chips = document.querySelectorAll('.demo-chip');
const openChatBtn = document.getElementById('openChatBtn');
const refreshChatBtnSection = document.getElementById('refreshChatBtnSection');
const messengerRoot = document.getElementById('messenger-root');

const AGENT_ID = '1e4867d2-aa85-4372-873a-4a7367700822';

function createMessenger() {
  messengerRoot.innerHTML = '';

  const messenger = document.createElement('df-messenger');
  messenger.setAttribute('intent', 'WELCOME');
  messenger.setAttribute('chat-title', 'Smart_Shopify');
  messenger.setAttribute('agent-id', AGENT_ID);
  messenger.setAttribute('language-code', 'en');

  messengerRoot.appendChild(messenger);
}

function refreshChat() {
  createMessenger();
}

function scrollToDemo() {
  const demo = document.getElementById('demo');
  if (!demo) return;

  demo.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = Number(counter.dataset.target) || 0;
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(update);
  });
}

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
});

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

document.querySelectorAll('a[href="#demo"]').forEach(link => {
  link.addEventListener('click', () => {
    setTimeout(scrollToDemo, 100);
  });
});

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    scrollToDemo();

    setTimeout(() => {
      alert(`Open the chatbot bubble at the bottom-right and type:\n\n"${chip.textContent}"`);
    }, 450);
  });
});

if (openChatBtn) {
  openChatBtn.addEventListener('click', () => {
    scrollToDemo();
    setTimeout(() => {
      alert('Use the chatbot bubble at the bottom-right corner.');
    }, 300);
  });
}

if (refreshChatBtnSection) {
  refreshChatBtnSection.addEventListener('click', refreshChat);
}

window.addEventListener('load', () => {
  createMessenger();
  setTimeout(animateCounters, 500);
});