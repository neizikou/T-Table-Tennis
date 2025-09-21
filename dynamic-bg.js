// 全局动态背景脚本
class DynamicBackground {
  constructor() {
    this.container = null;
    this.particles = [];
    this.init();
  }

  init() {
    // 创建背景容器
    this.container = document.createElement('div');
    this.container.className = 'dynamic-background';
    
    // 创建粒子容器
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    
    // 创建网格背景
    const gridBackground = document.createElement('div');
    gridBackground.className = 'grid-background';
    
    // 创建发光效果
    const glow1 = document.createElement('div');
    glow1.className = 'glow-effect';
    
    const glow2 = document.createElement('div');
    glow2.className = 'glow-effect';
    
    // 创建波浪效果
    const wave = document.createElement('div');
    wave.className = 'wave';
    
    // 添加到容器
    this.container.appendChild(gridBackground);
    this.container.appendChild(particlesContainer);
    this.container.appendChild(glow1);
    this.container.appendChild(glow2);
    this.container.appendChild(wave);
    
    // 生成粒子
    this.createParticles(particlesContainer);
    
    // 添加到页面
    document.body.appendChild(this.container);
    
    // 监听窗口大小变化
    window.addEventListener('resize', () => this.handleResize());
  }

  createParticles(container) {
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // 随机位置和大小
      const size = Math.random() * 60 + 40; // 40-100px
      const top = Math.random() * 80 + 10; // 10-90%
      const left = Math.random() * 80 + 10; // 10-90%
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.top = `${top}%`;
      particle.style.left = `${left}%`;
      
      // 随机动画延迟和持续时间
      const delay = Math.random() * 5;
      const duration = Math.random() * 10 + 10; // 10-20s
      
      particle.style.animationDelay = `${delay}s`;
      particle.style.animationDuration = `${duration}s`;
      
      // 随机颜色
      const colors = [
        'rgba(99, 102, 241, 0.3)',
        'rgba(139, 92, 246, 0.3)',
        'rgba(236, 72, 153, 0.3)',
        'rgba(16, 185, 129, 0.3)',
        'rgba(245, 158, 11, 0.3)'
      ];
      
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.background = `radial-gradient(circle, ${randomColor} 0%, transparent 70%)`;
      
      container.appendChild(particle);
      this.particles.push(particle);
    }
  }

  handleResize() {
    // 重新调整粒子位置以适应新窗口大小
    this.particles.forEach(particle => {
      const size = Math.random() * 60 + 40;
      const top = Math.random() * 80 + 10;
      const left = Math.random() * 80 + 10;
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.top = `${top}%`;
      particle.style.left = `${left}%`;
    });
  }

  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
    window.removeEventListener('resize', () => this.handleResize());
  }
}

// 初始化动态背景
let dynamicBackground = null;

function initDynamicBackground() {
  if (!dynamicBackground) {
    dynamicBackground = new DynamicBackground();
  }
}

function destroyDynamicBackground() {
  if (dynamicBackground) {
    dynamicBackground.destroy();
    dynamicBackground = null;
  }
}

// 自动初始化
document.addEventListener('DOMContentLoaded', initDynamicBackground);

// 导出函数
window.DynamicBackground = {
  init: initDynamicBackground,
  destroy: destroyDynamicBackground
};