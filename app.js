(() => {
  const canvas = document.getElementById("neural-canvas");
  const ctx = canvas.getContext("2d");
  const panel = document.getElementById("panel");
  const panelBody = document.getElementById("panel-body");
  const identity = document.getElementById("identity");
  const hint = document.getElementById("hint");
  const experience = document.getElementById("experience");
  const topbar = document.querySelector(".topbar");
  const exploreHud = document.getElementById("explore-hud");
  const exploreScoreEl = document.getElementById("explore-score");
  const exploreExit = document.getElementById("explore-exit");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const copy = {
    pt: {
      kicker: "Software Architect | AI SYSTEMS | Automation",
      lead: "Arquiteto de software que constrói produtos digitais, automações e sistemas que as pessoas realmente usam.",
      stat1: "anos enviando software",
      stat2: "produtos no ar",
      stat3: "empresas agora",
      lang_pt: "Nativo",
      lang_en: "Fluente",
      lang_es: "B1",
      hint: "Clique num cluster neural ou use a navegação.",
      back: "← Voltar ao mapa neural",
      explore_title: "Explorar",
      explore_score_label: "Score",
      explore_controls: "WASD / setas · Espaço atira",
      explore_exit: "Sair do Explorar",
      labels: {
        journey: "Journey",
        skills: "Skills",
        leadership: "Leadership",
        projects: "Projects",
        contact: "Contact",
        explore: "Explorar",
      },
      panels: {
        journey: {
          kicker: "Flight log",
          title: "A jornada até aqui.",
          sub: "Marcos que me formaram como engenheiro e como alguém que entrega produto de verdade.",
          items: [
            ["Jan 2025", "Líder técnico · MoneySystem", "NF-e no SEFAZ, automações internas, bancos e IA no dia a dia da operação.", "fa-file-invoice"],
            ["Fev 2025", "ILAC · Pathway 3.2", "Inglês fluente no Canadá. Nota 94. Voltei pra construir mais alto.", "fa-graduation-cap"],
            ["Abr 2025", "Arquiteto de software · American Cut", "Sistemas de operação em C# e .NET, APIs e evolução de legado.", "fa-sitemap"],
            ["Jun 2026", "CDM Marketing", "Plataforma operacional, WhatsApp, ads, tracking e o fluxo do lead.", "fa-bullseye"],
          ],
        },
        skills: {
          kicker: "Capability cluster",
          title: "Full stack, automação e IA aplicada.",
          sub: "Ferramentas que eu uso pra construir APIs, SaaS, integrações e interfaces em produção.",
          items: [
            ["TypeScript / JS", "Aplicações web, APIs e o frontend que o usuário toca."],
            ["C# & .NET", "Backend, arquitetura de serviços e sistemas de operação."],
            ["React", "Interfaces de produto — desktop, web e dashboards."],
            ["Node.js", "Tempo real, bots, WebSockets e serviços leves."],
            ["PHP", "Legado, métricas e plataformas que já estavam no ar."],
            ["SQL / PostgreSQL", "Modelagem, performance e dados que não podem mentir."],
            ["Docker", "Ambientes reproduzíveis, do notebook ao servidor."],
            ["AI & Claude Code", "Automação, agentes e o atalho certo — não o hype."],
            ["WhatsApp / Ads", "Leads, atribuição, Meta e o caminho até a conversão."],
          ],
        },
        leadership: {
          kicker: "Signal",
          title: "Liderança técnica e produto próprio.",
          sub: "Além de escrever código, eu puxo arquitetura, operação e o que o usuário sente.",
          items: [
            ["MoneySystem", "Líder técnico: gargalos, NF-e, UI/UX interno e o time andando mais rápido."],
            ["American Cut", "Na mesa de arquitetura — APIs, integrações e o que entra no backlog."],
            ["Xcord", "Produto próprio rodando de verdade, com amigos na call e roadmap no app."],
            ["CDM", "Da operação da agência até o bot que qualifica lead sozinho."],
          ],
        },
        projects: {
          kicker: "Build log",
          title: "Coisas que eu realmente montei.",
          sub: "Produto no ar — não protótipo de tela.",
          items: [
            ["Xcord", "Chat desktop com voz, texto e tela compartilhada. Electron, WebRTC, LiveKit.", "https://github.com/DonJuanDev/Xcord"],
            ["CDM Central", "Plataforma operacional da agência: leads, tracking, o dia a dia num só lugar.", "https://cdm-central.vercel.app"],
            ["CDM Bot", "Agente de vendas no WhatsApp com IA.", "https://github.com/DonJuanDev/CDM-Bot"],
            ["VisionMetrics", "Métricas, Meta Ads, Analytics e atribuição de leads.", "https://github.com/DonJuanDev/VisionMetrics"],
            ["Projeto JR", "Cashless para eventos de igreja.", "https://projeto-jr-seven.vercel.app"],
            ["R5WF", "Rebrand e site institucional.", "https://github.com/DonJuanDev/R5WF-Site"],
          ],
        },
        contact: {
          kicker: "Uplink",
          title: "Vamos construir alguma coisa.",
          sub: "Aberto a híbrido e remoto. Recrutadores: pode mandar direto.",
        },
      },
    },
    en: {
      kicker: "Software Architect | AI SYSTEMS | Automation",
      lead: "A software architect who ships digital products, automations and systems people actually live in.",
      stat1: "years shipping software",
      stat2: "products in the wild",
      stat3: "companies right now",
      lang_pt: "Native",
      lang_en: "Fluent",
      lang_es: "B1",
      hint: "Click a neural cluster or use the top navigation.",
      back: "← Back to neural map",
      explore_title: "Explore",
      explore_score_label: "Score",
      explore_controls: "WASD / arrows · Space to shoot",
      explore_exit: "Exit Explore",
      labels: {
        journey: "Journey",
        skills: "Skills",
        leadership: "Leadership",
        projects: "Projects",
        contact: "Contact",
        explore: "Explore",
      },
      panels: {
        journey: {
          kicker: "Flight log",
          title: "The journey so far.",
          sub: "Milestones that shaped me as an engineer — and as someone who ships real product.",
          items: [
            ["Jan 2025", "Tech lead · MoneySystem", "SEFAZ invoices, internal automation, databases and AI in the daily ops.", "fa-file-invoice"],
            ["Feb 2025", "ILAC · Pathway 3.2", "Fluent English in Canada. Score 94. Came back to build higher.", "fa-graduation-cap"],
            ["Apr 2025", "Software architect · American Cut", "Ops systems in C# and .NET, APIs and evolving what already exists.", "fa-sitemap"],
            ["Jun 2026", "CDM Marketing", "Ops platform, WhatsApp, ads, tracking and the lead flow.", "fa-bullseye"],
          ],
        },
        skills: {
          kicker: "Capability cluster",
          title: "Full stack, automation and applied AI.",
          sub: "Tools I use to ship APIs, SaaS, integrations and production interfaces.",
          items: [
            ["TypeScript / JS", "Web apps, APIs and the frontend someone actually touches."],
            ["C# & .NET", "Backend, service architecture and operations systems."],
            ["React", "Product UI — desktop, web and dashboards."],
            ["Node.js", "Realtime, bots, WebSockets and lean services."],
            ["PHP", "Legacy, metrics and platforms already in the wild."],
            ["SQL / PostgreSQL", "Modeling, performance and data that cannot lie."],
            ["Docker", "Reproducible environments, laptop to server."],
            ["AI & Claude Code", "Automation, agents and the right shortcut — not the hype."],
            ["WhatsApp / Ads", "Leads, attribution, Meta and the path to conversion."],
          ],
        },
        leadership: {
          kicker: "Signal",
          title: "Tech leadership and own products.",
          sub: "I don't just write code. I pull architecture, operations and what the user feels.",
          items: [
            ["MoneySystem", "Tech lead: bottlenecks, e-invoices, internal UI/UX and a faster team."],
            ["American Cut", "At the architecture table — APIs, integrations and what enters the backlog."],
            ["Xcord", "Own product, live, with friends on a call and the roadmap inside the app."],
            ["CDM", "From agency ops to the bot that qualifies a lead on its own."],
          ],
        },
        projects: {
          kicker: "Build log",
          title: "Things I actually built.",
          sub: "Live product — not a screen prototype.",
          items: [
            ["Xcord", "Desktop chat with voice, text and screen share. Electron, WebRTC, LiveKit.", "https://github.com/DonJuanDev/Xcord"],
            ["CDM Central", "Agency ops platform: leads, tracking, the day-to-day in one place.", "https://cdm-central.vercel.app"],
            ["CDM Bot", "WhatsApp sales agent with AI.", "https://github.com/DonJuanDev/CDM-Bot"],
            ["VisionMetrics", "Metrics, Meta Ads, Analytics and lead attribution.", "https://github.com/DonJuanDev/VisionMetrics"],
            ["Projeto JR", "Cashless for church events.", "https://projeto-jr-seven.vercel.app"],
            ["R5WF", "Institutional rebrand and site.", "https://github.com/DonJuanDev/R5WF-Site"],
          ],
        },
        contact: {
          kicker: "Uplink",
          title: "Let's build something.",
          sub: "Open to hybrid and remote. Recruiters: just write.",
        },
      },
    },
  };

  const layout = {
    journey: { x: 0.40, y: 0.20, r: 102, color: "#6FE0E8" },
    skills: { x: 0.60, y: 0.16, r: 108, color: "#8FAEFF" },
    leadership: { x: 0.80, y: 0.46, r: 104, color: "#D1D5DB" },
    projects: { x: 0.62, y: 0.80, r: 112, color: "#BFC7D5" },
    contact: { x: 0.42, y: 0.72, r: 96, color: "#8F1D2C" },
  };

  let lang = "pt";
  let w = 0;
  let h = 0;
  let dpr = 1;
  let t = 0;
  let lastT = 0;
  let bootTime = 0;
  let hover = null;
  let active = null;
  let panelTimer = null;
  let sparks = [];
  let cores = [];
  let satellites = [];
  let filaments = [];
  let astronauts = [];
  let exploreCore = null;

  const camera = { x: 0, y: 0, scale: 1, tx: 0, ty: 0, targetScale: 1, cx: 0, cy: 0 };

  let exploreMode = false;
  let score = 0;
  let ship = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, lastShot: 0 };
  let bullets = [];
  let asteroids = [];
  let debris = [];
  let keysDown = new Set();
  let touchStick = null;
  let touchFire = false;
  let spawnAcc = 0;

  function hexRgb(hex, a) {
    const v = hex.replace("#", "");
    const r = parseInt(v.slice(0, 2), 16);
    const g = parseInt(v.slice(2, 4), 16);
    const b = parseInt(v.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  function fitIdentity() {
    if (!topbar || !identity || !experience) return;
    document.documentElement.style.setProperty("--topbar-h", Math.max(topbar.offsetHeight, 56) + "px");
    const hintSpace = hint ? hint.offsetHeight + 22 : 76;
    document.documentElement.style.setProperty("--hint-space", hintSpace + "px");
    const availH = experience.clientHeight;
    const naturalH = identity.offsetHeight;
    if (availH < 80 || naturalH < 80) return;
    const scale = Math.max(0.52, Math.min(1, availH / naturalH));
    document.documentElement.style.setProperty("--identity-scale", scale.toFixed(4));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (!exploreMode) {
      ship.x = w * 0.5;
      ship.y = h * 0.58;
    }
    fitIdentity();
  }

  function build() {
    sparks = Array.from({ length: 220 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      size: 0.6 + Math.random() * 1.5,
      alpha: 0.14 + Math.random() * 0.4,
    }));

    cores = Object.entries(layout).map(([id, c]) => ({
      id,
      x: c.x * w,
      y: c.y * h,
      r: c.r * (Math.min(w, h) / 980),
      color: c.color,
      pulse: Math.random() * Math.PI * 2,
      secret: false,
    }));

    exploreCore = {
      id: "explore",
      x: w * 0.88,
      y: h * 0.84,
      r: 34 * (Math.min(w, h) / 980),
      color: "#8F1D2C",
      pulse: Math.random() * Math.PI * 2,
      secret: true,
    };
    cores.push(exploreCore);

    satellites = [];
    cores.filter((c) => !c.secret).forEach((core) => {
      const count = 12;
      for (let i = 0; i < count; i++) {
        satellites.push({
          parent: core.id,
          ang: (Math.PI * 2 * i) / count + Math.random() * 0.28,
          dist: core.r * (0.32 + Math.random() * 0.88),
          speed: 0.00014 + Math.random() * 0.00028,
          size: 1.8 + Math.random() * 3.6,
          color: core.color,
          pulse: Math.random() * Math.PI * 2,
          ring: Math.random() > 0.35,
        });
      }
    });

    filaments = [];
    const mains = cores.filter((c) => !c.secret);
    mains.forEach((a, i) => {
      mains.slice(i + 1).forEach((b) => {
        filaments.push({ a, b, alpha: 0.11, pulse: Math.random() * Math.PI * 2, kind: "core" });
      });
    });

    // Core → satellite spokes
    satellites.forEach((sat) => {
      const parent = cores.find((c) => c.id === sat.parent);
      filaments.push({ a: parent, b: sat, alpha: 0.24, pulse: Math.random() * Math.PI * 2, kind: "sat" });
    });

    // Satellite ↔ satellite mesh inside each cluster (the "web" from the photo)
    const byParent = {};
    satellites.forEach((sat, idx) => {
      if (!byParent[sat.parent]) byParent[sat.parent] = [];
      byParent[sat.parent].push({ sat, idx });
    });
    Object.values(byParent).forEach((group) => {
      for (let i = 0; i < group.length; i++) {
        for (let j = i + 1; j < group.length; j++) {
          const sa = group[i].sat;
          const sb = group[j].sat;
          // Angular / distance proximity — denser local web, not every pair
          let dang = Math.abs(sa.ang - sb.ang);
          dang = Math.min(dang, Math.PI * 2 - dang);
          const dDist = Math.abs(sa.dist - sb.dist);
          if (dang < 1.15 || (dang < 1.8 && dDist < sa.dist * 0.45)) {
            filaments.push({
              a: sa,
              b: sb,
              alpha: 0.2 + Math.random() * 0.1,
              pulse: Math.random() * Math.PI * 2,
              kind: "mesh",
              parent: sa.parent,
            });
          }
        }
      }
    });

    astronauts = [
      { x: w * 0.52, y: h * 0.42, vx: 0.08, vy: -0.05, rot: 0.4, size: 0.55 },
      { x: w * 0.68, y: h * 0.58, vx: -0.06, vy: 0.07, rot: 1.2, size: 0.48 },
      { x: w * 0.74, y: h * 0.36, vx: 0.04, vy: 0.05, rot: 2.1, size: 0.42 },
    ];
  }

  function satPos(sat) {
    const parent = cores.find((c) => c.id === sat.parent);
    return {
      x: parent.x + Math.cos(sat.ang) * sat.dist,
      y: parent.y + Math.sin(sat.ang) * sat.dist * 0.74,
    };
  }

  function screenToWorld(sx, sy) {
    if (Math.abs(camera.scale - 1) < 0.002 && Math.abs(camera.x) < 0.2 && Math.abs(camera.y) < 0.2) {
      return { x: sx, y: sy };
    }
    const pivotX = w * 0.62;
    const pivotY = h * 0.48;
    // Inverse of: translate(pivot) scale(s) translate(-pivot) translate(cam)
    return {
      x: (sx - pivotX) / camera.scale + pivotX - camera.x,
      y: (sy - pivotY) / camera.scale + pivotY - camera.y,
    };
  }

  function drawVoid(cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    const R = (w < 768 ? 46 : 74) * Math.max(0.7, Math.min(1.4, w / 1440));
    const pulse = 1 + Math.sin(t * 0.0018) * 0.009;
    const tilt = 0.2;
    const diskW = R * 3.9 * pulse;
    const diskH = R * 0.35;
    const lR = R * 1.64;

    const amb = ctx.createRadialGradient(0, 0, R * 0.7, 0, 0, R * 5.8);
    amb.addColorStop(0, "rgba(255,145,45,0.12)");
    amb.addColorStop(0.22, "rgba(200,85,20,0.055)");
    amb.addColorStop(0.48, "rgba(90,30,5,0.022)");
    amb.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = amb;
    ctx.beginPath();
    ctx.arc(0, 0, R * 5.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(tilt);
    for (let layer = 0; layer < 3; layer++) {
      const lw = diskW + layer * R * 0.55;
      const lh = diskH + layer * R * 0.044;
      const la = 0.09 - layer * 0.022;
      ctx.beginPath();
      ctx.ellipse(0, 0, lw, lh, 0, Math.PI, Math.PI * 2);
      const bg = ctx.createLinearGradient(-lw, 0, lw, 0);
      bg.addColorStop(0, `rgba(155,198,255,${la * 1.1})`);
      bg.addColorStop(0.28, `rgba(255,235,178,${la * 1.65})`);
      bg.addColorStop(0.5, `rgba(255,215,118,${la * 1.95})`);
      bg.addColorStop(0.72, `rgba(255,145,38,${la * 1.35})`);
      bg.addColorStop(1, `rgba(200,60,10,${la * 0.52})`);
      ctx.fillStyle = bg;
      ctx.fill();
    }
    const bdg = ctx.createRadialGradient(0, 0, R, 0, 0, diskW * 0.82);
    bdg.addColorStop(0, "rgba(255,255,250,0.98)");
    bdg.addColorStop(0.08, "rgba(255,245,198,0.91)");
    bdg.addColorStop(0.2, "rgba(255,210,124,0.71)");
    bdg.addColorStop(0.38, "rgba(255,152,48,0.44)");
    bdg.addColorStop(0.6, "rgba(220,80,14,0.17)");
    bdg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.beginPath();
    ctx.ellipse(0, 0, diskW, diskH, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = bdg;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.ellipse(0, -R * 0.07, lR * 1.14, lR * 1.17, 0, Math.PI + 0.16, -0.16);
    ctx.lineWidth = R * 0.4;
    const lOG = ctx.createLinearGradient(-lR, -lR * 0.75, lR, -lR * 0.18);
    lOG.addColorStop(0, "rgba(152,188,255,0.12)");
    lOG.addColorStop(0.25, "rgba(255,225,148,0.32)");
    lOG.addColorStop(0.5, "rgba(255,242,198,0.46)");
    lOG.addColorStop(0.75, "rgba(255,192,98,0.28)");
    lOG.addColorStop(1, "rgba(240,118,28,0.10)");
    ctx.strokeStyle = lOG;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, -R * 0.07, lR, lR * 1.03, 0, Math.PI + 0.22, -0.22);
    ctx.lineWidth = R * 0.12;
    const lIG = ctx.createLinearGradient(-lR, -lR, lR, -lR);
    lIG.addColorStop(0, "rgba(172,212,255,0.48)");
    lIG.addColorStop(0.3, "rgba(255,248,225,0.92)");
    lIG.addColorStop(0.5, "rgba(255,255,248,1)");
    lIG.addColorStop(0.7, "rgba(255,230,178,0.86)");
    lIG.addColorStop(1, "rgba(255,172,70,0.36)");
    ctx.strokeStyle = lIG;
    ctx.shadowColor = "rgba(255,248,212,0.58)";
    ctx.shadowBlur = R * 0.4;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.ellipse(0, R * 0.09, lR * 0.92, lR * 0.95, 0, 0.28, Math.PI - 0.28);
    ctx.lineWidth = R * 0.22;
    const lBG = ctx.createLinearGradient(-lR, lR * 0.8, lR, lR * 0.38);
    lBG.addColorStop(0, "rgba(158,88,38,0.08)");
    lBG.addColorStop(0.3, "rgba(255,132,46,0.28)");
    lBG.addColorStop(0.5, "rgba(255,178,96,0.34)");
    lBG.addColorStop(0.7, "rgba(255,115,30,0.22)");
    lBG.addColorStop(1, "rgba(190,54,10,0.07)");
    ctx.strokeStyle = lBG;
    ctx.stroke();

    const hg = ctx.createRadialGradient(R * 0.14, -R * 0.14, 0, 0, 0, R);
    hg.addColorStop(0, "#040404");
    hg.addColorStop(0.6, "#010101");
    hg.addColorStop(1, "#000000");
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, R * 1.022, 0, Math.PI * 2);
    ctx.lineWidth = R * 0.02;
    const prg = ctx.createLinearGradient(-R, -R, R, R);
    prg.addColorStop(0, "rgba(172,212,255,0.74)");
    prg.addColorStop(0.25, "rgba(255,255,238,0.97)");
    prg.addColorStop(0.5, "rgba(255,248,222,1)");
    prg.addColorStop(0.75, "rgba(255,218,158,0.90)");
    prg.addColorStop(1, "rgba(255,158,56,0.44)");
    ctx.strokeStyle = prg;
    ctx.shadowColor = "rgba(255,248,212,0.78)";
    ctx.shadowBlur = R * 0.16;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.save();
    ctx.rotate(tilt);
    ctx.globalAlpha = 0.92 + Math.sin(t * 0.0025) * 0.05;
    for (let layer = 2; layer >= 0; layer--) {
      const lw = diskW + layer * R * 0.48;
      const lh = diskH + layer * R * 0.038;
      const la = 0.12 - layer * 0.028;
      ctx.beginPath();
      ctx.ellipse(0, 0, lw, lh, 0, 0, Math.PI);
      const fg = ctx.createLinearGradient(-lw, 0, lw, 0);
      fg.addColorStop(0, `rgba(152,196,255,${la * 0.75})`);
      fg.addColorStop(0.22, `rgba(218,138,58,${la * 1.18})`);
      fg.addColorStop(0.5, `rgba(244,164,62,${la * 1.28})`);
      fg.addColorStop(0.78, `rgba(255,124,24,${la * 1.04})`);
      fg.addColorStop(1, `rgba(175,48,5,${la * 0.38})`);
      ctx.fillStyle = fg;
      ctx.fill();
    }
    const fdg = ctx.createRadialGradient(0, 0, R, 0, 0, diskW * 0.88);
    fdg.addColorStop(0, "rgba(255,255,248,1)");
    fdg.addColorStop(0.09, "rgba(255,248,210,0.94)");
    fdg.addColorStop(0.2, "rgba(255,215,130,0.74)");
    fdg.addColorStop(0.38, "rgba(255,158,48,0.46)");
    fdg.addColorStop(0.58, "rgba(225,82,12,0.20)");
    fdg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.beginPath();
    ctx.ellipse(0, 0, diskW, diskH, 0, 0, Math.PI);
    ctx.fillStyle = fdg;
    ctx.shadowColor = "rgba(255,205,105,0.58)";
    ctx.shadowBlur = R * 0.45;
    ctx.fill();
    ctx.shadowBlur = 0;

    const bX = -diskW * 0.52;
    const bG = ctx.createRadialGradient(bX, 0, 0, bX, 0, R * 1.55);
    bG.addColorStop(0, "rgba(210,232,255,0.32)");
    bG.addColorStop(0.4, "rgba(190,218,255,0.10)");
    bG.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bG;
    ctx.beginPath();
    ctx.ellipse(bX, 0, R * 1.55, diskH * 1.7, 0, 0, Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.44, R * 0.115, 0, 0, Math.PI * 2);
    ctx.lineWidth = R * 0.062;
    const isco = ctx.createLinearGradient(-R * 1.5, 0, R * 1.5, 0);
    isco.addColorStop(0, "rgba(192,218,255,0.55)");
    isco.addColorStop(0.2, "rgba(255,252,238,0.92)");
    isco.addColorStop(0.5, "rgba(255,255,252,1)");
    isco.addColorStop(0.8, "rgba(255,228,168,0.84)");
    isco.addColorStop(1, "rgba(255,164,55,0.38)");
    ctx.strokeStyle = isco;
    ctx.shadowColor = "rgba(255,255,242,0.90)";
    ctx.shadowBlur = R * 0.2;
    ctx.stroke();
    ctx.shadowBlur = 0;

    const sA = t * 0.0009;
    const sX = Math.cos(sA) * diskW * 0.56;
    const sY = Math.sin(sA) * diskH * 0.55;
    const sG = ctx.createRadialGradient(sX, sY, 0, sX, sY, R * 0.72);
    sG.addColorStop(0, "rgba(255,255,235,0.22)");
    sG.addColorStop(0.44, "rgba(255,208,108,0.07)");
    sG.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sG;
    ctx.beginPath();
    ctx.ellipse(sX, sY, R * 0.72, R * 0.72 * (diskH / diskW) * 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();
    ctx.restore();
  }

  function drawAstronaut(a) {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.scale(a.size, a.size);
    ctx.rotate(a.rot);
    ctx.strokeStyle = "rgba(240,245,255,0.55)";
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -10, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,180,60,0.35)";
    ctx.beginPath();
    ctx.arc(2, -10, 3, -0.7, 2.1);
    ctx.fill();
    ctx.strokeRect(-7, -4, 14, 16);
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.lineTo(-13, 5);
    ctx.moveTo(7, 0);
    ctx.lineTo(13, -3);
    ctx.moveTo(-4, 12);
    ctx.lineTo(-6, 22);
    ctx.moveTo(4, 12);
    ctx.lineTo(7, 22);
    ctx.stroke();
    ctx.restore();
  }

  function drawShipIcon(x, y, size, angle, glow) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(size, size);

    // soft red aura
    const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 28);
    aura.addColorStop(0, "rgba(143,29,44,0.55)");
    aura.addColorStop(1, "rgba(143,29,44,0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();

    // engine flame
    const flame = 8 + Math.sin(t * 0.05) * 3;
    ctx.fillStyle = "rgba(111,224,232,0.75)";
    ctx.beginPath();
    ctx.moveTo(-3.5, 10);
    ctx.lineTo(0, 10 + flame);
    ctx.lineTo(3.5, 10);
    ctx.closePath();
    ctx.fill();

    // wings
    ctx.fillStyle = glow ? "#e8eef8" : "#c5cedd";
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-16, 11);
    ctx.lineTo(-14, 14);
    ctx.lineTo(-4, 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.lineTo(16, 11);
    ctx.lineTo(14, 14);
    ctx.lineTo(4, 8);
    ctx.closePath();
    ctx.fill();

    // hull
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(6, -2);
    ctx.lineTo(5, 10);
    ctx.lineTo(0, 13);
    ctx.lineTo(-5, 10);
    ctx.lineTo(-6, -2);
    ctx.closePath();
    ctx.fillStyle = "#f5f7fb";
    ctx.shadowColor = glow ? "#8FAEFF" : "#8F1D2C";
    ctx.shadowBlur = glow ? 22 : 14;
    ctx.fill();
    ctx.shadowBlur = 0;

    // cockpit
    ctx.beginPath();
    ctx.ellipse(0, -6, 2.6, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(111,224,232,0.95)";
    ctx.fill();

    // nose
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(2, -9);
    ctx.lineTo(-2, -9);
    ctx.closePath();
    ctx.fillStyle = "#6fe0e8";
    ctx.fill();

    ctx.restore();
  }

  function drawShip() {
    // Player ship in explore mode — larger spatial craft
    drawShipIcon(ship.x, ship.y, 1.55, ship.angle, true);

    // extra engine bloom while thrusting
    if (Math.hypot(ship.vx, ship.vy) > 0.4) {
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.rotate(ship.angle);
      const bloom = ctx.createRadialGradient(0, 22, 0, 0, 26, 30);
      bloom.addColorStop(0, "rgba(255,200,120,0.55)");
      bloom.addColorStop(0.4, "rgba(111,224,232,0.35)");
      bloom.addColorStop(1, "transparent");
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.ellipse(0, 24, 12, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawAsteroid(enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.rotate(Math.atan2(enemy.vy, enemy.vx) + Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, -enemy.r);
    ctx.lineTo(enemy.r * 0.85, enemy.r * 0.5);
    ctx.lineTo(0, enemy.r * 0.35);
    ctx.lineTo(-enemy.r * 0.85, enemy.r * 0.5);
    ctx.closePath();
    ctx.fillStyle = "rgba(143,29,44,0.92)";
    ctx.shadowColor = "#8F1D2C";
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  function burst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.5 + Math.random() * 2.2;
      debris.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        size: 1 + Math.random() * 2,
        alpha: 0.9,
      });
    }
  }

  function nodeAt(sx, sy) {
    const p = screenToWorld(sx, sy);
    return cores.find((n) => {
      const hit = n.secret ? 36 : n.r * 0.7;
      return Math.hypot(p.x - n.x, p.y - n.y) < hit;
    });
  }

  function updateCamera() {
    const ease = 0.06;
    camera.x += (camera.tx - camera.x) * ease;
    camera.y += (camera.ty - camera.y) * ease;
    camera.scale += (camera.targetScale - camera.scale) * ease;
  }

  function updateExplore(delta) {
    if (!exploreMode) return;

    let ax = 0;
    let ay = 0;
    if (keysDown.has("a") || keysDown.has("arrowleft")) ax -= 0.42;
    if (keysDown.has("d") || keysDown.has("arrowright")) ax += 0.42;
    if (keysDown.has("w") || keysDown.has("arrowup")) ay -= 0.42;
    if (keysDown.has("s") || keysDown.has("arrowdown")) ay += 0.42;

    if (touchStick) {
      const tdx = touchStick.cx - touchStick.sx;
      const tdy = touchStick.cy - touchStick.sy;
      const len = Math.hypot(tdx, tdy);
      if (len > 10) {
        ax += (tdx / len) * 0.42;
        ay += (tdy / len) * 0.42;
      }
    }

    ship.vx += ax;
    ship.vy += ay;
    ship.vx *= 0.92;
    ship.vy *= 0.92;
    ship.x = Math.max(24, Math.min(w - 24, ship.x + ship.vx * delta));
    ship.y = Math.max(92, Math.min(h - 28, ship.y + ship.vy * delta));
    if (Math.abs(ship.vx) > 0.1 || Math.abs(ship.vy) > 0.1) {
      ship.angle = Math.atan2(ship.vy, ship.vx) + Math.PI / 2;
    }

    if (keysDown.has(" ") || keysDown.has("enter") || touchFire) {
      if (t - ship.lastShot > 180) {
        const speed = 16;
        bullets.push({
          x: ship.x + Math.cos(ship.angle - Math.PI / 2) * 16,
          y: ship.y + Math.sin(ship.angle - Math.PI / 2) * 16,
          vx: Math.cos(ship.angle - Math.PI / 2) * speed,
          vy: Math.sin(ship.angle - Math.PI / 2) * speed,
          hit: false,
        });
        ship.lastShot = t;
      }
    }

    bullets.forEach((b) => {
      b.x += b.vx * delta;
      b.y += b.vy * delta;
    });
    bullets = bullets.filter((b) => !b.hit && b.x > -40 && b.x < w + 40 && b.y > -40 && b.y < h + 40);

    spawnAcc += delta;
    const spawnEvery = Math.max(28, 70 - score * 0.15);
    if (spawnAcc > spawnEvery) {
      spawnAcc = 0;
      const side = Math.floor(Math.random() * 4);
      let ax2; let ay2; let avx; let avy;
      if (side === 0) { ax2 = Math.random() * w; ay2 = -20; avx = (Math.random() - 0.5) * 1.2; avy = 1.2 + Math.random(); }
      else if (side === 1) { ax2 = w + 20; ay2 = Math.random() * h; avx = -(1.2 + Math.random()); avy = (Math.random() - 0.5) * 1.2; }
      else if (side === 2) { ax2 = Math.random() * w; ay2 = h + 20; avx = (Math.random() - 0.5) * 1.2; avy = -(1.2 + Math.random()); }
      else { ax2 = -20; ay2 = Math.random() * h; avx = 1.2 + Math.random(); avy = (Math.random() - 0.5) * 1.2; }
      asteroids.push({ x: ax2, y: ay2, r: 11 + Math.random() * 6, vx: avx, vy: avy, hit: false });
    }

    asteroids.forEach((enemy) => {
      enemy.x += enemy.vx * delta;
      enemy.y += enemy.vy * delta;
      bullets.forEach((b) => {
        if (!b.hit && !enemy.hit && Math.hypot(b.x - enemy.x, b.y - enemy.y) < enemy.r + 6) {
          b.hit = true;
          enemy.hit = true;
          score += 10;
          exploreScoreEl.textContent = String(score);
          burst(enemy.x, enemy.y, 8);
        }
      });
      if (!enemy.hit && Math.hypot(enemy.x - ship.x, enemy.y - ship.y) < enemy.r + 14) {
        enemy.hit = true;
        burst(ship.x, ship.y, 14);
        ship.x = w * 0.5;
        ship.y = h * 0.58;
        ship.vx = 0;
        ship.vy = 0;
      }
    });
    asteroids = asteroids.filter((e) => !e.hit && e.x > -80 && e.x < w + 80 && e.y > -80 && e.y < h + 80);

    debris.forEach((d) => {
      d.x += d.vx * delta;
      d.y += d.vy * delta;
      d.alpha -= 0.02 * delta;
    });
    debris = debris.filter((d) => d.alpha > 0);
  }

  function frame(now) {
    if (!bootTime) bootTime = now;
    const delta = Math.min(2.4, lastT ? (now - lastT) / 16.67 : 1);
    lastT = now;
    t = now;
    const intro = Math.min(1, Math.max(0, (now - bootTime) / 1650));

    updateCamera();
    updateExplore(delta);

    const fade = ctx.createLinearGradient(0, 0, w, h);
    fade.addColorStop(0, "rgba(0,0,0,0.92)");
    fade.addColorStop(0.5, "rgba(2,3,7,0.94)");
    fade.addColorStop(1, "rgba(4,5,9,0.96)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    if (Math.abs(camera.scale - 1) > 0.002 || Math.abs(camera.x) > 0.2 || Math.abs(camera.y) > 0.2) {
      const pivotX = w * 0.62;
      const pivotY = h * 0.48;
      // Scale around pivot, then pan in world units (must be after un-pivot, not inside scaled space)
      ctx.translate(pivotX, pivotY);
      ctx.scale(camera.scale, camera.scale);
      ctx.translate(-pivotX, -pivotY);
      ctx.translate(camera.x, camera.y);
    }

    if (!active && !exploreMode) drawVoid(w * 0.85, h * 0.15);

    sparks.forEach((s) => {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0 || s.x > w) s.vx *= -1;
      if (s.y < 0 || s.y > h) s.vy *= -1;
      ctx.strokeStyle = `rgba(230,236,246,${s.alpha * 0.55 * intro})`;
      ctx.lineWidth = s.size;
      ctx.beginPath();
      ctx.moveTo(s.x - s.vx * 14, s.y - s.vy * 14);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
      ctx.fillStyle = `rgba(230,236,246,${s.alpha * intro})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!exploreMode) {
      astronauts.forEach((a) => {
        a.vx += (Math.random() - 0.5) * 0.01;
        a.vy += (Math.random() - 0.5) * 0.01;
        a.vx *= 0.995;
        a.vy *= 0.995;
        a.x += a.vx;
        a.y += a.vy;
        a.rot += 0.002;
        if (a.x < w * 0.38 || a.x > w * 0.92) a.vx *= -1;
        if (a.y < h * 0.16 || a.y > h * 0.86) a.vy *= -1;
        drawAstronaut(a);
      });
    }

    satellites.forEach((s) => { s.ang += s.speed; });

    filaments.forEach((line) => {
      let a; let b; let litParent;
      if (line.kind === "mesh") {
        a = satPos(line.a);
        b = satPos(line.b);
        litParent = line.parent;
      } else if (line.kind === "sat") {
        a = line.a;
        b = satPos(line.b);
        litParent = line.a.id;
      } else {
        a = line.a;
        b = line.b;
        litParent = line.a.id;
      }
      const lit = litParent === active || (line.b && line.b.id === active) || (line.a && line.a.id === active);
      const pulse = (Math.sin(t * (exploreMode ? 0.012 : 0.0035) + line.pulse) + 1) * 0.5;
      const bend = line.kind === "mesh" ? 18 : 28;
      ctx.lineWidth = lit ? (line.kind === "mesh" ? 0.85 : 1.1) : (line.kind === "mesh" ? 0.55 : 0.7);
      if (lit) {
        ctx.strokeStyle = `rgba(230,236,246,${(0.22 + pulse * 0.12) * intro})`;
      } else if (line.kind === "mesh") {
        // Tint mesh with cluster color feel — soft cyan-gray arcs like the photo
        ctx.strokeStyle = `rgba(140, 190, 210, ${(line.alpha + pulse * 0.06) * intro})`;
      } else {
        ctx.strokeStyle = `rgba(118,128,148,${(line.alpha + pulse * 0.05) * intro})`;
      }
      const mx1 = a.x + (b.x - a.x) * 0.3 + Math.sin(t * 0.0014 + line.pulse) * bend;
      const my1 = a.y + (b.y - a.y) * 0.3 + Math.cos(t * 0.001 + line.pulse) * bend;
      const mx2 = a.x + (b.x - a.x) * 0.7 - Math.cos(t * 0.0011 + line.pulse) * bend;
      const my2 = a.y + (b.y - a.y) * 0.7 - Math.sin(t * 0.0016 + line.pulse) * bend;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.bezierCurveTo(mx1, my1, mx2, my2, b.x, b.y);
      ctx.stroke();
    });

    const labels = copy[lang].labels;
    satellites.forEach((s) => {
      const p = satPos(s);
      const glow = hover?.id === s.parent || active === s.parent;
      const r = s.size * (0.4 + intro * 0.6);

      // Concentric halo rings around satellites (like the photo)
      if (s.ring) {
        const ringPulse = 1 + Math.sin(t * 0.003 + s.pulse) * 0.08;
        ctx.strokeStyle = hexRgb(s.color, (glow ? 0.42 : 0.22) * intro);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (r + 5 + s.size * 0.6) * ringPulse, 0, Math.PI * 2);
        ctx.stroke();
        if (s.size > 3) {
          ctx.strokeStyle = hexRgb(s.color, (glow ? 0.22 : 0.1) * intro);
          ctx.beginPath();
          ctx.arc(p.x, p.y, (r + 10 + s.size) * ringPulse, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.fillStyle = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = glow ? 16 : 8;
      ctx.globalAlpha = intro;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    });

    cores.forEach((n) => {
      const glow = hover?.id === n.id || active === n.id || (n.secret && exploreMode);
      const pulseExtra = n.secret ? Math.sin(t * 0.006) * 1.8 : 0;

      if (n.secret) {
        // Explore cluster = spaceship marker (not a plain red dot)
        const bob = Math.sin(t * 0.003 + n.pulse) * 3;
        const tilt = -0.35 + Math.sin(t * 0.002) * 0.08;
        drawShipIcon(n.x, n.y + bob, glow ? 1.15 : 0.95, tilt, glow);
        ctx.strokeStyle = hexRgb(n.color, glow ? 0.5 : 0.22);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y + bob, 22 + pulseExtra, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y + bob, 30 + Math.cos(t * 0.002 + n.pulse) * 3, 0, Math.PI * 2);
        ctx.stroke();
        // Always show Explore / Explorar above the ship
        ctx.font = "600 13px JetBrains Mono, monospace";
        ctx.fillStyle = glow ? "rgba(245,247,251,0.95)" : "rgba(226,232,240,0.78)";
        ctx.textAlign = "center";
        ctx.globalAlpha = intro;
        ctx.shadowColor = "rgba(143,29,44,0.8)";
        ctx.shadowBlur = 10;
        ctx.fillText(labels.explore || (lang === "pt" ? "Explorar" : "Explore"), n.x, n.y + bob - 34);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        ctx.textAlign = "left";
        return;
      }

      const radius = ((glow ? 12 : 9) + pulseExtra) * (0.38 + intro * 0.62);
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = glow ? 28 : 16;
      ctx.beginPath();
      ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      // Concentric orbital rings around the core
      ctx.strokeStyle = hexRgb(n.color, glow ? 0.5 : 0.28);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(n.x, n.y, radius + 10 + Math.sin(t * 0.004 + n.pulse) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = hexRgb(n.color, glow ? 0.35 : 0.16);
      ctx.beginPath();
      ctx.arc(n.x, n.y, radius + 18 + Math.cos(t * 0.0025 + n.pulse) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = hexRgb(n.color, glow ? 0.22 : 0.1);
      ctx.beginPath();
      ctx.arc(n.x, n.y, radius + 28 + Math.sin(t * 0.0018 + n.pulse) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = "500 12px JetBrains Mono, monospace";
      ctx.fillStyle = glow ? "rgba(245,247,251,0.92)" : "rgba(226,232,240,0.52)";
      ctx.textAlign = "left";
      ctx.globalAlpha = intro;
      ctx.fillText(labels[n.id], n.x + 18, n.y - 14);
      ctx.globalAlpha = 1;
    });

    ctx.restore();

    if (exploreMode) {
      bullets.forEach((b) => {
        ctx.beginPath();
        ctx.fillStyle = "#8FAEFF";
        ctx.shadowColor = "#8FAEFF";
        ctx.shadowBlur = 10;
        ctx.arc(b.x, b.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      debris.forEach((d) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${d.alpha})`;
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      });
      asteroids.forEach(drawAsteroid);
      drawShip();
    }

    requestAnimationFrame(frame);
  }

  function renderPanel(id) {
    const p = copy[lang].panels[id];
    const trip = p.items ? Math.max(1.8, (p.items.length - 1) * 0.55 + 1.4) : 2.2;
    if (id === "journey") {
      panelBody.innerHTML = `
        <p class="kicker">${p.kicker}</p>
        <h2>${p.title}</h2>
        <p class="sub">${p.sub}</p>
        <div class="timeline" style="--tl-trip:${trip}s">
          <div class="timeline__rail">
            <span class="timeline__progress"></span>
            <span class="timeline__ship"><i class="fa-solid fa-rocket"></i><span class="timeline__flame"></span></span>
          </div>
          <div class="timeline__events">${p.items.map((it, i) => `
            <article class="tl-event stagger-item" style="animation-delay:${260 + i * 220}ms">
              <div class="tl-node"><span class="tl-node__ring"></span><i class="fa-solid ${it[3]}"></i></div>
              <div class="tl-card">
                <span class="tl-date">${it[0]}</span>
                <strong>${it[1]}</strong>
                <p>${it[2]}</p>
              </div>
            </article>`).join("")}</div>
        </div>`;
    } else if (id === "skills") {
      panelBody.innerHTML = `
        <p class="kicker">${p.kicker}</p>
        <h2>${p.title}</h2>
        <p class="sub">${p.sub}</p>
        <div class="skills">${p.items.map((it, i) => `
          <article class="skill stagger-item" style="animation-delay:${100 + i * 55}ms">
            <b>${String(i + 1).padStart(2, "0")}</b>
            <div><h3>${it[0]}</h3><p>${it[1]}</p></div>
          </article>`).join("")}</div>`;
    } else if (id === "leadership") {
      panelBody.innerHTML = `
        <p class="kicker">${p.kicker}</p>
        <h2>${p.title}</h2>
        <p class="sub">${p.sub}</p>
        <div class="cards">${p.items.map((it, i) => `
          <article class="card stagger-item" style="animation-delay:${100 + i * 60}ms"><h3>${it[0]}</h3><p>${it[1]}</p></article>`).join("")}</div>`;
    } else if (id === "projects") {
      panelBody.innerHTML = `
        <p class="kicker">${p.kicker}</p>
        <h2>${p.title}</h2>
        <p class="sub">${p.sub}</p>
        <div class="cards">${p.items.map((it, i) => `
          <a class="card stagger-item" style="animation-delay:${100 + i * 55}ms" href="${it[2]}" target="_blank" rel="noreferrer">
            <span>repo / live</span><h3>${it[0]}</h3><p>${it[1]}</p>
          </a>`).join("")}</div>`;
    } else {
      panelBody.innerHTML = `
        <p class="kicker">${p.kicker}</p>
        <h2>${p.title}</h2>
        <p class="sub">${p.sub}</p>
        <div class="contact">
          <a class="stagger-item" style="animation-delay:100ms" href="mailto:juanpereiracanada@gmail.com"><i class="fa-solid fa-envelope"></i> e-mail</a>
          <a class="stagger-item" style="animation-delay:160ms" href="https://github.com/DonJuanDev" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
          <a class="stagger-item" style="animation-delay:220ms" href="https://www.linkedin.com/in/donjuandev" target="_blank" rel="noreferrer"><i class="fa-brands fa-linkedin-in"></i> LinkedIn</a>
        </div>`;
    }
  }

  function aimCamera(core) {
    if (!core) {
      camera.tx = 0;
      camera.ty = 0;
      camera.targetScale = 1;
      return;
    }
    camera.tx = w * 0.62 - core.x;
    camera.ty = h * 0.48 - core.y;
    camera.targetScale = 2.35;
    camera.cx = core.x;
    camera.cy = core.y;
  }

  function easeOutCubic(p) {
    return 1 - Math.pow(1 - p, 3);
  }

  function animateTimelineRocket() {
    const progress = panelBody.querySelector(".timeline__progress");
    const shipEl = panelBody.querySelector(".timeline__ship");
    const timeline = panelBody.querySelector(".timeline");
    if (!progress || !shipEl || !timeline) return;

    const raw = getComputedStyle(timeline).getPropertyValue("--tl-trip").trim();
    const trip = parseFloat(raw) || 2.2;
    const duration = Math.max(1200, trip * 1000);
    const vertical = window.matchMedia("(max-width: 700px)").matches;

    progress.style.animation = "none";
    shipEl.style.animation = "none";
    progress.style.transformOrigin = vertical ? "top center" : "left center";
    progress.style.transform = vertical ? "scaleY(0)" : "scaleX(0)";
    if (vertical) {
      shipEl.style.left = "1px";
      shipEl.style.top = "0%";
    } else {
      shipEl.style.top = "1px";
      shipEl.style.left = "0%";
    }

    const start = performance.now();
    let done = false;
    function apply(e) {
      if (vertical) {
        progress.style.transform = `scaleY(${e})`;
        shipEl.style.top = `${e * 100}%`;
      } else {
        progress.style.transform = `scaleX(${e})`;
        shipEl.style.left = `${e * 100}%`;
      }
    }
    function tick(now) {
      if (active !== "journey" || done) return;
      const p = Math.min(1, (now - start) / duration);
      apply(easeOutCubic(p));
      if (p < 1) requestAnimationFrame(tick);
      else done = true;
    }
    requestAnimationFrame(tick);
    // Safety: always land at the end even if rAF is throttled
    setTimeout(() => {
      if (active === "journey") {
        done = true;
        apply(1);
      }
    }, duration + 80);
  }

  function animateStagger() {
    const items = [...panelBody.querySelectorAll(".stagger-item")];
    items.forEach((el, i) => {
      el.style.animation = "none";
      el.style.opacity = "0";
      el.style.transform = "translateY(18px) scale(0.96)";
      el.style.transition = "none";
      const delay = 90 + i * 60;
      setTimeout(() => {
        if (!panel.classList.contains("is-open")) return;
        el.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0) scale(1)";
      }, delay);
    });
    // Safety: never leave content invisible
    setTimeout(() => {
      items.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0) scale(1)";
      });
    }, 90 + items.length * 60 + 700);
  }

  function restartPanelMotion() {
    animateStagger();
    if (active === "journey") animateTimelineRocket();
  }

  function openSection(id) {
    if (id === "explore") {
      activateExplore();
      return;
    }
    if (exploreMode) exitExplore(false);
    active = id;
    clearTimeout(panelTimer);
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    identity.classList.add("is-dim");
    hint.classList.add("is-dim");
    document.body.classList.add("content-open");
    document.querySelectorAll(".nav__item").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.open === id);
    });
    const core = cores.find((c) => c.id === id);
    aimCamera(core);
    const delay = 420;
    panelTimer = setTimeout(() => {
      renderPanel(id);
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => requestAnimationFrame(restartPanelMotion));
    }, delay);
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  }

  function closeSection() {
    active = null;
    clearTimeout(panelTimer);
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    identity.classList.remove("is-dim");
    hint.classList.remove("is-dim");
    document.body.classList.remove("content-open");
    document.querySelectorAll(".nav__item").forEach((b) => b.classList.remove("is-active"));
    camera.tx = 0;
    camera.ty = 0;
    camera.targetScale = 1;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }

  function activateExplore() {
    if (exploreMode) return;
    closeSection();
    exploreMode = true;
    score = 0;
    asteroids = [];
    bullets = [];
    debris = [];
    spawnAcc = 0;
    ship.x = w * 0.5;
    ship.y = h * 0.58;
    ship.vx = 0;
    ship.vy = 0;
    ship.angle = 0;
    ship.lastShot = 0;
    exploreScoreEl.textContent = "0";
    identity.classList.add("is-dim");
    hint.classList.add("is-dim");
    document.body.classList.add("content-open", "explore-open");
    exploreHud.classList.add("is-active");
    exploreHud.setAttribute("aria-hidden", "false");
    exploreExit.classList.add("is-active");
    exploreExit.setAttribute("aria-hidden", "false");
  }

  function exitExplore(restoreUI = true) {
    if (!exploreMode) return;
    exploreMode = false;
    asteroids = [];
    bullets = [];
    debris = [];
    keysDown.clear();
    touchStick = null;
    touchFire = false;
    exploreHud.classList.remove("is-active");
    exploreHud.setAttribute("aria-hidden", "true");
    exploreExit.classList.remove("is-active");
    exploreExit.setAttribute("aria-hidden", "true");
    document.body.classList.remove("explore-open");
    if (restoreUI) {
      identity.classList.remove("is-dim");
      hint.classList.remove("is-dim");
      document.body.classList.remove("content-open");
    }
  }

  function applyLang() {
    const c = copy[lang];
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (c[el.dataset.i18n] != null) el.textContent = c[el.dataset.i18n];
    });
    document.querySelectorAll(".lang-toggle__item").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === lang);
    });
    document.querySelectorAll(".nav__item").forEach((b) => {
      b.textContent = c.labels[b.dataset.open];
    });
    if (active) renderPanel(active);
  }

  canvas.addEventListener("mousemove", (e) => {
    if (exploreMode) {
      canvas.style.cursor = "crosshair";
      return;
    }
    hover = nodeAt(e.clientX, e.clientY);
    canvas.style.cursor = hover ? "pointer" : "default";
  });
  canvas.addEventListener("click", (e) => {
    if (exploreMode) return;
    const n = nodeAt(e.clientX, e.clientY);
    if (n) openSection(n.id);
  });

  canvas.addEventListener("touchstart", (e) => {
    if (!exploreMode) return;
    const touch = e.changedTouches[0];
    if (touch.clientX < w * 0.55) {
      touchStick = { sx: touch.clientX, sy: touch.clientY, cx: touch.clientX, cy: touch.clientY, id: touch.identifier };
    } else {
      touchFire = true;
    }
  }, { passive: true });
  canvas.addEventListener("touchmove", (e) => {
    if (!exploreMode || !touchStick) return;
    for (const touch of e.changedTouches) {
      if (touch.identifier === touchStick.id) {
        touchStick.cx = touch.clientX;
        touchStick.cy = touch.clientY;
      }
    }
  }, { passive: true });
  canvas.addEventListener("touchend", (e) => {
    for (const touch of e.changedTouches) {
      if (touchStick && touch.identifier === touchStick.id) touchStick = null;
    }
    if (![...e.touches].length) touchFire = false;
  });

  document.querySelectorAll("[data-open]").forEach((b) => {
    b.addEventListener("click", () => openSection(b.dataset.open));
  });
  document.getElementById("panel-close").addEventListener("click", closeSection);
  document.querySelector("[data-home]").addEventListener("click", (e) => {
    e.preventDefault();
    exitExplore();
    closeSection();
  });
  exploreExit.addEventListener("click", () => exitExplore());
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      applyLang();
    });
  });

  window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", " ", "enter"].includes(key)) {
      keysDown.add(key);
      if (exploreMode && (key === " " || key === "enter")) e.preventDefault();
    }
    if (e.key === "Escape") {
      if (exploreMode) exitExplore();
      else closeSection();
    }
  });
  window.addEventListener("keyup", (e) => {
    keysDown.delete(e.key.toLowerCase());
  });

  window.addEventListener("resize", resize);
  applyLang();
  resize();
  requestAnimationFrame(() => {
    fitIdentity();
    requestAnimationFrame(fitIdentity);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitIdentity);
  const boot = location.hash.replace("#", "");
  if (boot === "explore") activateExplore();
  else if (copy.pt.labels[boot] && boot !== "explore") openSection(boot);
  requestAnimationFrame(frame);
})();
