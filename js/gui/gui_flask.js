/**
 * Flask visualization manager
 * Responsibilities:
 * - Render flask graphics
 * - Animate liquid
 * - Handle flask effects
 */
export class FlaskRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particleSystem = new ParticleSystem(canvas);
    
    // Flask dimensions relative to canvas
    this.flaskDimensions = {
      neck: { width: 0.3, height: 0.2 },
      body: { width: 0.8, height: 0.7 },
      base: { width: 0.6, height: 0.1 }
    };

    this.animationProps = {
      waveAmplitude: 5,
      waveFrequency: 0.02,
      waveSpeed: 0.003
    };

    this.lastFrameTime = 0;
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  animate(timestamp) {
    const deltaTime = timestamp - this.lastFrameTime;
    this.lastFrameTime = timestamp;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawFlask();
    this.animateLiquid(deltaTime);
    this.particleSystem.update();
    this.particleSystem.render();

    requestAnimationFrame(this.animate);
  }

  drawFlask() {
    const { width, height } = this.canvas;
    this.ctx.save();

    // Draw flask outline
    this.ctx.beginPath();
    this.ctx.strokeStyle = '#666';
    this.ctx.lineWidth = 2;

    // Neck
    const neckWidth = width * this.flaskDimensions.neck.width;
    const neckHeight = height * this.flaskDimensions.neck.height;
    const neckX = (width - neckWidth) / 2;
    
    // Body
    const bodyWidth = width * this.flaskDimensions.body.width;
    const bodyHeight = height * this.flaskDimensions.body.height;
    const bodyX = (width - bodyWidth) / 2;
    const bodyY = neckHeight;
    
    // Base
    const baseWidth = width * this.flaskDimensions.base.width;
    const baseHeight = height * this.flaskDimensions.base.height;
    const baseX = (width - baseWidth) / 2;
    const baseY = bodyY + bodyHeight;

    // Draw the flask shape
    this.ctx.beginPath();
    this.ctx.moveTo(neckX, 0);
    this.ctx.lineTo(neckX + neckWidth, 0);
    this.ctx.lineTo(neckX + neckWidth, neckHeight);
    this.ctx.quadraticCurveTo(
      bodyX + bodyWidth, neckHeight,
      bodyX + bodyWidth, bodyY + 20
    );
    this.ctx.lineTo(bodyX + bodyWidth, baseY - 20);
    this.ctx.quadraticCurveTo(
      bodyX + bodyWidth, baseY,
      baseX + baseWidth, baseY
    );
    this.ctx.lineTo(baseX, baseY);
    this.ctx.quadraticCurveTo(
      bodyX, baseY,
      bodyX, baseY - 20
    );
    this.ctx.lineTo(bodyX, bodyY + 20);
    this.ctx.quadraticCurveTo(
      bodyX, neckHeight,
      neckX, neckHeight
    );
    this.ctx.closePath();
    
    this.ctx.stroke();
    this.ctx.restore();
  }

  animateLiquid(deltaTime) {
    const { width, height } = this.canvas;
    const time = Date.now() * this.animationProps.waveSpeed;
    
    // Create gradient for liquid
    const gradient = this.ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.1)');
    
    this.ctx.save();
    this.ctx.beginPath();
    
    // Draw wavy liquid surface
    const liquidHeight = height * 0.7; // 70% full for testing
    const waveHeight = Math.sin(time) * this.animationProps.waveAmplitude;
    
    for (let x = 0; x < width; x++) {
      const y = liquidHeight + 
        Math.sin(x * this.animationProps.waveFrequency + time) * 
        this.animationProps.waveAmplitude;
        
      if (x === 0) {
        this.ctx.moveTo(x, y);
      } else {
        this.ctx.lineTo(x, y);
      }
    }
    
    // Complete the liquid shape
    this.ctx.lineTo(width, height);
    this.ctx.lineTo(0, height);
    this.ctx.closePath();
    
    this.ctx.fillStyle = gradient;
    this.ctx.fill();
    this.ctx.restore();
  }

  addEffect(effectType, position) {
    this.particleSystem.addEffect(effectType, position);
  }
}