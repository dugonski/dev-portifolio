/* =========================================================
   Tela 1 — terminal de boot.
   Um "roteiro" de comandos é digitado em sequência:
   git clone → npm run intro → clear → nome + ficha.
   Edite PROFILE para mudar as informações.
   ========================================================= */
(function () {
  const q = (sel, ctx = document) => ctx.querySelector(sel);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PROFILE = {
    first: "Guilherme",
    last: "Dugonski",
    user: "guilherme@dev",
    info: [
      ["papel", "desenvolvedor"],
      ["idade", "19 anos"],
      ["base", "Curitiba, PR · BR"],
      ["foco", "frontend · automação · motion"],
      ["stack", "TypeScript · Python · GSAP · Node.js"],
      ["github", "github.com/dugonski"],
    ],
    status: "disponível para novos projetos",
  };

  // "GD" na fonte ANSI Shadow: █ = bloco cheio, ╗╔═║╚╝ = sombra
  const LOGO = [
    " ██████╗ ██████╗ ",
    "██╔════╝ ██╔══██╗",
    "██║  ███╗██║  ██║",
    "██║   ██║██║  ██║",
    "╚██████╔╝██████╔╝",
    " ╚═════╝ ╚═════╝ ",
  ];

  const screen = q(".js-screen");
  const state = q(".js-state");
  const skipBtn = q(".js-skip");

  /* ---------- Controle de tempo (com "pular") ---------- */

  let fast = reduce;
  const pending = new Set();

  const wait = (ms) => fast ? Promise.resolve() : new Promise((resolve) => {
    const done = () => { clearTimeout(id); pending.delete(done); resolve(); };
    const id = setTimeout(done, ms);
    pending.add(done);
  });

  const tween = (target, vars) => {
    if (fast) { gsap.set(target, { ...vars, duration: 0, delay: 0, stagger: 0 }); return Promise.resolve(); }
    return new Promise((resolve) => gsap.to(target, { ...vars, onComplete: resolve }));
  };

  const skip = () => {
    if (fast) return;
    fast = true;
    gsap.globalTimeline.getChildren().forEach((t) => t.progress(1));
    pending.forEach((done) => done());
    skipBtn.classList.add("is-hidden");
  };

  skipBtn.addEventListener("click", skip);
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") skip(); });

  /* ---------- Primitivas do terminal ---------- */

  // mantém a última linha visível, como um terminal de verdade
  const follow = () => { screen.scrollTop = screen.scrollHeight; };

  const cursor = () => {
    const c = document.createElement("span");
    c.className = "cursor";
    return c;
  };

  const line = (html = "", cls = "") => {
    const el = document.createElement("div");
    el.className = "ln " + cls;
    el.innerHTML = html;
    screen.appendChild(el);
    follow();
    return el;
  };

  const promptHTML = (path = "~", git = false) =>
    `<span class="prompt">${PROFILE.user} <span class="path">${path}</span>${git ? ' <span class="git">git:(main)</span>' : ""} <span class="sym">$</span></span> `;

  // digita texto dentro de um elemento, com ritmo humano
  const type = async (el, text, speed = 42) => {
    const node = document.createTextNode("");
    const cur = cursor();
    el.append(node, cur);
    el.classList.add("is-typing");
    for (const ch of text) {
      if (fast) { node.data = text; break; }
      node.data += ch;
      follow();
      await wait(speed * (0.45 + Math.random() * 0.9) + (ch === " " ? speed * 0.6 : 0));
    }
    el.classList.remove("is-typing");
    cur.remove();
    follow();
  };

  const command = async (text, path, git) => {
    const el = line(promptHTML(path, git));
    const holder = document.createElement("span");
    holder.className = "cmd";
    el.appendChild(holder);
    holder.appendChild(cursor());
    await wait(520);
    holder.innerHTML = "";
    await type(holder, text);
    await wait(260);
  };

  const out = async (lines, gap = 70) => {
    for (const html of lines) {
      line(html);
      await wait(gap);
    }
  };

  const clear = async () => {
    await tween(screen.children, { opacity: 0, y: -12, duration: 0.35, stagger: 0.015, ease: "power2.in" });
    screen.innerHTML = "";
  };

  const setState = (text, ok = false) => {
    state.textContent = text;
    state.classList.toggle("is-ok", ok);
  };

  /* ---------- Blocos visuais ---------- */

  const progress = async (label, total) => {
    const el = line(`${label}<span class="bar"><span></span></span><span class="js-pct">  0%</span>`);
    const bar = q(".bar > span", el);
    const pct = q(".js-pct", el);
    const obj = { v: 0 };
    await new Promise((resolve) => {
      if (fast) { obj.v = 1; resolve(); return; }
      gsap.to(obj, {
        v: 1,
        duration: 1.3,
        ease: "power1.inOut",
        onUpdate: () => {
          bar.style.transform = `scaleX(${obj.v})`;
          pct.textContent = String(Math.round(obj.v * 100)).padStart(3) + "%";
        },
        onComplete: resolve,
      });
    });
    bar.style.transform = "scaleX(1)";
    pct.innerHTML = ` 100% (${total}/${total}), <span class="c-dim">1.2 MiB | 8.4 MiB/s</span>, done.`;
  };

  const spinner = async (text, ms) => {
    const frames = ["|", "/", "-", "\\"];
    const el = line("");
    const end = performance.now() + ms;
    let i = 0;
    while (!fast && performance.now() < end) {
      el.innerHTML = `<span class="c-cyan">${frames[i++ % 4]}</span> ${text}`;
      await wait(90);
    }
    el.innerHTML = `<span class="c-green">ok</span> ${text.replace("…", "")} <span class="c-dim">(${(ms / 1000).toFixed(2)}s)</span>`;
  };

  const bigName = async () => {
    line('<span class="hello">// olá, mundo. eu sou</span>');
    await wait(250);
    const big = line("", "big");
    const l1 = document.createElement("span");
    const l2 = document.createElement("span");
    l1.className = "big__line";
    l2.className = "big__line big__line--2";
    big.append(l1, l2);
    const s1 = l1.appendChild(document.createElement("span"));
    const s2 = l2.appendChild(document.createElement("span"));
    await type(s1, PROFILE.first, 95);
    await wait(180);
    await type(s2, PROFILE.last, 95);
    l2.appendChild(cursor());
    await wait(500);
    l2.lastChild.remove();
  };

  const fetchCard = async () => {
    const el = line("", "fetch ln--gap");
    const cells = LOGO.join("").split("").map((ch) =>
      ch === "█" ? '<i class="b"></i>' : ch === " " ? "<i></i>" : '<i class="s"></i>');
    el.innerHTML = `
      <div class="logo" style="grid-template-rows:repeat(${LOGO.length},1fr)">${cells.join("")}</div>
      <div class="info"></div>`;

    const lit = Array.from(el.querySelectorAll(".logo i.b, .logo i.s"));
    gsap.set(lit, { opacity: 0 });
    const logoIn = tween(lit, { opacity: 1, duration: 0.25, stagger: { each: 0.008, from: "random" }, ease: "none" });

    const info = q(".info", el);
    const row = (html, cls = "") => {
      const r = document.createElement("div");
      r.className = cls;
      r.innerHTML = html;
      info.appendChild(r);
      follow();
      return r;
    };

    const [user, host] = PROFILE.user.split("@");
    row(`<b>${user}</b>@<b>${host}</b>`, "info__head");
    row("-".repeat(PROFILE.user.length), "info__rule");
    await wait(120);

    for (const [k, v] of PROFILE.info) {
      const r = row(`<span>${k}</span><span></span>`, "kv");
      await type(r.lastChild, v, 14);
      await wait(60);
    }

    const s = row(`<span>status</span><span class="c-green"><span class="dot"></span></span>`, "kv");
    await type(s.lastChild, PROFILE.status, 14);

    const sw = row(["#3866d6", "#7fb0ff", "#6ee7f9", "#5ee6a8", "#f6d58a", "#f59ad3"]
      .map((c) => `<i style="background:${c}"></i>`).join(""), "swatches");
    if (!fast) gsap.from(sw.children, { scaleY: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" });
    await logoIn;
  };

  /* ---------- Roteiro ---------- */

  const lastLogin = () => {
    const d = new Date();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const t = d.toTimeString().slice(0, 8);
    return `Last login: ${days[d.getDay()]} ${months[d.getMonth()]} ${String(d.getDate()).padStart(2)} ${t} on ttys001`;
  };

  const run = async () => {
    setState("executando");
    gsap.from(".term", { y: 40, opacity: 0, scale: 0.97, duration: fast ? 0 : 1, ease: "power3.out" });
    await wait(700);

    line(`<span class="c-dim">${lastLogin()}</span>`);
    await wait(400);

    await command("git clone https://github.com/dugonski/portfolio.git", "~");
    await out([
      "Cloning into 'portfolio'...",
      "remote: Enumerating objects: 248, done.",
      "remote: Counting objects: 100% (248/248), done.",
    ]);
    await progress("Receiving objects:", 248);
    await out(["Resolving deltas: 100% (96/96), done."]);
    await wait(300);

    await command("cd portfolio && npm run intro", "~");
    await out([
      "",
      '<span class="c-dim">&gt; portfolio@1.0.0 intro</span>',
      '<span class="c-dim">&gt; node scripts/whoami.js</span>',
      "",
    ], 90);
    await spinner("carregando perfil…", 900);
    await spinner("compilando experiências…", 700);
    await wait(350);

    await clear();
    await bigName();
    await wait(200);
    await fetchCard();
    await wait(400);

    line(promptHTML("~/portfolio", true), "ln--gap");
    await type(screen.lastChild, "# próximo passo: git commit && git push", 30);
    await wait(250);
    line(promptHTML("~/portfolio", true)).appendChild(cursor());

    setState("pronto", true);
    skipBtn.classList.add("is-hidden");
  };

  /* ---------- Barra de status ---------- */

  const clock = q(".js-clock");
  const tick = () => { clock.textContent = new Date().toTimeString().slice(0, 5); };
  tick();
  setInterval(tick, 10000);

  // tamanho em colunas×linhas, como um terminal de verdade
  const size = q(".js-size");
  const measure = () => {
    const probe = document.createElement("span");
    probe.textContent = "0000000000";
    probe.style.cssText = "position:absolute;visibility:hidden";
    screen.appendChild(probe);
    const cw = probe.getBoundingClientRect().width / 10;
    const lh = parseFloat(getComputedStyle(screen).lineHeight);
    probe.remove();
    size.textContent = `${Math.floor(screen.clientWidth / cw)}×${Math.floor(screen.clientHeight / lh)}`;
  };
  window.addEventListener("resize", measure);

  const start = () => { measure(); run(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
  else window.addEventListener("load", start);
})();
