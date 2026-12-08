/* =========================================================
   Buraco negro em canvas: disco de acreção inclinado,
   anel de fótons e arco "lenteado" por trás do horizonte.
   GD.blackHole(canvas) → { set({ zoom, x, tilt }), destroy }
   ========================================================= */
(function (GD) {
  const TAU = Math.PI * 2;

  GD.blackHole = function (canvas, opts = {}) {
    const ctx = canvas.getContext("2d");
    const reduce = !!opts.reduce;
    const state = { zoom: 1, x: 0.72, y: 0.5, tilt: 0.28, spin: 1 };
    let w = 0, h = 0, dpr = 1, raf = 0, t = 0, visible = true;

    // partículas do disco: raio, ângulo, velocidade, brilho
    const N = window.innerWidth < 700 ? 520 : 1100;
    const parts = Array.from({ length: N }, () => {
      const r = 1.25 + Math.pow(Math.random(), 1.7) * 2.6;
      return {
        r,
        a: Math.random() * TAU,
        v: 0.5 / Math.pow(r, 1.5),
        s: Math.random() * 1.3 + 0.3,
        b: Math.random() * 0.6 + 0.4,
      };
    });

    // estrelas de fundo
    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(), y: Math.random(), s: Math.random() * 1.1 + 0.2, b: Math.random(),
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw();
    };

    const color = (b, a) => {
      // branco quente perto do centro → azul gelo nas bordas
      const r = Math.round(160 + 95 * b), g = Math.round(190 + 60 * b);
      return `rgba(${r},${g},255,${a})`;
    };

    const drawParticles = (cx, cy, R, tilt, front) => {
      for (const p of parts) {
        const sin = Math.sin(p.a);
        if (front ? sin < 0 : sin >= 0) continue;
        const x = cx + Math.cos(p.a) * p.r * R;
        const y = cy + sin * p.r * R * tilt;
        const near = 1 - (p.r - 1.25) / 2.6; // 1 no interior, 0 na borda
        // lado que se aproxima fica mais brilhante (doppler)
        const dop = 0.65 + 0.35 * Math.cos(p.a + 0.6);
        ctx.fillStyle = color(near, p.b * dop * (0.35 + 0.65 * near));
        ctx.fillRect(x, y, p.s, p.s);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        ctx.fillStyle = `rgba(200,215,255,${0.15 + 0.5 * s.b * (0.6 + 0.4 * Math.sin(t * 0.8 + s.x * 40))})`;
        ctx.fillRect(s.x * w, s.y * h, s.s, s.s);
      }

      const base = Math.min(w, h) * (w < 700 ? 0.2 : 0.15);
      const R = base * state.zoom;
      const cx = w * state.x;
      const cy = h * state.y;
      const tilt = state.tilt;

      // halo difuso
      const halo = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 4.2);
      halo.addColorStop(0, "rgba(120,160,255,0.16)");
      halo.addColorStop(1, "rgba(120,160,255,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // metade de trás do disco
      drawParticles(cx, cy, R, tilt, false);

      // arco lenteado: o disco de trás aparece curvado por cima do horizonte
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(190,215,255,${0.22 - i * 0.06})`;
        ctx.lineWidth = R * (0.08 + i * 0.07);
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * (1.22 + i * 0.1), R * (1.12 + i * 0.12), 0, Math.PI * 1.04, Math.PI * 1.96);
        ctx.stroke();
      }
      ctx.restore();

      // horizonte + anel de fótons
      const ring = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18);
      ring.addColorStop(0, "rgba(0,0,0,1)");
      ring.addColorStop(0.55, "rgba(230,240,255,0.95)");
      ring.addColorStop(1, "rgba(143,184,255,0)");
      ctx.fillStyle = ring;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, TAU);
      ctx.fill();

      ctx.fillStyle = "#02040a";
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.98, 0, TAU);
      ctx.fill();

      // metade da frente passa por cima do horizonte
      drawParticles(cx, cy, R, tilt, true);

      // brilho fino do disco na frente
      ctx.strokeStyle = "rgba(220,232,255,0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.4, R * 1.4 * tilt, 0, 0, Math.PI);
      ctx.stroke();
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      t += 1 / 60;
      for (const p of parts) p.a += p.v * 0.03 * state.spin;
      draw();
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    resize();
    if (reduce) draw(); else tick();

    return {
      set(values) {
        Object.assign(state, values);
        if (reduce) draw();
      },
      destroy() {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", resize);
      },
    };
  };
})(window.GD = window.GD || {});
