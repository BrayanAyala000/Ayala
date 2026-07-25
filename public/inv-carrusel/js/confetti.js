// ============ CONFETTI ANIMATION ============
class Confetti {
  constructor() {
    this.canvas = document.getElementById('confetti-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.colors = ['#FF6B9D', '#FF8C42', '#FFD93D', '#6BCB77', '#4ECDC4', '#A855F7'];
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height - this.canvas.height,
        size: Math.random() * 8 + 4,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5,
        shape: Math.floor(Math.random() * 3) // 0: rect, 1: circle, 2: triangle
      });
    }
  }

  drawParticle(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate((p.rotation * Math.PI) / 180);
    this.ctx.fillStyle = p.color;

    if (p.shape === 0) {
      // Rectangle
      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
    } else if (p.shape === 1) {
      // Circle
      this.ctx.beginPath();
      this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      this.ctx.fill();
    } else {
      // Triangle
      this.ctx.beginPath();
      this.ctx.moveTo(0, -p.size / 2);
      this.ctx.lineTo(-p.size / 2, p.size / 2);
      this.ctx.lineTo(p.size / 2, p.size / 2);
      this.ctx.closePath();
      this.ctx.fill();
    }

    this.ctx.restore();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;

      if (p.y > this.canvas.height) {
        p.y = -p.size;
        p.x = Math.random() * this.canvas.width;
      }

      this.drawParticle(p);
    });

    requestAnimationFrame(() => this.animate());
  }
}

// Initialize confetti when page loads
document.addEventListener('DOMContentLoaded', () => {
  new Confetti();
});
