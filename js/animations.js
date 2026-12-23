// =========================================
// Animations GSAP - Arbitre Débutant
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  // ----- Hero (page d'accueil) -----
  if (document.querySelector('.hero')) {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".hero h1", {
      y: 40,
      opacity: 0,
      duration: 0.8
    })
    .from(".hero-subtitle", {
      y: 30,
      opacity: 0,
      duration: 0.7
    }, "-=0.5")
    .from(".hero-buttons .btn", {
      y: 25,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15
    }, "-=0.4");
  }

  // ----- Cartes Features -----
  if (document.querySelector('.feature-card')) {
    gsap.from(".feature-card", {
      y: 50,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
      delay: 0.3
    });
  }

  // ----- Page Header -----
  if (document.querySelector('.page-header')) {
    gsap.from(".page-header h1", {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out"
    });
    gsap.from(".page-subtitle", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      delay: 0.15,
      ease: "power3.out"
    });
  }

  // ----- Cartes Signaux (apparition) -----
  if (document.querySelector('.signal-card')) {
    gsap.from(".signal-card", {
      scale: 0.85,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "back.out(1.5)",
      delay: 0.2
    });
  }

  // ----- Quiz / Situations card -----
  if (document.querySelector('.quiz-card')) {
    gsap.from(".quiz-card", {
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out"
    });
  }

});
