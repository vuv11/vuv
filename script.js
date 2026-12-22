// Sparkle trail that follows the mouse
const canvas = document.createElement('canvas');
canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5';
document.body.appendChild(canvas);
const pen = canvas.getContext('2d');
let sparks = [];

function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', resize);
resize();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('pointermove', e => {
    for (let i = 0; i < 3; i++) {
      sparks.push({ x: e.clientX, y: e.clientY,
        dx: Math.random() * 2 - 1, dy: Math.random() * 2 - 1,
        life: 1, hue: Math.random() < 0.5 ? '#ff5fa2' : '#4de8e0' });
    }
  });
}

function draw() {
  pen.clearRect(0, 0, canvas.width, canvas.height);
  sparks = sparks.filter(s => s.life > 0);
  for (const s of sparks) {
    s.x += s.dx; s.y += s.dy; s.life -= 0.025;
    pen.globalAlpha = Math.max(s.life, 0);
    pen.fillStyle = s.hue;
    pen.beginPath();
    pen.arc(s.x, s.y, 4 * Math.max(s.life, 0), 0, Math.PI * 2);
    pen.fill();
  }
  requestAnimationFrame(draw);
}
draw();

// Sections animate in and out as you scroll
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watcher = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('show', e.isIntersecting);
  });
  document.querySelectorAll('section').forEach(el => {
    el.classList.add('reveal');
    watcher.observe(el);
  });
}
