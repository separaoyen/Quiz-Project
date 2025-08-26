// animations.js - Background animation effects

// Create floating particles
function createParticle() {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  particle.style.left = Math.random() * 100 + 'vw';
  particle.style.animationDelay = Math.random() * 8 + 's';
  particle.style.animationDuration = (Math.random() * 3 + 6) + 's';
  document.querySelector('.background-animation').appendChild(particle);

  // Remove particle after animation
  setTimeout(() => {
    particle.remove();
  }, 8000);
}

// Create particles periodically
setInterval(createParticle, 500);

// Add mouse interaction with floating shapes
document.addEventListener('mousemove', (e) => {
  const shapes = document.querySelectorAll('.floating-shape');
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;
  
  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 0.5;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    
    shape.style.transform += ` translate(${x}px, ${y}px)`;
  });
});

// Optional: Add shape collision detection and bounce effects
function animateShapes() {
  const shapes = document.querySelectorAll('.floating-shape');
  
  shapes.forEach((shape, index) => {
    // Add random movement variations
    const randomX = (Math.random() - 0.5) * 30;
    const randomY = (Math.random() - 0.5) * 30;
    
    shape.style.transform += ` translate(${randomX}px, ${randomY}px)`;
  });
}

// Trigger random shape movements every 3 seconds
setInterval(animateShapes, 3000);