/* =========================================================
   Main — inventário de ferramentas, animações e rolagem.
   Para atualizar suas ferramentas, edite o array TOOLS.
   ========================================================= */
(function (GD) {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin, Flip);

  const q = (sel, ctx = document) => ctx.querySelector(sel);
  const qa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // arredonda deslocamentos para múltiplos de 4px: movimento "pixelado"
  const snap4 = (v) => Math.round(parseFloat(v) / 4) * 4 + "px";

  const CATEGORIES = { lang: "linguagem", lib: "lib & runtime", tool: "ferramenta" };

  const TOOLS = [
    { id: "javascript", name: "JavaScript", cat: "lang", desc: "A base de tudo na web: DOM, eventos, async e muita interação." },
    { id: "typescript", name: "TypeScript", cat: "lang", desc: "Meu padrão para projetos maiores — tipos que evitam bugs antes de rodar." },
    { id: "python", name: "Python", cat: "lang", desc: "Scripts, CLIs e automações, como macros de SAP GUI Scripting." },
    { id: "html", name: "HTML", cat: "lang", desc: "Estrutura semântica e acessível para cada página." },
    { id: "css", name: "CSS", cat: "lang", desc: "Layouts com grid e flexbox, animações e detalhes visuais." },
    { id: "sql", name: "SQL", cat: "lang", desc: "Modelagem e consultas em bancos de dados relacionais." },
    { id: "gsap", name: "GSAP", cat: "lib", desc: "Motion design e animações guiadas pela rolagem — inclusive neste site." },
    { id: "nodejs", name: "Node.js", cat: "lib", desc: "Runtime para tooling, scripts e APIs em JavaScript." },
    { id: "git", name: "Git", cat: "tool", desc: "Versionamento com branches nomeadas e Conventional Commits." },
    { id: "github", name: "GitHub", cat: "tool", desc: "Repositórios, pull requests, Actions e GitHub Pages." },
    { id: "vscode", name: "VS Code", cat: "tool", desc: "Meu editor principal, com extensões e atalhos afiados." },
    { id: "terminal", name: "Terminal", cat: "tool", desc: "Onde tudo começa: git, npm, scripts e servidores locais." },
    { id: "linux", name: "Linux", cat: "tool", desc: "Ambiente de linha de comando no dia a dia." },
    { id: "figma", name: "Figma", cat: "tool", desc: "Do rascunho ao layout antes de escrever a primeira linha." },
  ];

  /* ---------- Inventário ---------- */
  const initInventory = () => {
    const list = q(".js-inventory");
    list.innerHTML = TOOLS.map((t) => `
      <li class="slot" data-cat="${t.cat}" data-id="${t.id}" tabindex="0" role="button" aria-label="${t.name}">
        <span class="slot__icon">${GD.spriteSVG(t.id, 5)}</span>
        <span class="slot__name">${t.name}</span>
      </li>`).join("");

    const slots = qa(".slot", list);
    const icon = q(".js-item-icon");
    const name = q(".js-item-name");
    const cat = q(".js-item-cat");
    const desc = q(".js-item-desc");

    const select = (slot) => {
      if (slot.classList.contains("is-selected")) return;
      const tool = TOOLS.find((t) => t.id === slot.dataset.id);
      slots.forEach((s) => s.classList.toggle("is-selected", s === slot));
      icon.innerHTML = GD.spriteSVG(tool.id, 6);
      name.textContent = tool.name;
      cat.textContent = CATEGORIES[tool.cat];
      gsap.fromTo(desc, { text: "" }, { text: tool.desc, duration: reduce ? 0 : tool.desc.length * 0.012, ease: "none", overwrite: true });
      gsap.fromTo(slot.querySelector(".slot__icon"), { y: 0 }, { y: -8, duration: 0.12, ease: "steps(2)", yoyo: true, repeat: 1 });
    };

    slots.forEach((slot) => {
      slot.addEventListener("mouseenter", () => select(slot));
      slot.addEventListener("focus", () => select(slot));
      slot.addEventListener("click", () => select(slot));
    });
    select(slots[0]);

    // filtros com Flip: os itens deslizam para as novas posições
    const tabs = qa(".tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        const visible = (s) => filter === "all" || s.dataset.cat === filter;
        const first = slots.find(visible);
        if (first) select(first);

        const state = Flip.getState(slots);
        slots.forEach((s) => { s.style.display = visible(s) ? "" : "none"; });
        Flip.from(state, {
          duration: reduce ? 0 : 0.5,
          ease: "power2.inOut",
          absolute: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35, ease: "steps(4)" }),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.4, duration: 0.25, ease: "steps(3)" }),
        });
      });
    });

    // entrada em cascata quando o inventário aparece
    // anima o conteúdo do slot (não o slot) para não conflitar com o Flip
    gsap.from(qa(".slot > *", list), {
      opacity: 0,
      y: 24,
      modifiers: { y: snap4 },
      duration: 0.4,
      ease: "steps(4)",
      stagger: 0.03,
      scrollTrigger: { trigger: list, start: "top 85%" },
    });
  };

  /* ---------- Hero ---------- */
  const initHero = () => {
    const hello = q(".js-hello");
    const helloText = hello.textContent;

    gsap.timeline({ defaults: { ease: "steps(6)" } })
      .fromTo(hello, { text: "" }, { text: helloText, duration: reduce ? 0 : 0.9, ease: "none" })
      .from(".hero__line", { y: 40, opacity: 0, duration: 0.5, stagger: 0.15 }, "-=0.2")
      .from(".hero__role, .hero__actions", { y: 20, opacity: 0, duration: 0.4, stagger: 0.1 }, "-=0.2")
      .from(".hero__astro", { y: -60, opacity: 0, duration: 0.6 }, 0.2)
      .from(".hero__planet", { y: 60, opacity: 0, duration: 0.6 }, 0.3);

    if (reduce) return;

    // flutuação do astronauta em passos, como uma animação de sprite
    gsap.to(".hero__astro", { y: -16, duration: 1.6, ease: "steps(4)", yoyo: true, repeat: -1, delay: 1 });
    gsap.to(".hero__planet", { y: 8, duration: 2.4, ease: "steps(2)", yoyo: true, repeat: -1, delay: 1 });
    qa(".twinkle").forEach((star, i) => {
      gsap.to(star, { opacity: 0.2, duration: 0.6 + i * 0.25, ease: "steps(1)", yoyo: true, repeat: -1 });
    });

    // ao rolar, o astronauta sobe e o planeta fica para trás
    gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    })
      .to(".hero__art", { y: -160, modifiers: { y: snap4 }, ease: "none" }, 0)
      .to(".hero__text", { y: 80, opacity: 0, modifiers: { y: snap4 }, ease: "none" }, 0);
  };

  /* ---------- Sobre ---------- */
  const initAbout = () => {
    const dialog = q(".js-dialog");
    const text = dialog.dataset.text;
    if (!reduce) {
      dialog.textContent = "";
      ScrollTrigger.create({
        trigger: dialog,
        start: "top 80%",
        once: true,
        onEnter: () => gsap.to(dialog, { text, duration: text.length * 0.018, ease: "none" }),
      });
    }

    gsap.from(".bar span", {
      scaleX: 0,
      duration: 0.8,
      ease: "steps(10)",
      stagger: 0.12,
      scrollTrigger: { trigger: ".bars", start: "top 85%" },
    });
  };

  /* ---------- Revelações genéricas ---------- */
  const initReveals = () => {
    qa(".section__title, .section__lead, .tabs").forEach((el) => {
      gsap.from(el, { y: 24, opacity: 0, modifiers: { y: snap4 }, duration: 0.5, ease: "steps(5)", scrollTrigger: { trigger: el, start: "top 88%" } });
    });

    ScrollTrigger.batch(".reveal", {
      start: "top 88%",
      onEnter: (els) => gsap.fromTo(els,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, modifiers: { y: snap4 }, duration: 0.5, ease: "steps(5)", stagger: 0.1 }),
    });
    gsap.set(".reveal", { opacity: 0 });
  };

  /* ---------- Contato: o foguete decola com a rolagem ---------- */
  const initContact = () => {
    const rocket = q(".js-rocket");
    gsap.fromTo(rocket,
      { y: 120 },
      {
        y: -40,
        modifiers: { y: snap4 },
        ease: "none",
        scrollTrigger: { trigger: ".contact", start: "top 85%", end: "center 55%", scrub: true },
      });

    if (reduce) return;
    gsap.to(rocket.querySelector(".sprite"), { x: 2, duration: 0.08, ease: "steps(1)", yoyo: true, repeat: -1 });
  };

  /* ---------- Nav, XP e scroll ---------- */
  const initNav = () => {
    const navH = () => q(".nav").offsetHeight;

    qa("[data-scroll-to]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const target = q(link.getAttribute("href"));
        if (!target) return;
        e.preventDefault();
        gsap.to(window, { scrollTo: { y: target, offsetY: navH(), autoKill: true }, duration: reduce ? 0 : 1, ease: "power2.inOut" });
      });
    });

    const links = qa(".nav__links a");
    qa("main section[id]").forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (!self.isActive) return;
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + section.id));
        },
      });
    });

    ScrollTrigger.create({
      trigger: ".footer",
      start: "top bottom",
      onToggle: (self) => gsap.to(".xp", { autoAlpha: self.isActive ? 0 : 1, duration: 0.2, ease: "steps(2)" }),
    });

    const bar = q(".js-xp");
    const value = q(".js-xp-value");
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        // a barra enche em blocos de 5%, como num jogo
        const p = Math.floor(self.progress * 20) / 20;
        gsap.set(bar, { scaleX: p });
        value.textContent = Math.round(p * 100) + "%";
      },
    });
  };

  const init = () => {
    GD.renderSprites();
    GD.initSky();
    initInventory();
    initHero();
    initAbout();
    initReveals();
    initContact();
    initNav();
    const year = q(".js-year");
    if (year) year.textContent = new Date().getFullYear();
  };

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  else window.addEventListener("load", init);
})(window.GD);
