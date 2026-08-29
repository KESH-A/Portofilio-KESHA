const words = ["Developer", "Designer", "Problem Solver", "Creator"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(targetElement) {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    targetElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    targetElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(() => typeEffect(targetElement), 2000);
    return;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  const speed = isDeleting ? 50 : 100;
  setTimeout(() => typeEffect(targetElement), speed);
}

document.addEventListener("DOMContentLoaded", () => {
  const targetElement = document.getElementById("changing-text");
  if (targetElement) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      targetElement.textContent = words[0];
    } else {
      typeEffect(targetElement);
    }
  }

  const avatar = document.getElementById('avatar');
  const modalAvatar = document.getElementById('modal-avatar');
  const modal = document.getElementById('profile-modal');
  const closeModalBtn = document.getElementById('close-modal');

  if (avatar) {
    avatar.addEventListener('click', openModal);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModalFunc);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModalFunc();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModalFunc();
      }
    });
  }

  function openModal() {
    if (!document.startViewTransition) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      return;
    }

    document.startViewTransition(() => {
      modal.classList.remove('hidden');
      modal.classList.add('flex');

      avatar.style.viewTransitionName = 'none';
      modalAvatar.style.viewTransitionName = 'profile-avatar';
    });
  }

  function closeModalFunc() {
    if (!document.startViewTransition) {
      modal.classList.remove('flex');
      modal.classList.add('hidden');
      return;
    }

    document.startViewTransition(() => {
      modal.classList.remove('flex');
      modal.classList.add('hidden');

      avatar.style.viewTransitionName = 'profile-avatar';
      modalAvatar.style.viewTransitionName = 'none';
    });
  }

  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  const barTop = document.getElementById('bar-top');
  const barMid = document.getElementById('bar-mid');
  const barBottom = document.getElementById('bar-bottom');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  let isMenuOpen = false;
  let isMenuAnimating = false;

  function openMobileMenu() {
    if (isMenuOpen || isMenuAnimating) return;
    isMenuOpen = true;
    isMenuAnimating = true;

    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('flex');
    mobileMenuOverlay.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');

    barTop.classList.add('rotate-45', 'translate-y-0');
    barTop.classList.remove('-translate-y-2');
    barMid.classList.add('opacity-0', 'scale-x-0');
    barBottom.classList.add('-rotate-45', 'translate-y-0');
    barBottom.classList.remove('translate-y-2');
    menuToggle.setAttribute('aria-expanded', 'true');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-4', 'scale-95');
        mobileMenu.classList.add('opacity-100', 'translate-y-0', 'scale-100');
        mobileMenuOverlay.classList.remove('opacity-0');
        mobileMenuOverlay.classList.add('opacity-100');

        mobileNavLinks.forEach((link) => {
          link.classList.remove('opacity-0', '-translate-y-2');
          link.classList.add('opacity-100', 'translate-y-0');
        });
      });
    });

    setTimeout(() => {
      isMenuAnimating = false;
    }, 300);
  }

  function closeMobileMenu() {
    if (!isMenuOpen || isMenuAnimating) return;
    isMenuOpen = false;
    isMenuAnimating = true;

    mobileMenu.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
    mobileMenu.classList.add('opacity-0', '-translate-y-4', 'scale-95');
    mobileMenuOverlay.classList.remove('opacity-100');
    mobileMenuOverlay.classList.add('opacity-0');

    mobileNavLinks.forEach((link) => {
      link.classList.remove('opacity-100', 'translate-y-0');
      link.classList.add('opacity-0', '-translate-y-2');
    });

    barTop.classList.remove('rotate-45', 'translate-y-0');
    barTop.classList.add('-translate-y-2');
    barMid.classList.remove('opacity-0', 'scale-x-0');
    barBottom.classList.remove('-rotate-45', 'translate-y-0');
    barBottom.classList.add('translate-y-2');
    menuToggle.setAttribute('aria-expanded', 'false');

    setTimeout(() => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
      mobileMenuOverlay.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      isMenuAnimating = false;
    }, 300);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (isMenuOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMobileMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && isMenuOpen) {
      closeMobileMenu();
    }
  });

  const projectImages = document.querySelectorAll('.project-image');
  const modalProject = document.getElementById('modal-project');
  const pmodal = document.getElementById('project-modal');
  const pcloseModalBtn = document.getElementById('pclose-modal');
  const modalProjectTitle = document.getElementById('modal-project-title');
  const modalProjectLink = document.getElementById('modal-project-link');

  projectImages.forEach((img) => {
    img.addEventListener('click', () => popenModal(img));
  });

  if (pcloseModalBtn) {
    pcloseModalBtn.addEventListener('click', pcloseModalFunc);
  }

  if (pmodal) {
    pmodal.addEventListener('click', (e) => {
      if (e.target === pmodal) pcloseModalFunc();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !pmodal.classList.contains('hidden')) {
        pcloseModalFunc();
      }
    });
  }

  function popenModal(img) {
    const title = img.dataset.title || '';
    const demoUrl = img.dataset.demo || '';
    const src = img.getAttribute('src');

    modalProjectTitle.textContent = title;

    if (demoUrl) {
      modalProjectLink.href = demoUrl;
      modalProjectLink.classList.remove('hidden');
    } else {
      modalProjectLink.classList.add('hidden');
    }

    if (!document.startViewTransition) {
      modalProject.src = src;
      pmodal.classList.remove('hidden');
      pmodal.classList.add('flex');
      return;
    }

    document.startViewTransition(() => {
      modalProject.src = src;
      pmodal.classList.remove('hidden');
      pmodal.classList.add('flex');

      img.style.viewTransitionName = 'none';
      modalProject.style.viewTransitionName = 'project-avatar';
    });
  }

  function pcloseModalFunc() {
    if (!document.startViewTransition) {
      pmodal.classList.remove('flex');
      pmodal.classList.add('hidden');
      return;
    }

    document.startViewTransition(() => {
      pmodal.classList.remove('flex');
      pmodal.classList.add('hidden');

      projectImages.forEach((img) => {
        img.style.viewTransitionName = 'none';
      });
      modalProject.style.viewTransitionName = 'none';
    });
  }
});

const scrollTopBtn = document.getElementById('ScrollToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
    scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
  } else {
    scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
    scrollTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
  }
});