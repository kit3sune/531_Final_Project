const confettiWrapper = document.querySelector('.confetti-wrapper');
// Generate confetti
for (let i = 0; i < 50; i++) {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti-piece');
  confetti.style.left = `${Math.random() * 100}%`;
  confetti.style.setProperty('--fall-duration', `${Math.random() * 3 + 3}s`);
  confetti.style.setProperty('--confetti-color', getRandomColor());
  confettiWrapper.appendChild(confetti);
}
function getRandomColor() {
  const colors = ['#FFFFFF', '#000000', '#EC4DA5',];
  return colors[Math.floor(Math.random() * colors.length)];
}