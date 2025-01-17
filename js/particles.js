/**
 * Particle system manager
 * Responsibilities:
 * - Generate and manage particle effects
 * - Handle particle animation
 * - Provide particle presets for different effects
 */
export class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.effects = {
      bubble: {
        size: { min: 2, max: 6 },
        speed: { min: 0.5, max: 2 },
        lifetime: { min: 1000, max: 3000 },
        opacity: { start: 0.6, end: 0 }
      },
      sparkle: {
        size: { min: 1, max: 3 },
        speed: { min: 1, max: 3 },
        lifetime: { min: 500, max: 1500 },
        opacity: { start: 1, end: 0 }
      }
    };
  }

  addEffect(type, position) {
    const effect = this.effects[type];
    if (!effect) return;

    const particle = {
      x: position.x,
      y: position.y,
      size: this.random(effect.size.min, effect.size.max),
      speed: this.random(effect.speed.min, effect.speed.max),
      lifetime: this.random(effect.lifetime.min, effect.lifetime.max),
      opacity: effect.opacity.start,
      born: Date.now(),
      type
    };

    this.particles.push(particle);
  }

  update() {
    const now = Date.now();
    this.particles = this.particles.filter(particle => {
      const age = now - particle.born;
      if (age >= particle.lifetime) return false;

      // Update particle position and properties
      particle.y -= particle.speed;
      particle.opacity = this.lerp(
        this.effects[particle.type].opacity.start,
        this.effects[particle.type].opacity.end,
        age / particle.lifetime
      );

      return true;
    });
  }

  render() {
    this.ctx.save();
    this.particles.forEach(particle => {
      this.ctx.beginPath();
      this.ctx.globalAlpha = particle.opacity;
      
      if (particle.type === 'bubble') {
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      } else if (particle.type === 'sparkle') {
        this.drawStar(particle.x, particle.y, particle.size);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      }
      
      this.ctx.fill();
    });
    this.ctx.restore();
  }

  drawStar(x, y, size) {
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.rotate(Math.random() * Math.PI * 2);
    
    this.ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      this.ctx.moveTo(0, -size);
      this.ctx.lineTo(0, size);
      this.ctx.rotate(Math.PI / 4);
    }
    
    this.ctx.restore();
  }

  random(min, max) {
    return min + Math.random() * (max - min);
  }

  lerp(start, end, t) {
    return start + (end - start) * t;
  }
}