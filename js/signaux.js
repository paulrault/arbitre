document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.signal-card');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const inner = card.querySelector('.signal-card-inner');
      const isFlipped = card.classList.contains('flipped');

      // Animation GSAP plus fluide et naturelle
      gsap.to(inner, {
        rotationY: isFlipped ? 0 : 180,
        duration: 0.7,
        ease: "power2.inOut",
        onStart: () => {
          // On ajoute/supprime la classe après un très court délai
          // pour rester synchronisé avec l'animation
        }
      });

      card.classList.toggle('flipped');
    });
  });
});
