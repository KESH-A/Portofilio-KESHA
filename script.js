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
  // --- Typing effect ---
  const targetElement = document.getElementById("changing-text");
  if (targetElement) {
    // Respect reduced-motion users: show the first word statically instead
    // of running the animation forever.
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

    // Close on Escape for keyboard users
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
});





  const pavatar = document.getElementById('pavatar');
  const modalProject = document.getElementById('modal-project');
  const pmodal = document.getElementById('project-modal');
  const pcloseModalBtn = document.getElementById('pclose-modal');

  if (pavatar) {
    pavatar.addEventListener('click', popenModal);
  }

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

  function popenModal() {
    if (!document.startViewTransition) {
      pmodal.classList.remove('hidden');
      pmodal.classList.add('flex');
      return;
    }

    document.startViewTransition(() => {
      pmodal.classList.remove('hidden');
      pmodal.classList.add('flex');

      pavatar.style.viewTransitionName = 'none';
      modalProject.style.viewTransitionName = 'profile-avatar';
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


      pavatar.style.viewTransitionName = 'profile-avatar';
      modalProject.style.viewTransitionName = 'none';
    });
  }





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