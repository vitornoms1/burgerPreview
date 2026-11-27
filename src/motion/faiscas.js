// Faíscas e gotas de gordura num <canvas>, usadas no smash.
const sorte = (a, b) => a + Math.random() * (b - a);

export function criarFaiscas(canvas, { cores = ['#fffcef', '#fffcef', '#ffd34c'], gota = '#ffd34c', piso, dpr: maximo = 2 } = {}) {
  const ctx = canvas.getContext('2d');
  let particulas = [];
  let quadro = 0;
  let antes = 0;
  let largura = 0;
  let altura = 0;

  const medir = () => {
    const caixa = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, maximo);
    largura = caixa.width;
    altura = caixa.height;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const desenhar = agora => {
    const dt = Math.min((agora - antes) / 1000, 0.05);
    antes = agora;
    ctx.clearRect(0, 0, largura, altura);
    const limite = piso?.();
    particulas = particulas.filter(p => {
      p.vida -= dt;
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.vida <= 0 || (limite && p.vy > 0 && p.y > limite)) return false;
      ctx.globalAlpha = Math.min(1, p.vida * 3);
      if (p.raio) {
        ctx.fillStyle = p.cor;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.raio, p.raio * 1.3, Math.atan2(p.vy, p.vx) + Math.PI / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = p.cor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.022, p.y - p.vy * 0.022);
        ctx.stroke();
      }
      return true;
    });
    ctx.globalAlpha = 1;
    quadro = particulas.length ? requestAnimationFrame(desenhar) : 0;
  };

  const rodar = () => {
    if (quadro) return;
    antes = performance.now();
    quadro = requestAnimationFrame(desenhar);
  };

  function emitir({ x, y, espalha, quantidade, forca = 1 }) {
    if (!largura) medir();
    for (let i = 0; i < quantidade; i++) {
      const ehGota = Math.random() < 0.28;
      const angulo = sorte(-Math.PI * 0.97, -Math.PI * 0.03);
      const v = sorte(400, 1400) * forca * (ehGota ? 0.45 : 1);
      particulas.push({
        x: x + sorte(-espalha, espalha),
        y,
        vx: Math.cos(angulo) * v,
        vy: Math.sin(angulo) * v * 0.75,
        g: ehGota ? 2100 : 1300,
        vida: sorte(0.4, 0.9),
        raio: ehGota ? sorte(1.5, 3.5) : 0,
        cor: ehGota ? gota : cores[Math.floor(Math.random() * cores.length)]
      });
    }
    rodar();
  }

  window.addEventListener('resize', medir);
  medir();
  return {
    emitir,
    medir,
    destruir() {
      cancelAnimationFrame(quadro);
      window.removeEventListener('resize', medir);
      particulas = [];
    }
  };
}
