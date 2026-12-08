/* =========================================================
   Pixel — transforma os mapas de GD.SPRITES em SVG nítido
   (shape-rendering: crispEdges) e desenha o céu pixelado.
   ========================================================= */
window.GD = window.GD || {};

(function (GD) {
  /* ---------- Sprites ---------- */
  GD.spriteSVG = (name, scale = 4) => {
    const sprite = GD.SPRITES[name];
    if (!sprite) return "";
    const h = sprite.map.length;
    const w = sprite.map[0].length;
    let rects = "";

    // agrupa pixels vizinhos da mesma cor numa linha para gerar menos <rect>
    sprite.map.forEach((row, y) => {
      let x = 0;
      while (x < w) {
        const c = row[x];
        if (c === ".") { x++; continue; }
        let run = 1;
        while (x + run < w && row[x + run] === c) run++;
        rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${sprite.palette[c]}"/>`;
        x += run;
      }
    });

    return `<svg class="sprite" viewBox="0 0 ${w} ${h}" width="${w * scale}" height="${h * scale}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
  };

  GD.renderSprites = (root = document) => {
    root.querySelectorAll("[data-sprite]").forEach((el) => {
      el.innerHTML = GD.spriteSVG(el.dataset.sprite, Number(el.dataset.scale) || 4);
    });
  };

  /* ---------- Céu pixelado ----------
     O canvas é desenhado em baixa resolução e ampliado com
     image-rendering: pixelated. Três camadas de estrelas se
     movem em velocidades diferentes conforme a rolagem. */
  GD.initSky = () => {
    const canvas = document.getElementById("sky");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const PIXEL = 3;
    const COLORS = ["#e6edf7", "#93c5fd", "#60a5fa", "#fde047"];
    let w = 0, h = 0, stars = [];

    const resize = () => {
      w = Math.ceil(window.innerWidth / PIXEL);
      h = Math.ceil(window.innerHeight / PIXEL);
      canvas.width = w;
      canvas.height = h;
      const count = Math.round((w * h) / 140);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 3,
        layer: 1 + ((Math.random() * 3) | 0),
        color: COLORS[Math.random() < 0.82 ? 0 : 1 + ((Math.random() * 3) | 0)],
        phase: Math.random() * Math.PI * 2,
        big: Math.random() < 0.06,
      }));
    };

    let frame = 0;
    const draw = () => {
      // ~20fps de propósito: animação "8-bit"
      if (frame++ % 3) return;
      const scroll = window.scrollY / PIXEL;
      const t = frame / 20;

      ctx.fillStyle = "#0b1226";
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        const y = (((s.y - scroll * s.layer * 0.18) % (h * 3)) + h * 3) % (h * 3);
        if (y > h) continue;
        const on = Math.sin(t * 0.8 + s.phase) > -0.6;
        ctx.globalAlpha = on ? (s.layer === 3 ? 1 : s.layer === 2 ? 0.7 : 0.45) : 0.15;
        ctx.fillStyle = s.color;
        const x = Math.round(s.x), yy = Math.round(y);
        ctx.fillRect(x, yy, 1, 1);
        if (s.big && on) {
          ctx.globalAlpha *= 0.6;
          ctx.fillRect(x - 1, yy, 1, 1); ctx.fillRect(x + 1, yy, 1, 1);
          ctx.fillRect(x, yy - 1, 1, 1); ctx.fillRect(x, yy + 1, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    window.addEventListener("resize", resize);
    gsap.ticker.add(draw);
  };
})(window.GD);
