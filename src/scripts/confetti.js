/**
 * Lightweight canvas-based confetti engine
 * No dependencies — pure requestAnimationFrame particle system.
 */

const COLORS = [
  '#3FB950', // green
  '#58A6FF', // cyan
  '#F0C75E', // gold
  '#D29922', // amber
  '#E6EDF3', // white
  '#A371F7', // purple
];

class Particle {
  constructor(canvas) {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height * -1;
    this.size = Math.random() * 6 + 3;
    this.speedY = Math.random() * 2 + 1.5;
    this.speedX = (Math.random() - 0.5) * 2;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 8;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.opacity = 1;
    this.fadeRate = Math.random() * 0.005 + 0.002;
    this.width = this.size;
    this.height = this.size * (Math.random() * 0.5 + 0.5);
    this.wind = (Math.random() - 0.5) * 0.5;
    this.wobble = Math.random() * 10;
    this.wobbleSpeed = Math.random() * 0.1 + 0.05;
  }

  update(time) {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(time * this.wobbleSpeed + this.wobble) * 0.5;
    this.rotation += this.rotationSpeed;
    this.speedX += this.wind * 0.01;
    this.opacity -= this.fadeRate;
  }

  draw(ctx) {
    if (this.opacity <= 0) return;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
    ctx.restore();
  }

  isDead() {
    return this.opacity <= 0;
  }
}

/**
 * Launch confetti on a full-screen canvas.
 * @param {object} options
 * @param {number} options.particleCount - Number of particles
 * @param {number} options.duration - Duration in ms
 * @param {HTMLElement} options.container - Container to attach canvas to
 * @returns {{ stop: () => void, canvas: HTMLCanvasElement }}
 */
export function launchConfetti(options = {}) {
  const {
    particleCount = 150,
    duration = 8000,
    container = document.body,
  } = options;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 9999;
  `;
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let animId;
  let startTime;
  let particles = [];
  let spawnedCount = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  function spawnBatch(count) {
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(canvas));
    }
    spawnedCount += count;
  }

  // Spawn initial burst
  spawnBatch(Math.floor(particleCount * 0.4));

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Gradual spawn over first half of duration
    if (elapsed < duration * 0.5 && spawnedCount < particleCount) {
      const toSpawn = Math.min(
        3,
        particleCount - spawnedCount
      );
      spawnBatch(toSpawn);
    }

    // Update and draw
    for (const p of particles) {
      p.update(elapsed * 0.001);
      p.draw(ctx);
    }

    // Remove dead particles
    particles = particles.filter(p => !p.isDead());

    // Continue or stop
    if (elapsed < duration || particles.length > 0) {
      animId = requestAnimationFrame(animate);
    } else {
      cleanup();
    }
  }

  function cleanup() {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', resize);
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  }

  animId = requestAnimationFrame(animate);

  // Auto-stop after duration + fade time
  const autoStopTimeout = setTimeout(() => {
    // Let remaining particles fade out naturally
  }, duration);

  return {
    stop() {
      clearTimeout(autoStopTimeout);
      cleanup();
    },
    canvas,
  };
}
