/* =========================================================
   Main — cenas do hero, stack, trajetória, projetos e contato.
   Conteúdo editável: TECH e PROJECTS logo abaixo.
   ========================================================= */
(function (GD) {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin, Flip, SplitText);

  const q = (sel, ctx = document) => ctx.querySelector(sel);
  const qa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = () => window.innerWidth <= 860;

  /* ---------- Conteúdo ---------- */

  const TECH = {
    html: { name: "HTML", cat: "front" },
    css: { name: "CSS", cat: "front" },
    javascript: { name: "JavaScript", cat: "front" },
    typescript: { name: "TypeScript", cat: "front" },
    gsap: { name: "GSAP", cat: "front" },
    vite: { name: "Vite", cat: "front" },
    python: { name: "Python", cat: "back" },
    nodejs: { name: "Node.js", cat: "back" },
    npm: { name: "npm", cat: "back" },
    database: { name: "SQL", cat: "back" },
    sap: { name: "SAP Scripting", cat: "back" },
    git: { name: "Git", cat: "tool" },
    github: { name: "GitHub", cat: "tool" },
    actions: { name: "GitHub Actions", cat: "tool" },
    editor: { name: "VS Code", cat: "tool" },
    bash: { name: "Bash", cat: "tool" },
    linux: { name: "Linux", cat: "tool" },
    figma: { name: "Figma", cat: "tool" },
  };

  const PROJECTS = [
    {
      title: "Architecture Portfolio",
      repo: "dugonski/architecture-portfolio",
      lang: "TypeScript",
      desc: "Portfólio imersivo para uma designer de interiores: galeria com movimento, transições suaves e direção de arte cuidadosa.",
      tags: ["typescript", "gsap", "css"],
      live: "https://dugonski.github.io/architecture-portfolio/",
      colors: ["#5b8def", "#1b2f6b"],
    },
    {
      title: "Horsch Terminal",
      repo: "dugonski/horsch-terminal",
      lang: "Python",
      desc: "Aplicação de terminal que executa macros de SAP GUI Scripting — sem instalador, sem dependências, só Python.",
      tags: ["python", "sap", "cli"],
      colors: ["#4fa3ff", "#0f3b4f"],
    },
    {
      title: "Mesa Certa",
      repo: "dugonski/mesa-certa",
      lang: "JavaScript",
      desc: "Gestão de mesas e pedidos para restaurantes, pensada para ser rápida no balcão e simples para a equipe.",
      tags: ["javascript", "html", "css"],
      colors: ["#8fb8ff", "#2a2160"],
    },
    {
      title: "Clicker Game",
      repo: "dugonski/clicker-game",
      lang: "TypeScript",
      desc: "Jogo incremental no navegador: loop de jogo, upgrades e estado persistente, tudo tipado em TypeScript.",
      tags: ["typescript", "game"],
      colors: ["#7aa2ff", "#143a5c"],
    },
    {
      title: "Encounter Detection",
      repo: "dugonski/encounter-detection",
      lang: "TypeScript",
      desc: "Experimento de detecção de encontros e colisões entre entidades, explorando lógica e geometria.",
      tags: ["typescript", "algoritmos"],
      colors: ["#a3c2ff", "#1f2a52"],
    },
  ];

  /* ---------- Helpers ---------- */

  const iconSVG = (id, fill) => {
    const icon = GD.ICONS[id];
    if (!icon) return "";
    // ícones muito escuros (ex.: GitHub) ficam claros no fundo escuro
    const color = fill || (/^#(18|00|1[0-9a-f])/i.test(icon.hex) ? "#e8edf6" : icon.hex);
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="${color}" d="${icon.path}"/></svg>`;
  };

  const chipHTML = (id) =>
    `<li class="chip" data-cat="${TECH[id].cat}">${iconSVG(id)}<span>${TECH[id].name}</span></li>`;

  /* ---------- Loader ---------- */

  const runLoader = () => {
    const tl = gsap.timeline();
    const counter = { v: 0 };
    if (reduce) {
      gsap.set(".loader", { autoAlpha: 0 });
      document.body.classList.remove("is-loading");
      return tl;
    }
    document.body.classList.add("is-loading");
    tl.from(".loader__name > *", { yPercent: 100, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" })
      .to(".loader__line span", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.2)
      .to(counter, {
        v: 100,
        duration: 1.1,
        ease: "power2.inOut",
        onUpdate: () => { q(".js-count").textContent = Math.round(counter.v); },
      }, 0.2)
      .to(".loader", {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
        onComplete: () => {
          document.body.classList.remove("is-loading");
          gsap.set(".loader", { display: "none" });
        },
      }, "+=0.15");
    return tl;
  };

  /* ---------- Hero: 3 cenas fixadas, trocadas pela rolagem ---------- */

  const initHero = (loader) => {
    const hero = q(".hero");
    const scenes = qa(".scene", hero);
    const dots = qa(".dots li", hero);
    const hole = GD.blackHole(q(".hero__hole"), { reduce });

    qa(".js-chips").forEach((ul) => {
      ul.innerHTML = ul.dataset.items.split(",").map(chipHTML).join("");
    });

    // posição/zoom do buraco negro em cada cena
    const holeAt = () => mobile()
      ? [{ x: 0.8, y: 0.11, zoom: 0.5, tilt: 0.3 }, { x: 0.5, y: 0.5, zoom: 1.1, tilt: 0.22 }, { x: 0.82, y: 0.12, zoom: 0.45, tilt: 0.5 }]
      : [{ x: 0.74, y: 0.5, zoom: 1.4, tilt: 0.26 }, { x: 0.5, y: 0.52, zoom: 1.05, tilt: 0.2 }, { x: 0.42, y: 0.5, zoom: 0.8, tilt: 0.55 }];

    // entrada da cena 0 após o loader
    const intro = q(".scene--intro");
    loader.add(gsap.timeline()
      .from(qa(".scene__copy > *", intro), { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" })
      .from(q(".codecard", intro), { y: 60, opacity: 0, rotateX: -12, duration: 1, ease: "power3.out" }, 0.2)
      .from(".hero__hud, .hero__ghost", { opacity: 0, duration: 0.8 }, 0.4), "-=0.5");

    let current = 0;
    const holeProxy = { ...holeAt()[0] };
    hole.set(holeProxy);

    const show = (index, dir) => {
      if (index === current) return;
      const from = scenes[current];
      const to = scenes[index];
      current = index;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
      gsap.to(holeProxy, { ...holeAt()[index], duration: reduce ? 0 : 1.2, ease: "power3.inOut", onUpdate: () => hole.set(holeProxy) });

      if (reduce) {
        from.classList.remove("is-active");
        to.classList.add("is-active");
        return;
      }

      gsap.killTweensOf([from, to]);
      gsap.to(from, {
        opacity: 0,
        y: -40 * dir,
        duration: 0.45,
        ease: "power2.in",
        onComplete: () => from.classList.remove("is-active"),
      });
      to.classList.add("is-active");
      gsap.fromTo(to, { opacity: 0, y: 40 * dir }, { opacity: 1, y: 0, duration: 0.7, delay: 0.25, ease: "power3.out" });
      const items = qa(".scene__head > *, .orbitgroup, .chip, .offer, .scene__copy > *, .codecard", to);
      gsap.fromTo(items,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.3, stagger: 0.025, ease: "power3.out", clearProps: "transform" });
    };

    ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: () => "+=" + window.innerHeight * 2.2,
      pin: true,
      anticipatePin: 1,
      snap: reduce ? false : { snapTo: [0, 0.5, 1], duration: { min: 0.3, max: 0.8 }, delay: 0.08, ease: "power2.inOut" },
      onUpdate: (self) => {
        const index = Math.min(2, Math.floor(self.progress * 2 + 0.5));
        show(index, self.direction);
        hole.set({ spin: 1 + Math.abs(self.getVelocity()) / 600 });
      },
    });

    // letras-fantasma deslizam lentamente
    gsap.to(".js-ghost", {
      xPercent: -30,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: () => "+=" + window.innerHeight * 2.2, scrub: true },
    });

    gsap.to(".hero__hint", { opacity: 0, scrollTrigger: { trigger: hero, start: "top top", end: "+=200", scrub: true } });

    window.addEventListener("resize", () => {
      Object.assign(holeProxy, holeAt()[current]);
      hole.set(holeProxy);
    });
  };

  /* ---------- Títulos revelados por linha (SplitText) ---------- */

  const initTitles = () => {
    qa(".reveal-title").forEach((el) => {
      if (reduce) return;
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "line",
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 110,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }),
      });
    });

    qa(".tag, .rule, .lead, .pills, .stats, .status, .contact__links").forEach((el) => {
      gsap.from(el, { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
    });
  };

  /* ---------- Sobre ---------- */

  const initAbout = () => {
    const text = q(".js-type");
    const full = text.dataset.text;
    if (!reduce) {
      text.textContent = "";
      ScrollTrigger.create({
        trigger: text,
        start: "top 80%",
        once: true,
        onEnter: () => gsap.to(text, { text: full, duration: full.length * 0.014, ease: "none" }),
      });
    }

    qa(".js-counter").forEach((el) => {
      const value = +el.dataset.value;
      const suffix = el.dataset.suffix || "";
      const obj = { v: 0 };
      if (reduce) return;
      el.textContent = "0" + suffix;
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => gsap.to(obj, {
          v: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
        }),
      });
    });

    if (reduce) return;
    gsap.to(".portrait__ring--2", { rotation: 360, duration: 40, ease: "none", repeat: -1 });
    gsap.fromTo(".portrait",
      { y: 60, scale: 0.92 },
      { y: -40, scale: 1, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });
  };

  /* ---------- Stack: fileiras infinitas + filtro ---------- */

  const initStack = () => {
    const ticker = q(".js-ticker");
    const ids = Object.keys(TECH);
    const rows = [ids.slice(0, 6), ids.slice(6, 12), ids.slice(12)];
    ticker.innerHTML = rows.map((row, i) => {
      // fileiras curtas são repetidas para preencher a largura
      const items = [...row, ...row, ...row].map(chipHTML).join("");
      return `<ul class="ticker__row" data-dir="${i % 2 ? 1 : -1}">${items}${items}</ul>`;
    }).join("");

    const tweens = qa(".ticker__row", ticker).map((row) => {
      const dir = +row.dataset.dir;
      const t = gsap.fromTo(row,
        { xPercent: dir < 0 ? 0 : -50 },
        { xPercent: dir < 0 ? -50 : 0, duration: 40, ease: "none", repeat: -1 });
      if (reduce) t.pause();
      return t;
    });

    // a velocidade da rolagem acelera as fileiras
    if (!reduce) {
      ScrollTrigger.create({
        trigger: ticker,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6);
          tweens.forEach((t) => gsap.to(t, { timeScale: boost, duration: 0.2, overwrite: true }));
          gsap.to(tweens, { timeScale: 1, duration: 1, delay: 0.25, overwrite: false });
        },
      });
    }

    const chips = qa(".chip", ticker);
    const pills = qa(".js-stack-filter .pill");
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const f = pill.dataset.filter;
        pills.forEach((p) => p.classList.toggle("is-active", p === pill));
        chips.forEach((c) => {
          const match = f === "all" || c.dataset.cat === f;
          c.classList.toggle("is-dim", !match);
          c.classList.toggle("is-match", match && f !== "all");
        });
      });
    });

    if (reduce) return;
    gsap.from(".ticker__row", {
      x: (i) => (i % 2 ? -200 : 200),
      opacity: 0,
      duration: 1.2,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: ticker, start: "top 90%" },
    });
  };

  /* ---------- Trajetória: linha cresce + filtro com Flip ---------- */

  const initJourney = () => {
    const items = qa(".tl");
    const pills = qa(".js-journey-filter .pill");

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const f = pill.dataset.filter;
        pills.forEach((p) => p.classList.toggle("is-active", p === pill));
        const state = Flip.getState(items);
        items.forEach((el) => { el.style.display = f === "all" || el.dataset.cat === f ? "" : "none"; });
        Flip.from(state, {
          duration: reduce ? 0 : 0.6,
          ease: "power3.inOut",
          absolute: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, x: 30, duration: 0.3 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      });
    });

    if (reduce) return;
    gsap.from(".timeline", {
      "--line-p": 0,
      scrollTrigger: { trigger: ".timeline", start: "top 80%", end: "bottom 60%", scrub: true },
    });
    // anima o conteúdo (não o <li>) para não conflitar com o Flip
    items.forEach((el) => {
      gsap.from(el.children, {
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  };

  /* ---------- Projetos: destaque + cards ---------- */

  const coverHTML = (p) => `
    <div class="cover" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">
      <span class="cover__orbit"></span>
      <span class="cover__repo">${p.repo}</span>
      <span class="cover__title">${p.title}</span>
    </div>`;

  const spotlightHTML = (p) => `
    ${coverHTML(p)}
    <div class="spotlight__body">
      <span class="badge">${p.lang}</span>
      <h3 class="spotlight__title">${p.title}</h3>
      <p class="spotlight__desc">${p.desc}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="spotlight__actions">
        ${p.live ? `<a class="btn btn--solid" href="${p.live}" target="_blank" rel="noopener">Ver ao vivo →</a>` : ""}
        <a class="btn btn--line" href="https://github.com/${p.repo}" target="_blank" rel="noopener">Código no GitHub</a>
      </div>
    </div>`;

  const initProjects = () => {
    const spot = q(".js-spotlight");
    const cards = q(".js-cards");
    cards.innerHTML = PROJECTS.map((p, i) => `
      <button class="pcard${i === 0 ? " is-active" : ""}" type="button" role="listitem" data-index="${i}" aria-label="Ver ${p.title}">
        ${coverHTML(p)}
        <div class="pcard__body">
          <p class="pcard__title">${p.title}</p>
          <ul class="tags"><li>${p.lang}</li></ul>
        </div>
      </button>`).join("");
    spot.innerHTML = spotlightHTML(PROJECTS[0]);

    let active = 0;
    const buttons = qa(".pcard", cards);
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.index;
        if (i === active) return;
        active = i;
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (reduce) { spot.innerHTML = spotlightHTML(PROJECTS[i]); return; }
        gsap.timeline()
          .to(spot.children, { opacity: 0, y: 16, duration: 0.25, stagger: 0.05, ease: "power2.in" })
          .add(() => { spot.innerHTML = spotlightHTML(PROJECTS[i]); })
          .from(() => spot.querySelector(".cover"), { clipPath: "inset(0 100% 0 0)", duration: 0.8, ease: "power4.inOut" })
          .from(() => spot.querySelectorAll(".spotlight__body > *"), { opacity: 0, y: 20, duration: 0.5, stagger: 0.06, ease: "power3.out" }, "-=0.5");
      });
    });

    if (reduce) return;
    gsap.from(spot, { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: spot, start: "top 85%" } });
    gsap.from(buttons, { y: 50, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: cards, start: "top 92%" } });
  };

  /* ---------- Contato: cubo em wireframe ---------- */

  const initContact = () => {
    const cube = q(".js-cube");
    if (reduce) { gsap.set(cube, { rotateX: -24, rotateY: 38 }); return; }
    const spin = { y: 0 };
    gsap.to(spin, { y: 360, duration: 24, ease: "none", repeat: -1 });
    const scroll = { x: -20 };
    gsap.to(scroll, { x: 60, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.ticker.add(() => gsap.set(cube, { rotateX: scroll.x, rotateY: spin.y + scroll.x * 2 }));
  };

  /* ---------- Nav ---------- */

  const initNav = () => {
    const nav = q(".nav");
    q(".nav__icon").innerHTML = iconSVG("github", "currentColor");

    qa("[data-scroll-to]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const target = q(link.getAttribute("href"));
        if (!target) return;
        e.preventDefault();
        gsap.to(window, { scrollTo: { y: target, autoKill: true }, duration: reduce ? 0 : 1.2, ease: "power3.inOut" });
      });
    });

    ScrollTrigger.create({
      start: 10,
      end: "max",
      onToggle: (self) => nav.classList.toggle("is-scrolled", self.isActive),
    });

    const links = qa(".nav__links a[href^='#']");
    qa("main section[data-theme]").forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: () => "top " + nav.offsetHeight / 2,
        end: () => "bottom " + nav.offsetHeight / 2,
        onToggle: (self) => {
          if (!self.isActive) return;
          nav.classList.toggle("is-light", section.dataset.theme === "light");
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + section.id));
        },
      });
    });
  };

  const init = () => {
    const year = q(".js-year");
    if (year) year.textContent = new Date().getFullYear();
    const loader = runLoader();
    initHero(loader);
    initNav(); // depois do pin do hero, para as posições considerarem o espaçamento
    initTitles();
    initAbout();
    initStack();
    initJourney();
    initProjects();
    initContact();
    ScrollTrigger.refresh();
  };

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  else window.addEventListener("load", init);
})(window.GD);
