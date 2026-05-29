/*
 * CoHub - Premium Co-Working Space & Business Incubator Template
 * Main JS Bundle
 * Author: Antigravity AI (Senior Frontend Engineer)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initRtl();
  initMobileMenu();
  initScrollNavbar();
  initAccordions();
  initModals();
  initFormValidation();
  initScrollReveal();
  initTestimonialSlider();
});

/* --- 0. FLOATING NAVBAR SCROLL STATE --- */
function initScrollNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* --- 1. DARK / LIGHT MODE --- */
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const body = document.body;

  // Retrieve or detect preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    body.classList.add('dark-mode');
    document.documentElement.classList.add('dark-mode');
    updateThemeUI(true);
  } else {
    body.classList.remove('dark-mode');
    document.documentElement.classList.remove('dark-mode');
    updateThemeUI(false);
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = body.classList.toggle('dark-mode');
      document.documentElement.classList.toggle('dark-mode', isDark);
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeUI(isDark);
    });
  });
}

function updateThemeUI(isDark) {
  const themeIcons = document.querySelectorAll('.theme-toggle-btn i');
  themeIcons.forEach(icon => {
    if (isDark) {
      icon.className = 'fas fa-sun'; // sun icon for switching to light
      icon.setAttribute('title', 'Switch to Light Mode');
    } else {
      icon.className = 'fas fa-moon'; // moon icon for switching to dark
      icon.setAttribute('title', 'Switch to Dark Mode');
    }
  });
}

/* --- 2. RTL LAYOUT SWITCHER --- */
function initRtl() {
  const rtlToggleBtns = document.querySelectorAll('.lang-toggle-btn');
  const html = document.documentElement;

  // Retrieve saved language settings
  const savedDirection = localStorage.getItem('layout-direction') || 'ltr';
  if (savedDirection === 'rtl') {
    html.setAttribute('dir', 'rtl');
    html.setAttribute('lang', 'ar');
  }

  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = html.getAttribute('dir');
      if (currentDir === 'rtl') {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        localStorage.setItem('layout-direction', 'ltr');
      } else {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        localStorage.setItem('layout-direction', 'rtl');
      }
      // Re-trigger layout adjustments if needed
      window.dispatchEvent(new Event('resize'));
    });
  });
}

/* --- 3. MOBILE MENU --- */
function initMobileMenu() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/* --- 4. ACCORDIONS --- */
function initAccordions() {
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isAlreadyActive = item.classList.contains('active');

      // Close all other accordions in the same group
      const parentGroup = item.closest('.accordion');
      if (parentGroup) {
        parentGroup.querySelectorAll('.accordion-item').forEach(sibling => {
          if (sibling !== item) {
            sibling.classList.remove('active');
            sibling.querySelector('.accordion-body').style.maxHeight = null;
          }
        });
      }

      if (isAlreadyActive) {
        item.classList.remove('active');
        body.style.maxHeight = null;
      } else {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

/* --- 5. MODALS & DIALOGS --- */
let activeModal = null;
let lastFocusedElement = null;

function initModals() {
  const modalTriggers = document.querySelectorAll('[data-modal-target]');
  const modalCloses = document.querySelectorAll('[data-modal-close]');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal-target');
      openModal(targetId);
    });
  });

  modalCloses.forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      closeCurrentModal();
    });
  });

  // Close modal when clicking backdrop
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop') || e.target.classList.contains('modal')) {
        closeCurrentModal();
      }
    });
  });

  // Escape key closure & Trap Focus
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) {
      closeCurrentModal();
    }
    if (e.key === 'Tab' && activeModal) {
      handleModalTab(e);
    }
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    lastFocusedElement = document.activeElement;
    modal.classList.add('open');
    activeModal = modal;
    document.body.style.overflow = 'hidden';

    // Focus first input or close button
    const focusable = modal.querySelectorAll('input, select, textarea, button, a');
    if (focusable.length > 0) {
      setTimeout(() => focusable[0].focus(), 100);
    }
  }
}

function closeCurrentModal() {
  if (activeModal) {
    activeModal.classList.remove('open');
    activeModal = null;
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }
}

function handleModalTab(e) {
  const focusables = activeModal.querySelectorAll('input, select, textarea, button, a');
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (e.shiftKey) {
    if (document.activeElement === first) {
      last.focus();
      e.preventDefault();
    }
  } else {
    if (document.activeElement === last) {
      first.focus();
      e.preventDefault();
    }
  }
}

/* --- 6. CLIENT-SIDE VALIDATION --- */
function initFormValidation() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      let isValid = true;
      const inputs = form.querySelectorAll('input, select, textarea');

      inputs.forEach(input => {
        const errorMsg = input.parentElement.querySelector('.validation-msg');

        // Reset
        input.classList.remove('error');
        if (errorMsg) errorMsg.classList.remove('visible');

        // Required Check
        if (input.hasAttribute('required') && !input.value.trim()) {
          isValid = false;
          invalidateField(input, errorMsg, 'This field is required.');
        }

        // Email Check
        else if (input.type === 'email' && input.value.trim()) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(input.value.trim())) {
            isValid = false;
            invalidateField(input, errorMsg, 'Please enter a valid email address.');
          }
        }
        
        // Min Length Check
        else if (input.hasAttribute('minlength') && input.value.trim().length < parseInt(input.getAttribute('minlength'))) {
          isValid = false;
          invalidateField(input, errorMsg, `Minimum length is ${input.getAttribute('minlength')} characters.`);
        }
      });

      if (!isValid) {
        e.preventDefault();
      } else {
        // Mock successful form submission
        const successBanner = form.querySelector('.success-message');
        if (successBanner) {
          e.preventDefault();
          successBanner.style.display = 'block';
          form.reset();
        }
      }
    });
  });
}

function invalidateField(input, msgElement, text) {
  input.classList.add('error');
  if (msgElement) {
    msgElement.innerText = text;
    msgElement.classList.add('visible');
  }
}

/* --- 7. SCROLL REVEAL ANIMATIONS --- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if no support
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

/* --- 8. TESTIMONIAL CAROUSEL --- */
function initTestimonialSlider() {
  const slider = document.querySelector('.testimonial-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.testimonial-card');
  if (slides.length <= 1) return;

  let currentIdx = 0;

  // Build basic navigation controls
  const controls = document.createElement('div');
  controls.style.display = 'flex';
  controls.style.justifyContent = 'center';
  controls.style.gap = '8px';
  controls.style.marginTop = '16px';

  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
    dot.style.width = '12px';
    dot.style.height = '12px';
    dot.style.borderRadius = '50%';
    dot.style.background = idx === 0 ? 'var(--primary)' : 'var(--border-color)';
    dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
    
    dot.addEventListener('click', () => {
      goToSlide(idx);
    });
    controls.appendChild(dot);
  });

  slider.appendChild(controls);

  // Initial hiding
  slides.forEach((slide, idx) => {
    if (idx !== 0) slide.style.display = 'none';
  });

  function goToSlide(idx) {
    slides[currentIdx].style.display = 'none';
    slides[idx].style.display = 'block';

    const dots = controls.querySelectorAll('.slider-dot');
    dots[currentIdx].style.background = 'var(--border-color)';
    dots[idx].style.background = 'var(--primary)';

    currentIdx = idx;
  }

  // Auto rotate every 6 seconds
  setInterval(() => {
    let nextIdx = (currentIdx + 1) % slides.length;
    goToSlide(nextIdx);
  }, 6000);
}
