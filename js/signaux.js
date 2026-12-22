document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.signal-card');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Retourne la carte cliquée
      card.classList.toggle('flipped');
    });
  });
});
