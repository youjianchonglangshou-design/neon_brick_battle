(() => {
  function startPixiRenderer(attempt = 0) {
  const G = window.AirHockeyGame;
  const DOM = window.AirHockeyDOM;
  const PIXI = window.PIXI;

  if (!G || !DOM || !DOM.pixiStage) {
    return;
  }

  // v85: CDN 載入較慢或第一來源失敗時，等待備援來源。
  // PIXI 尚未就緒時等待 CDN 備援，不啟動其他 renderer。
  if (!PIXI) {
    if (attempt < 120) {
      window.setTimeout(() => startPixiRenderer(attempt + 1), 50);
      return;
    }
    G.rendererMode = "pixi-error";
    G.rendererQuality = "library-missing";
    document.body.classList.add("pixi-renderer-error");
    const wrap = DOM.rinkWrap;
    if (wrap && !wrap.querySelector(".pixi-error-notice")) {
      const notice = document.createElement("div");
      notice.className = "pixi-error-notice show";
      notice.innerHTML = `<strong>PIXI 載入失敗</strong><span>沒有其他 renderer 可切換。請確認網路後重新載入。</span><button type="button">重新載入</button>`;
      notice.querySelector("button")?.addEventListener("click", () => window.location.reload());
      wrap.appendChild(notice);
    }
    console.error("PixiJS failed to load; no alternate renderer is installed in v87.");
    return;
  }

  const {
    W,
    H,
    rail,
    goalWidth,
    paddleRadius,
    puckRadius,
  } = G;

  const rinkWrap = G.rinkWrap || DOM.rinkWrap;
  const pixiStage = G.pixiStage || DOM.pixiStage;

  const hex = (value, fallback = 0xffffff) => {
    if (typeof value === "number") return value;
    if (typeof value !== "string") return fallback;
    const clean = value.replace("#", "").trim();
    const parsed = Number.parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const rgb = (value) => {
    const n = hex(value);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  };

  const rgbaNum = (value, alpha = 1) => ({ color: hex(value), alpha });
  const cssRgba = (value, alpha = 1) => {
    const c = rgb(value);
    return `rgba(${c.r},${c.g},${c.b},${alpha})`;
  };
  const mixWithWhite = (value, amount = 0.45) => {
    const c = rgb(value);
    const r = Math.round(c.r + (255 - c.r) * amount);
    const g = Math.round(c.g + (255 - c.g) * amount);
    const b = Math.round(c.b + (255 - c.b) * amount);
    return `rgb(${r},${g},${b})`;
  };

  function arenaColor(side, key = "primary", fallback = side === "ai" ? "#ff476a" : "#38e8ff") {
    return G.getCharacterColor?.(side, key) || fallback;
  }

  function arenaHex(side, key = "primary", fallback = side === "ai" ? "#ff476a" : "#38e8ff") {
    return hex(arenaColor(side, key, fallback));
  }

  // v87: the renderer core is shared. Device-specific DPR, caps and visual
  // switches now live in independent profile/effect modules.
  const renderSystem = window.NeonRenderSystem;
  const renderProfiles = window.NeonRenderProfiles || {};
  const renderEffects = window.NeonRenderEffects || {};
  const mobilePixi = renderSystem?.detectMobileDevice?.(G) ?? Boolean(
    G.isMobileScreen || window.matchMedia?.("(pointer: coarse)")?.matches
  );
  const renderProfile = mobilePixi ? renderProfiles.mobile : renderProfiles.desktop;
  const effectProfile = mobilePixi ? renderEffects.mobile : renderEffects.desktop;

  if (!renderSystem?.createQualityManager || !renderProfile || !effectProfile) {
    G.rendererMode = "pixi-error";
    G.rendererQuality = "profile-missing";
    document.body.classList.add("pixi-renderer-error");
    console.error("PixiJS renderer v87 cannot start: render profile modules are missing.");
    return;
  }

  const qualityManager = renderSystem.createQualityManager({
    game: G,
    profile: renderProfile,
    effects: effectProfile,
  });
  const Q = qualityManager.settings;

  if (!pixiStage || !rinkWrap) {
    G.rendererMode = "pixi-error";
    G.rendererQuality = "stage-missing";
    document.body.classList.add("pixi-renderer-error");
    console.error("PixiJS renderer v87 cannot start: missing pixiStage or rinkWrap.");
    return;
  }

  let contextLost = false;
  let emergencyProfileActive = false;
  let renderFailureCount = 0;
  let renderResumeAt = 0;
  const disabledDrawSteps = new Set();

  function trimTransientEffects() {
    const limits = {
      particles: 80,
      sparks: 70,
      shockwaves: 5,
      powerBursts: 5,
      floatingTexts: 12,
      trail: 12,
      paddleGhosts: 8,
    };
    Object.entries(limits).forEach(([key, limit]) => {
      const list = G[key];
      if (Array.isArray(list) && list.length > limit) list.splice(0, list.length - limit);
    });
  }

  function activateEmergencyPixiProfile(error) {
    console.error("PixiJS render issue; keeping Pixi and switching to the emergency profile.", error);
    G.rendererMode = "pixi-recovering";
    emergencyProfileActive = true;
    qualityManager.activateEmergency();
    trimTransientEffects();
    renderResumeAt = performance.now() + 180;
  }

  function runDrawStep(name, fn) {
    if (disabledDrawSteps.has(name)) return;
    try {
      fn();
    } catch (error) {
      disabledDrawSteps.add(name);
      activateEmergencyPixiProfile(error);
      console.warn(`Pixi visual step disabled: ${name}`);
    }
  }

  function showPixiErrorNotice(message) {
    let notice = rinkWrap.querySelector(".pixi-error-notice");
    if (!notice) {
      notice = document.createElement("div");
      notice.className = "pixi-error-notice";
      notice.innerHTML = `<strong>PIXI 渲染暫停</strong><span></span><button type="button">重新載入</button>`;
      notice.querySelector("button")?.addEventListener("click", () => window.location.reload());
      rinkWrap.appendChild(notice);
    }
    const text = notice.querySelector("span");
    if (text) text.textContent = message;
    notice.classList.add("show");
  }

  let app;
  try {
    app = new PIXI.Application({
      width: W,
      height: H,
      backgroundAlpha: 0,
      antialias: Boolean(renderProfile.app?.antialias),
      resolution: 1,
      autoDensity: false,
      autoStart: false,
      powerPreference: renderProfile.app?.powerPreference || "default",
      preserveDrawingBuffer: false,
    });
  } catch (error) {
    G.rendererMode = "pixi-error";
    G.rendererQuality = "init-failed";
    document.body.classList.add("pixi-renderer-error");
    console.error("PixiJS renderer initialization failed; no alternate 2D renderer is installed.", error);
    showPixiErrorNotice("手機無法建立 WebGL 畫面，請關閉其他分頁後重新載入。");
    return;
  }

  try {
    const gl = app.renderer?.gl;
    if (gl) {
      qualityManager.registerGpuCapabilities({
        maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
        maxRenderbufferSize: gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
      });
    }
  } catch (error) {
    console.warn("Unable to read WebGL capability hints.", error);
  }

  const view = app.view;
  view.className = "pixi-canvas";
  view.setAttribute("aria-label", "霓虹破陣 WebGL 畫面");
  pixiStage.appendChild(view);
  rinkWrap?.classList.add("pixi-active");
  document.body.classList.remove("pixi-renderer-error");

  view.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    contextLost = true;
    activateEmergencyPixiProfile(new Error("WebGL context lost"));
    G.rendererMode = "pixi-recovering";
    G.rendererQuality = "RESTORING";
  }, false);

  view.addEventListener("webglcontextrestored", () => {
    contextLost = false;
    renderFailureCount = 0;
    disabledDrawSteps.clear();
    resizeRenderer();
    G.rendererMode = "pixi";
    G.rendererQuality = qualityManager.currentLabel;
  }, false);

  const root = new PIXI.Container();
  app.stage.addChild(root);

  const layers = {
    bg: new PIXI.Graphics(),
    field: new PIXI.Graphics(),
    brickGlow: new PIXI.Graphics(),
    bricks: new PIXI.Graphics(),
    pickups: new PIXI.Graphics(),
    spriteGlow: new PIXI.Container(),
    fx: new PIXI.Graphics(),
    actors: new PIXI.Graphics(),
    hud: new PIXI.Graphics(),
  };

  const brickSpriteLayer = new PIXI.Container();
  const gateSpriteLayer = new PIXI.Container();
  const actorSpriteLayer = new PIXI.Container();
  const goalSprites = [];
  const brickSprites = [];
  const paddleSprites = {};
  let puckSprite = null;
  let brickSpriteIndex = 0;


  layers.brickGlow.blendMode = PIXI.BLEND_MODES.ADD;
  layers.spriteGlow.blendMode = PIXI.BLEND_MODES.ADD;

  root.addChild(
    layers.bg,
    layers.field,
    gateSpriteLayer,
    layers.brickGlow,
    brickSpriteLayer,
    layers.bricks,
    layers.pickups,
    layers.spriteGlow,
    layers.fx,
    actorSpriteLayer,
    layers.actors,
    layers.hud
  );

  const textLayer = new PIXI.Container();
  root.addChild(textLayer);
  const textPool = [];
  let textIndex = 0;

  const glowTextures = new Map();
  const glowSprites = [];
  let glowIndex = 0;

  function makeGlowTexture(colorValue) {
    const key = String(colorValue);
    if (glowTextures.has(key)) return glowTextures.get(key);

    const size = 384;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const cx = c.getContext("2d");
    const { r, g, b } = rgb(colorValue);
    const grad = cx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(255,255,255,1)`);
    grad.addColorStop(0.10, `rgba(${r},${g},${b},.98)`);
    grad.addColorStop(0.28, `rgba(${r},${g},${b},.66)`);
    grad.addColorStop(0.52, `rgba(${r},${g},${b},.24)`);
    grad.addColorStop(0.78, `rgba(${r},${g},${b},.065)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    cx.fillStyle = grad;
    cx.fillRect(0, 0, size, size);

    const texture = PIXI.Texture.from(c);
    glowTextures.set(key, texture);
    return texture;
  }




  const bakedTextures = new Map();

  function makeTableTexture() {
    const key = `v18|table|${W}|${H}`;
    if (bakedTextures.has(key)) return bakedTextures.get(key);

    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const cx = c.getContext("2d");

    const bg = cx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#160b16");
    bg.addColorStop(0.18, "#17111d");
    bg.addColorStop(0.45, "#111925");
    bg.addColorStop(0.68, "#0a1622");
    bg.addColorStop(1, "#061822");
    cx.fillStyle = bg;
    cx.fillRect(0, 0, W, H);

    const vignette = cx.createRadialGradient(W * 0.5, H * 0.48, 60, W * 0.5, H * 0.48, H * 0.86);
    vignette.addColorStop(0, "rgba(255,255,255,0.026)");
    vignette.addColorStop(0.54, "rgba(255,255,255,0)");
    vignette.addColorStop(1, "rgba(0,0,0,0.52)");
    cx.fillStyle = vignette;
    cx.fillRect(0, 0, W, H);

    const centerFog = cx.createRadialGradient(W * 0.5, H * 0.50, 40, W * 0.5, H * 0.50, 360);
    centerFog.addColorStop(0, "rgba(56,232,255,0.060)");
    centerFog.addColorStop(0.34, "rgba(56,232,255,0.028)");
    centerFog.addColorStop(1, "rgba(56,232,255,0)");
    cx.fillStyle = centerFog;
    cx.fillRect(0, 0, W, H);

    const topGlow = cx.createLinearGradient(0, rail, 0, rail + 160);
    topGlow.addColorStop(0, "rgba(255,71,106,0.12)");
    topGlow.addColorStop(1, "rgba(255,71,106,0)");
    cx.fillStyle = topGlow;
    cx.fillRect(rail, rail, W - rail * 2, 180);

    const bottomGlow = cx.createLinearGradient(0, H - rail - 170, 0, H - rail);
    bottomGlow.addColorStop(0, "rgba(56,232,255,0)");
    bottomGlow.addColorStop(1, "rgba(56,232,255,0.13)");
    cx.fillStyle = bottomGlow;
    cx.fillRect(rail, H - rail - 180, W - rail * 2, 180);

    cx.fillStyle = "rgba(255,255,255,0.036)";
    for (let y = rail + 20; y < H - rail; y += 54) {
      for (let x = rail + 22; x < W - rail; x += 54) {
        cx.beginPath();
        cx.arc(x, y, 2.4, 0, Math.PI * 2);
        cx.fill();
      }
    }

    cx.strokeStyle = "rgba(56,232,255,0.035)";
    cx.lineWidth = 1;
    for (let y = rail + 18; y < H - rail; y += 108) {
      cx.beginPath();
      cx.moveTo(rail + 20, y);
      cx.lineTo(W - rail - 20, y);
      cx.stroke();
    }

    const texture = PIXI.Texture.from(c);
    texture.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
    bakedTextures.set(key, texture);
    return texture;
  }

  function makeScanTexture() {
    const key = "v18|scan";
    if (bakedTextures.has(key)) return bakedTextures.get(key);

    const h = 250;
    const c = document.createElement("canvas");
    c.width = 8;
    c.height = h;
    const cx = c.getContext("2d");
    const grad = cx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(56,232,255,0)");
    grad.addColorStop(0.16, "rgba(56,232,255,0.03)");
    grad.addColorStop(0.5, "rgba(56,232,255,0.20)");
    grad.addColorStop(0.84, "rgba(56,232,255,0.03)");
    grad.addColorStop(1, "rgba(56,232,255,0)");
    cx.fillStyle = grad;
    cx.fillRect(0, 0, c.width, h);

    const texture = PIXI.Texture.from(c);
    texture.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
    bakedTextures.set(key, texture);
    return texture;
  }

  let tableSprite = null;
  let scanSprite = null;

  function canvasRoundRectPath(cx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    cx.beginPath();
    cx.moveTo(x + radius, y);
    cx.lineTo(x + w - radius, y);
    cx.quadraticCurveTo(x + w, y, x + w, y + radius);
    cx.lineTo(x + w, y + h - radius);
    cx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    cx.lineTo(x + radius, y + h);
    cx.quadraticCurveTo(x, y + h, x, y + h - radius);
    cx.lineTo(x, y + radius);
    cx.quadraticCurveTo(x, y, x + radius, y);
    cx.closePath();
  }

  const GOAL_TEX_PAD_X = 58;
  const GOAL_TEX_PAD_Y = 34;
  const GOAL_BODY_H = 15;

  function getGoalBounds(centerX = W / 2) {
    const snappedCenterX = Math.round(centerX);
    const width = Math.round(goalWidth);
    const left = Math.round(snappedCenterX - width / 2);
    return { centerX: snappedCenterX, width, left, right: left + width };
  }

  const goalTextures = new Map();
  function makeGoalTexture(colorValue) {
    const key = `v18|goal|${colorValue}|${goalWidth}`;
    if (goalTextures.has(key)) return goalTextures.get(key);

    const padX = GOAL_TEX_PAD_X;
    const padY = GOAL_TEX_PAD_Y;
    const bodyW = Math.ceil(goalWidth);
    const bodyH = GOAL_BODY_H;
    const c = document.createElement("canvas");
    c.width = bodyW + padX * 2;
    c.height = bodyH + padY * 2;
    const cx = c.getContext("2d");

    const { r, g, b } = rgb(colorValue);
    const x = padX;
    const y = padY;

    cx.save();
    cx.shadowColor = `rgba(${r},${g},${b},0.98)`;
    cx.shadowBlur = 42;
    cx.strokeStyle = `rgba(${r},${g},${b},0.92)`;
    cx.lineWidth = 16;
    cx.lineCap = "round";
    cx.beginPath();
    cx.moveTo(x, y + bodyH / 2);
    cx.lineTo(x + bodyW, y + bodyH / 2);
    cx.stroke();
    cx.restore();

    cx.save();
    cx.shadowColor = `rgba(${r},${g},${b},0.82)`;
    cx.shadowBlur = 22;
    cx.strokeStyle = `rgba(${r},${g},${b},0.98)`;
    cx.lineWidth = 8;
    cx.lineCap = "round";
    cx.beginPath();
    cx.moveTo(x, y + bodyH / 2);
    cx.lineTo(x + bodyW, y + bodyH / 2);
    cx.stroke();
    cx.restore();

    const body = cx.createLinearGradient(0, y, 0, y + bodyH);
    body.addColorStop(0, `rgba(255,255,255,0.55)`);
    body.addColorStop(0.34, `rgba(${r},${g},${b},1)`);
    body.addColorStop(0.74, `rgba(${r},${g},${b},0.95)`);
    body.addColorStop(1, `rgba(${Math.max(0,r-50)},${Math.max(0,g-50)},${Math.max(0,b-50)},0.92)`);
    cx.fillStyle = body;
    cx.beginPath();
    const rr = 4;
    cx.moveTo(x + rr, y);
    cx.lineTo(x + bodyW - rr, y);
    cx.quadraticCurveTo(x + bodyW, y, x + bodyW, y + rr);
    cx.lineTo(x + bodyW, y + bodyH - rr);
    cx.quadraticCurveTo(x + bodyW, y + bodyH, x + bodyW - rr, y + bodyH);
    cx.lineTo(x + rr, y + bodyH);
    cx.quadraticCurveTo(x, y + bodyH, x, y + bodyH - rr);
    cx.lineTo(x, y + rr);
    cx.quadraticCurveTo(x, y, x + rr, y);
    cx.closePath();
    cx.fill();

    cx.fillStyle = "rgba(255,255,255,0.40)";
    cx.fillRect(x + 8, y + 2, bodyW - 16, Math.max(2, bodyH * 0.25));
    cx.strokeStyle = "rgba(255,255,255,0.44)";
    cx.lineWidth = 1.4;
    cx.strokeRect(x + 1, y + 1, bodyW - 2, bodyH - 2);

    const texture = PIXI.Texture.from(c);
    texture.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
    goalTextures.set(key, texture);
    return texture;
  }

  const actorTextures = new Map();

  function makePaddleTexture(colorValue, radiusKey = 1) {
    const key = `v18|paddle|${colorValue}|${radiusKey}`;
    if (actorTextures.has(key)) return actorTextures.get(key);

    const size = 260;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const cx = c.getContext("2d");
    const { r, g, b } = rgb(colorValue);
    const center = size / 2;

    let grad = cx.createRadialGradient(center, center, 0, center, center, center * 0.50);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.20, `rgba(${r},${g},${b},0.98)`);
    grad.addColorStop(0.58, `rgba(${r},${g},${b},0.78)`);
    grad.addColorStop(1, "rgba(0,0,0,0.62)");
    cx.fillStyle = grad;
    cx.beginPath();
    cx.arc(center, center, center * 0.50, 0, Math.PI * 2);
    cx.fill();

    grad = cx.createRadialGradient(center, center, center * 0.12, center, center, center * 0.90);
    grad.addColorStop(0, `rgba(${r},${g},${b},0.30)`);
    grad.addColorStop(0.42, `rgba(${r},${g},${b},0.20)`);
    grad.addColorStop(0.75, `rgba(${r},${g},${b},0.06)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    cx.globalCompositeOperation = "lighter";
    cx.fillStyle = grad;
    cx.beginPath();
    cx.arc(center, center, center * 0.90, 0, Math.PI * 2);
    cx.fill();
    cx.globalCompositeOperation = "source-over";

    cx.lineWidth = 7;
    cx.strokeStyle = "rgba(255,255,255,0.72)";
    cx.beginPath();
    cx.arc(center, center, center * 0.39, 0, Math.PI * 2);
    cx.stroke();

    cx.lineWidth = 4;
    cx.strokeStyle = `rgba(${r},${g},${b},0.82)`;
    cx.beginPath();
    cx.arc(center, center, center * 0.52, 0, Math.PI * 2);
    cx.stroke();

    cx.lineWidth = 2;
    cx.strokeStyle = "rgba(255,255,255,0.38)";
    cx.beginPath();
    cx.arc(center, center, center * 0.62, 0, Math.PI * 2);
    cx.stroke();

    const highlight = cx.createRadialGradient(center - 22, center - 24, 0, center - 22, center - 24, 62);
    highlight.addColorStop(0, "rgba(255,255,255,0.38)");
    highlight.addColorStop(1, "rgba(255,255,255,0)");
    cx.fillStyle = highlight;
    cx.beginPath();
    cx.arc(center - 22, center - 24, 62, 0, Math.PI * 2);
    cx.fill();

    const texture = PIXI.Texture.from(c);
    texture.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
    actorTextures.set(key, texture);
    return texture;
  }

  function makePuckTexture(colorValue) {
    const key = `v18|puck|${colorValue}`;
    if (actorTextures.has(key)) return actorTextures.get(key);

    const size = 220;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const cx = c.getContext("2d");
    const { r, g, b } = rgb(colorValue);
    const center = size / 2;

    let grad = cx.createRadialGradient(center, center, 0, center, center, center * 0.78);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.24, `rgba(${r},${g},${b},1)`);
    grad.addColorStop(0.58, `rgba(${r},${g},${b},0.34)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    cx.fillStyle = grad;
    cx.fillRect(0, 0, size, size);

    cx.fillStyle = "rgba(255,255,255,0.96)";
    cx.beginPath();
    cx.arc(center, center, center * 0.31, 0, Math.PI * 2);
    cx.fill();

    cx.fillStyle = `rgba(${r},${g},${b},0.92)`;
    cx.beginPath();
    cx.arc(center, center, center * 0.23, 0, Math.PI * 2);
    cx.fill();

    cx.lineWidth = 5;
    cx.strokeStyle = "rgba(255,255,255,0.76)";
    cx.beginPath();
    cx.arc(center, center, center * 0.28, 0, Math.PI * 2);
    cx.stroke();

    const texture = PIXI.Texture.from(c);
    texture.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
    actorTextures.set(key, texture);
    return texture;
  }

  const brickTextures = new Map();
  function makeBrickTexture(colorValue) {

    const key = `v18|brick|${colorValue}|${Math.round(G.BRICK_W)}|${Math.round(G.BRICK_H)}`;
    if (brickTextures.has(key)) return brickTextures.get(key);

    // High-resolution baked texture. The old Canvas version looked good because
    // shadowBlur, bevel, body fill and gloss were stacked per brick. Here we bake
    // the same language once, then PixiJS reuses it as a GPU texture.
    const scale = 4;
    const bw = Math.ceil(G.BRICK_W);
    const bh = Math.ceil(G.BRICK_H);
    const pad = 34;
    const sizeW = (bw + pad * 2) * scale;
    const sizeH = (bh + pad * 2) * scale;
    const c = document.createElement("canvas");
    c.width = sizeW;
    c.height = sizeH;
    const cx = c.getContext("2d");
    cx.scale(scale, scale);

    const baseColor = colorValue || "#38e8ff";
    const core = mixWithWhite(baseColor, 0.48);
    const edge = baseColor;
    const dark = cssRgba(baseColor, 0.24);
    const glow = cssRgba(baseColor, 0.86);
    const x = pad;
    const y = pad;
    const r = Math.max(4, G.BRICK_RADIUS);

    // Outer bloom layers. Stronger and tighter than v15, so the bricks read as
    // solid neon objects instead of grey hollow capsules.
    cx.save();
    cx.shadowColor = core;
    cx.shadowBlur = 34;
    cx.fillStyle = glow;
    canvasRoundRectPath(cx, x + 1, y + 1, bw - 2, bh - 2, r);
    cx.fill();
    cx.shadowBlur = 18;
    cx.globalAlpha = 0.9;
    canvasRoundRectPath(cx, x - 1.0, y - 1.0, bw + 2.0, bh + 2.0, r + 1);
    cx.fill();
    cx.restore();

    // Dark cradle outside the body keeps individual blocks separated, but thinner
    // than v15 so it does not dominate the sprite.
    cx.fillStyle = "rgba(1,5,14,.66)";
    canvasRoundRectPath(cx, x - 0.8, y - 0.8, bw + 1.6, bh + 1.6, r + 1.2);
    cx.fill();

    // Solid neon body.
    const body = cx.createLinearGradient(x, y, x + bw, y + bh);
    body.addColorStop(0, edge);
    body.addColorStop(0.20, core);
    body.addColorStop(0.46, "rgba(255,255,255,1)");
    body.addColorStop(0.62, core);
    body.addColorStop(1, edge);
    cx.fillStyle = body;
    canvasRoundRectPath(cx, x, y, bw, bh, r);
    cx.fill();

    // Inner saturation and body depth.
    const inner = cx.createLinearGradient(x, y + bh, x + bw, y);
    inner.addColorStop(0, "rgba(0,0,0,.14)");
    inner.addColorStop(0.36, "rgba(255,255,255,.18)");
    inner.addColorStop(1, "rgba(255,255,255,.05)");
    cx.globalCompositeOperation = "source-atop";
    cx.fillStyle = inner;
    canvasRoundRectPath(cx, x + 1.2, y + 1.2, bw - 2.4, bh - 2.4, Math.max(3, r - 2));
    cx.fill();
    cx.globalCompositeOperation = "source-over";

    // Gloss strip like the original neon pill.
    const gloss = cx.createLinearGradient(x, y, x, y + bh * 0.6);
    gloss.addColorStop(0, "rgba(255,255,255,.92)");
    gloss.addColorStop(0.48, "rgba(255,255,255,.42)");
    gloss.addColorStop(1, "rgba(255,255,255,0)");
    cx.fillStyle = gloss;
    canvasRoundRectPath(cx, x + 2.3, y + 1.5, bw - 4.6, Math.max(5.8, bh * 0.39), Math.max(2, r - 3));
    cx.fill();

    const glint = cx.createLinearGradient(x, y, x + bw, y);
    glint.addColorStop(0, "rgba(255,255,255,0)");
    glint.addColorStop(0.45, "rgba(255,255,255,0.62)");
    glint.addColorStop(0.56, "rgba(255,255,255,0.22)");
    glint.addColorStop(1, "rgba(255,255,255,0)");
    cx.fillStyle = glint;
    canvasRoundRectPath(cx, x + bw * 0.24, y + 1.8, bw * 0.34, Math.max(4.5, bh * 0.30), Math.max(2, r - 4));
    cx.fill();

    // Crisp inner/outer strokes. These prevent the neon body from becoming muddy.
    cx.strokeStyle = "rgba(255,255,255,.86)";
    cx.lineWidth = 1.1;
    canvasRoundRectPath(cx, x + 1.4, y + 1.4, bw - 2.8, bh - 2.8, Math.max(2, r - 2));
    cx.stroke();
    cx.strokeStyle = cssRgba(baseColor, .78);
    cx.lineWidth = 0.95;
    canvasRoundRectPath(cx, x + 3.0, y + 3.0, bw - 6.0, bh - 6.0, Math.max(2, r - 3));
    cx.stroke();
    cx.strokeStyle = "rgba(0,8,18,.72)";
    cx.lineWidth = 1.6;
    canvasRoundRectPath(cx, x + 0.2, y + 0.2, bw - 0.4, bh - 0.4, r);
    cx.stroke();

    const texture = PIXI.Texture.from(c);
    texture.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
    brickTextures.set(key, texture);
    return texture;
  }

  function beginBrickFrame() {
    brickSpriteIndex = 0;
  }

  function drawBrickSprite(brick, colorValue, alpha = 1) {
    const pad = 34;
    let sprite = brickSprites[brickSpriteIndex];
    if (!sprite) {
      sprite = new PIXI.Sprite(makeBrickTexture(colorValue));
      brickSprites.push(sprite);
      brickSpriteLayer.addChild(sprite);
    } else {
      sprite.texture = makeBrickTexture(colorValue);
    }
    sprite.visible = true;
    sprite.position.set(brick.x - pad, brick.y - pad);
    sprite.width = brick.w + pad * 2;
    sprite.height = brick.h + pad * 2;
    sprite.alpha = alpha;
    brickSpriteIndex++;
  }

  function drawGoalSprite(x, y, colorValue, top) {
    const { left } = getGoalBounds(x);
    const padX = GOAL_TEX_PAD_X;
    const padY = GOAL_TEX_PAD_Y;
    let sprite = goalSprites[top ? 0 : 1];
    if (!sprite) {
      sprite = new PIXI.Sprite(makeGoalTexture(colorValue));
      goalSprites[top ? 0 : 1] = sprite;
      gateSpriteLayer.addChild(sprite);
    } else {
      sprite.texture = makeGoalTexture(colorValue);
    }
    sprite.visible = true;
    sprite.x = left - padX;
    sprite.y = Math.round(y - GOAL_BODY_H / 2 - padY);
    sprite.alpha = 1;
  }

  function endBrickFrame() {
    for (let i = brickSpriteIndex; i < brickSprites.length; i++) brickSprites[i].visible = false;
  }

  function beginGlowFrame() {
    glowIndex = 0;
  }

  function drawGlowSprite(x, y, radius, colorValue, alpha = 1, scaleMul = 1) {
    let sprite = glowSprites[glowIndex];
    if (!sprite) {
      sprite = new PIXI.Sprite(makeGlowTexture(colorValue));
      sprite.anchor.set(0.5);
      glowSprites.push(sprite);
      layers.spriteGlow.addChild(sprite);
    } else {
      sprite.texture = makeGlowTexture(colorValue);
    }

    const size = radius * 2 * scaleMul;
    sprite.visible = true;
    sprite.position.set(x, y);
    sprite.width = size;
    sprite.height = size;
    sprite.alpha = alpha;
    glowIndex++;
    return sprite;
  }

  function endGlowFrame() {
    for (let i = glowIndex; i < glowSprites.length; i++) glowSprites[i].visible = false;
  }

  const textStyleCache = new Map();
  function styleKey(size, fill, weight = 900, align = "center") {
    return `${size}|${fill}|${weight}|${align}`;
  }

  function getTextStyle(size, fill = "#ffffff", weight = 900, align = "center") {
    const key = styleKey(size, fill, weight, align);
    if (!textStyleCache.has(key)) {
      textStyleCache.set(key, new PIXI.TextStyle({
        fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        fontSize: size,
        fontWeight: String(weight),
        fill,
        align,
      }));
    }
    return textStyleCache.get(key);
  }

  function beginTextFrame() {
    textIndex = 0;
  }

  function drawText(value, x, y, size = 20, fill = "#ffffff", weight = 900, anchor = 0.5) {
    let t = textPool[textIndex];
    if (!t) {
      t = new PIXI.Text("", getTextStyle(size, fill, weight));
      textPool.push(t);
      textLayer.addChild(t);
    }

    t.visible = true;
    t.text = String(value);
    t.style = getTextStyle(size, fill, weight);
    t.anchor.set(anchor);
    t.position.set(x, y);
    t.alpha = 1;
    textIndex++;
    return t;
  }

  function endTextFrame() {
    for (let i = textIndex; i < textPool.length; i++) textPool[i].visible = false;
  }

  function clearLayers() {
    for (const layer of Object.values(layers)) {
      if (typeof layer.clear === "function") layer.clear();
    }
    beginTextFrame();
    beginGlowFrame();
    beginBrickFrame();
  }

  function drawSoftCircle(g, x, y, r, color, alpha = 1, rings = 3) {
    // Use a pre-rendered radial texture instead of hard stacked rings.
    // This restores the original soft neon feel while staying GPU-friendly.
    drawGlowSprite(x, y, r, color, alpha * 0.86, 3.25);
    drawGlowSprite(x, y, r, color, alpha * 0.34, 5.2);
    const c = hex(color);
    g.beginFill(c, alpha);
    g.drawCircle(x, y, r);
    g.endFill();
  }

  function drawSoftRoundRect(g, x, y, w, h, r, color, alpha = 1, rings = 2) {
    const c = hex(color);
    for (let i = rings; i >= 1; i--) {
      const pad = i * (4.4);
      g.beginFill(c, alpha * (0.165) * (i / rings));
      g.drawRoundedRect(x - pad, y - pad, w + pad * 2, h + pad * 2, r + pad);
      g.endFill();
    }
    g.beginFill(c, alpha);
    g.drawRoundedRect(x, y, w, h, r);
    g.endFill();
  }

  function drawBackground() {
    const g = layers.bg;
    if (!tableSprite) {
      tableSprite = new PIXI.Sprite(makeTableTexture());
      tableSprite.width = W;
      tableSprite.height = H;
      layers.bg.addChild(tableSprite);
    }
    tableSprite.visible = true;

    const aiMain = arenaHex("ai", "primary", "#ff476a");
    const aiSub = arenaHex("ai", "secondary", "#ff90a5");
    const playerMain = arenaHex("player", "primary", "#38e8ff");
    const playerSub = arenaHex("player", "secondary", "#89f7ff");

    // v40: character-color territory wash. Keep it transparent so bricks remain visible.
    g.beginFill(0x000000, 0.07);
    g.drawRect(0, 0, W, H);
    g.endFill();

    g.beginFill(aiMain, 0.108);
    g.drawRect(rail, rail, W - rail * 2, G.centerY - rail);
    g.endFill();
    g.beginFill(aiSub, 0.038);
    g.drawRect(rail + 12, rail + 16, W - rail * 2 - 24, Math.max(0, G.centerY - rail - 34));
    g.endFill();

    g.beginFill(playerMain, 0.112);
    g.drawRect(rail, G.centerY, W - rail * 2, H - rail - G.centerY);
    g.endFill();
    g.beginFill(playerSub, 0.040);
    g.drawRect(rail + 12, G.centerY + 18, W - rail * 2 - 24, Math.max(0, H - rail - G.centerY - 36));
    g.endFill();

    // goal-side glow patches follow the selected roles.
    g.beginFill(aiMain, 0.060);
    g.drawRect(rail, rail, W - rail * 2, 160);
    g.endFill();
    g.beginFill(playerMain, 0.064);
    g.drawRect(rail, H - rail - 160, W - rail * 2, 160);
    g.endFill();

    if (Q.scanBand) {
      if (!scanSprite) {
        scanSprite = new PIXI.Sprite(makeScanTexture());
        scanSprite.width = W - rail * 2;
        layers.bg.addChild(scanSprite);
      }
      const scanY = (performance.now() / 18) % H;
      scanSprite.visible = true;
      scanSprite.x = rail;
      scanSprite.y = scanY - scanSprite.height / 2;
      scanSprite.alpha = 0.92;
    }

    // subtle hairline scan texture uses a mixed neutral so it does not fight role colors.
    g.lineStyle(1, 0xffffff, 0.022);
    for (let y = rail + 12; y < H - rail; y += 31) {
      g.moveTo(rail + 4, y + 0.5);
      g.lineTo(W - rail - 4, y + 0.5);
    }
  }

  function drawLines() {
    const g = layers.field;
    const aiMain = arenaHex("ai", "primary", "#ff476a");
    const playerMain = arenaHex("player", "primary", "#38e8ff");
    const aiSub = arenaHex("ai", "secondary", "#ff90a5");
    const playerSub = arenaHex("player", "secondary", "#89f7ff");

    // whole-table glass frame
    g.lineStyle(12, 0xffffff, 0.045);
    g.drawRect(rail - 2, rail - 2, W - rail * 2 + 4, H - rail * 2 + 4);
    g.lineStyle(4.5, 0xffffff, 0.24);
    g.drawRect(rail, rail, W - rail * 2, H - rail * 2);

    // character-colored territory frames.
    g.lineStyle(6.5, aiMain, 0.45);
    g.drawRect(rail + 1.5, rail + 1.5, W - rail * 2 - 3, G.centerY - rail - 2.5);
    g.lineStyle(6.5, playerMain, 0.48);
    g.drawRect(rail + 1.5, G.centerY + 1.5, W - rail * 2 - 3, H - rail - G.centerY - 3);
    g.lineStyle(2, aiSub, 0.38);
    g.drawRect(rail + 8, rail + 8, W - rail * 2 - 16, G.centerY - rail - 16);
    g.lineStyle(2, playerSub, 0.40);
    g.drawRect(rail + 8, G.centerY + 8, W - rail * 2 - 16, H - rail - G.centerY - 16);

    // center border: two adjacent role-colored energy lines plus white core.
    g.lineStyle(26, aiMain, 0.075);
    g.moveTo(rail, G.centerY - 4);
    g.lineTo(W - rail, G.centerY - 4);
    g.lineStyle(26, playerMain, 0.075);
    g.moveTo(rail, G.centerY + 4);
    g.lineTo(W - rail, G.centerY + 4);

    g.lineStyle(8.5, aiMain, 0.50);
    g.moveTo(rail, G.centerY - 3.5);
    g.lineTo(W - rail, G.centerY - 3.5);
    g.lineStyle(8.5, playerMain, 0.54);
    g.moveTo(rail, G.centerY + 3.5);
    g.lineTo(W - rail, G.centerY + 3.5);
    g.lineStyle(2.6, 0xffffff, 0.58);
    g.moveTo(rail, G.centerY);
    g.lineTo(W - rail, G.centerY);

    // center circle becomes two territory semicircles.
    g.lineStyle(13, aiMain, 0.070);
    g.arc(W / 2, G.centerY, 145, Math.PI, Math.PI * 2);
    g.lineStyle(13, playerMain, 0.075);
    g.arc(W / 2, G.centerY, 145, 0, Math.PI);
    g.lineStyle(5.5, aiMain, 0.28);
    g.arc(W / 2, G.centerY, 145, Math.PI, Math.PI * 2);
    g.lineStyle(5.5, playerMain, 0.30);
    g.arc(W / 2, G.centerY, 145, 0, Math.PI);
    g.lineStyle(2.4, 0xffffff, 0.32);
    g.drawCircle(W / 2, G.centerY, 145);

    const goal = getGoalBounds(W / 2);
    drawGoal(g, goal.centerX, rail, aiMain, true);
    drawGoal(g, goal.centerX, H - rail, playerMain, false);
  }

  function drawGoal(g, x, y, color, top) {
    const c = hex(color);
    const socketY = top ? 0 : H - rail;
    const goal = getGoalBounds(x);

    // recessed slot behind the goal, like the original version.
    g.beginFill(0x000000, 0.42);
    g.drawRect(goal.left, socketY, goal.width, rail);
    g.endFill();

    // thin support frame around the slot.
    g.lineStyle(1.3, 0xffffff, 0.18);
    g.drawRect(goal.left - 7, socketY + 2, goal.width + 14, rail - 4);
    g.lineStyle(1.4, c, 0.28);
    g.drawRect(goal.left - 3, socketY + 4, goal.width + 6, rail - 8);

    drawGoalSprite(x, y, color, top);

    // subtle hot core line and tiny specular line to mimic the original canvas gate.
    g.lineStyle(2.4, 0xffffff, 0.28);
    g.moveTo(goal.left + 8, y - 2);
    g.lineTo(goal.right - 8, y - 2);
    g.lineStyle(1.8, c, 0.95);
    g.moveTo(goal.left, y);
    g.lineTo(goal.right, y);

    drawGoalRageMeter(g, goal, x, y, top);
  }

  function drawGoalRageMeter(g, goal, x, y, top) {
    const side = G.getGoalRageSide?.(top) || (top ? "ai" : "player");
    const meter = G.rage?.[side];
    if (!meter) return;

    const ratio = G.getRageRatio?.(side) ?? 0;
    const fire = G.clamp((meter.fireTimer || 0) / 60, 0, 1);
    const now = performance.now();
    const nearReady = ratio >= 0.8 || meter.ready;
    const highReady = ratio >= 0.9 || meter.ready;
    const pulseSpeed = meter.ready ? 0.032 : highReady ? 0.03 : nearReady ? 0.018 : 0.012;
    const pulse = 0.5 + Math.sin(now * pulseSpeed) * 0.5;
    const colorValue = G.getRageUiColor?.(side) || (side === "player" ? "#38e8ff" : "#ff476a");
    const c = hex(colorValue);
    const barW = goal.width;
    const barH = meter.ready ? 18 + pulse * 4 : nearReady ? 15 + pulse * 2 : 12;
    const barY = top ? y - 32 : y + 20;
    const filled = barW * ratio;

    g.beginFill(0xffffff, 0.08);
    g.drawRoundedRect(goal.left, barY, barW, barH, 999);
    g.endFill();

    g.lineStyle(meter.ready ? 4.6 + pulse * 1.6 : 2.5, nearReady ? c : 0xffffff, nearReady ? 0.58 + pulse * 0.32 : 0.22);
    g.drawRoundedRect(goal.left, barY, barW, barH, 999);

    if (filled > 0.5) {
      g.beginFill(c, nearReady ? 0.82 + pulse * 0.12 : 0.70);
      g.drawRoundedRect(goal.left + 3, barY + 3, Math.max(0, filled - 6), Math.max(3, barH - 6), 999);
      g.endFill();

      const shineX = goal.left + ((now * (highReady ? 0.32 : 0.18)) % Math.max(1, filled));
      g.lineStyle(2.1, 0xffffff, 0.64);
      g.moveTo(Math.max(goal.left + 7, shineX - 26), barY + barH * 0.36);
      g.lineTo(Math.min(goal.left + filled - 7, shineX + 26), barY + barH * 0.36);
    }

    if (meter.ready) {
      const t = drawText("ULT READY", x, y + (top ? 48 : -48), 23, "#ffffff", 900);
      t.alpha = 0.76 + pulse * 0.24;
    }

    if (fire > 0) {
      const gap = 34 + (1 - fire) * 54;
      g.lineStyle(18 * fire, 0xfff5be, 0.74 * fire);
      g.moveTo(x - gap, y);
      g.lineTo(x - 10, y);
      g.moveTo(x + gap, y);
      g.lineTo(x + 10, y);
    }
  }

  function drawRageBeams() {
    const beams = G.rageBeams || [];
    if (!beams.length) return;

    const g = layers.fx;
    for (const beam of beams) {
      const alpha = G.clamp(beam.life / beam.maxLife, 0, 1);
      const wave = Math.sin(performance.now() * 0.045 + beam.wobble) * 18 * alpha;
      const midX = (beam.x1 + beam.x2) / 2 + wave;
      const midY = (beam.y1 + beam.y2) / 2 + Math.cos(beam.wobble) * 16 * alpha;
      const color = hex(beam.color);

      g.lineStyle(beam.width * (1.6 + alpha), color, alpha * 0.82);
      g.moveTo(beam.x1, beam.y1);
      g.quadraticCurveTo(midX, midY, beam.x2, beam.y2);

      g.lineStyle(Math.max(2, beam.width * 0.34), 0xffffff, alpha * 0.92);
      g.moveTo(beam.x1, beam.y1);
      g.quadraticCurveTo(midX, midY, beam.x2, beam.y2);
    }
  }

  function drawBrickWalls() {
    drawBrickWall(G.topBricks);
    drawBrickWall(G.bottomBricks);
  }

  function drawBrickWall(bricks) {
    const g = layers.bricks;
    const glow = layers.brickGlow;
    const now = performance.now();

    for (const brick of bricks) {
      if (!brick.alive) continue;

      const colorString = brick.color || "#38e8ff";
      const color = hex(colorString);
      const pulse = 0.78 + Math.sin(now * 0.006 + brick.col * 0.55 + brick.row * 1.1) * 0.14;

      // Dark gasket + aura must be BELOW the texture. In v14 this was accidentally
      // drawn on the overlay layer, which covered the brick body and made bricks look hollow.
      glow.beginFill(0x030a14, 0.40);
      glow.drawRoundedRect(brick.x - 0.4, brick.y - 0.4, brick.w + 0.8, brick.h + 0.8, G.BRICK_RADIUS + 1);
      glow.endFill();
      glow.beginFill(color, 0.21 * pulse);
      glow.drawRoundedRect(brick.x - 8.5, brick.y - 7, brick.w + 17, brick.h + 14, G.BRICK_RADIUS + 7);
      glow.endFill();
      glow.beginFill(color, 0.115 * pulse);
      glow.drawRoundedRect(brick.x - 16, brick.y - 12, brick.w + 32, brick.h + 24, G.BRICK_RADIUS + 12);
      glow.endFill();

      drawBrickSprite(brick, colorString, 1.0);

      if (brick.goldEdge) drawGoldBrickMarker(brick);
      if (brick.virusOwner) drawVirusBrickMarker(brick);
      if (brick.powerType) drawPowerBrickMarker(brick);
    }
  }

  function drawGoldBrickMarker(brick) {
    const g = layers.bricks;
    const glow = layers.brickGlow;
    const c = 0xffd85a;
    const x = brick.x + brick.w / 2;
    const y = brick.y + brick.h / 2;
    const pulse = 0.72 + Math.sin(performance.now() * 0.012 + brick.col * 0.8) * 0.28;

    glow.lineStyle(8, c, 0.28 * pulse);
    glow.drawRoundedRect(brick.x - 6, brick.y - 6, brick.w + 12, brick.h + 12, G.BRICK_RADIUS + 7);
    g.lineStyle(4 + pulse * 1.4, c, 0.96);
    g.drawRoundedRect(brick.x - 3.8, brick.y - 3.8, brick.w + 7.6, brick.h + 7.6, G.BRICK_RADIUS + 4);
    g.lineStyle(1.3, 0xffffff, 0.65);
    g.drawRoundedRect(brick.x + 4, brick.y + 4, brick.w - 8, brick.h - 8, Math.max(3, G.BRICK_RADIUS - 2));
    const t = drawText("+10", x, y + 0.3, 11, "#ffd85a", 950);
    t.alpha = 0.78;
  }


  function drawVirusBrickMarker(brick) {
    const g = layers.bricks;
    const glow = layers.brickGlow;
    const colorString = G.getCharacterColor?.(brick.virusOwner, "primary") || "#ff4db8";
    const c = hex(colorString);
    const x = brick.x + brick.w / 2;
    const y = brick.y + brick.h / 2;
    const pulse = 0.72 + Math.sin(performance.now() * 0.016 + brick.col * 0.9) * 0.28;

    glow.lineStyle(7, c, 0.26 * pulse);
    glow.drawRoundedRect(brick.x - 5, brick.y - 5, brick.w + 10, brick.h + 10, G.BRICK_RADIUS + 6);
    g.lineStyle(3.2 + pulse * 1.2, c, 0.94);
    g.drawRoundedRect(brick.x - 3.2, brick.y - 3.2, brick.w + 6.4, brick.h + 6.4, G.BRICK_RADIUS + 4);
    g.lineStyle(1.2, 0xd8ffb6, 0.68);
    g.drawCircle(x, y, 10.5);
    const t = drawText("☣", x, y + 0.2, 13, "#d8ffb6", 950);
    t.alpha = 0.88;
  }

  function drawPowerBrickMarker(brick) {
    const g = layers.bricks;
    const glow = layers.brickGlow;
    const meta = G.POWER_META[brick.powerType] || G.POWER_META.shield;
    const c = hex(meta.color);
    const x = brick.x + brick.w / 2;
    const y = brick.y + brick.h / 2;
    const pulse = 0.72 + Math.sin(performance.now() * 0.009 + brick.col) * 0.28;

    glow.lineStyle(6.5, c, 0.26 * pulse);
    glow.drawRoundedRect(brick.x - 4.5, brick.y - 4.5, brick.w + 9, brick.h + 9, G.BRICK_RADIUS + 5);

    g.lineStyle(3.1, c, 0.92);
    g.drawRoundedRect(brick.x - 2.5, brick.y - 2.5, brick.w + 5, brick.h + 5, G.BRICK_RADIUS + 3);
    g.lineStyle(1.35, 0xffffff, 0.68);
    g.drawRoundedRect(brick.x + 3, brick.y + 3, brick.w - 6, brick.h - 6, Math.max(3, G.BRICK_RADIUS - 2));
    g.beginFill(0x03101a, 0.82);
    g.drawCircle(x, y, 10.2);
    g.endFill();
    drawText(meta.icon, x, y + 0.4, 13, "#ffffff", 900);
  }

  function drawBarriers() {
    drawShield("player");
    drawShield("ai");
  }

  function drawShield(side) {
    const shield = G.effects[side].shield;
    if (shield.timer <= 0 || shield.hits <= 0) return;
    const g = layers.field;
    const y = G.getShieldLineY(side);
    const colorValue = G.getColorBySide(side);
    const color = hex(colorValue);
    const dir = side === "player" ? -1 : 1;
    const flash = G.clamp(shield.flash || 0, 0, 1);
    const pulse = 0.55 + Math.sin(performance.now() * 0.014) * 0.45;
    const curveY = y + dir * (96 + pulse * 10);
    const x1 = rail + 28;
    const x2 = W - rail - 28;

    // wide force-field bloom
    g.lineStyle(24 + flash * 18, color, 0.055 + flash * 0.08);
    g.moveTo(x1, y);
    g.quadraticCurveTo(W / 2, curveY, x2, y);
    g.lineStyle(15 + flash * 9, color, 0.15 + flash * 0.18);
    g.moveTo(x1, y);
    g.quadraticCurveTo(W / 2, curveY, x2, y);

    // main shield line
    g.lineStyle(6.2 + flash * 3.4, 0xffffff, 0.22 + flash * 0.28);
    g.moveTo(x1, y);
    g.quadraticCurveTo(W / 2, curveY, x2, y);
    g.lineStyle(4.2 + flash * 2.8, color, 0.76 + flash * 0.20);
    g.moveTo(x1, y);
    g.quadraticCurveTo(W / 2, curveY, x2, y);

    // transparent shield membrane - visible active state, not just a line.
    g.beginFill(color, 0.030 + flash * 0.045);
    g.moveTo(x1, y);
    g.quadraticCurveTo(W / 2, curveY, x2, y);
    g.lineTo(x2, y + dir * 30);
    g.quadraticCurveTo(W / 2, curveY + dir * 22, x1, y + dir * 30);
    g.closePath();
    g.endFill();

    // charge nodes
    const nodeY = y + dir * 16;
    for (let i = 0; i < shield.hits; i++) {
      const nx = W / 2 - (shield.hits - 1) * 18 + i * 36;
      g.beginFill(color, 0.18 + pulse * 0.10 + flash * 0.18);
      g.drawCircle(nx, nodeY, 11 + flash * 2);
      g.endFill();
      g.lineStyle(2.4, 0xffffff, 0.42 + flash * 0.25);
      g.drawCircle(nx, nodeY, 6.5);
      g.lineStyle(2.0, color, 0.82);
      g.drawCircle(nx, nodeY, 10.5);
    }

    if (flash > 0.02) {
      drawText("BLOCK", W / 2, y + dir * 52, 26 + flash * 10, "#ffffff", 900);
    }
  }

  function drawReflector(side) {
    return;
  }

  function drawPickups() {
    const g = layers.pickups;
    for (const pickup of G.pickups) {
      const meta = G.POWER_META[pickup.type] || G.POWER_META.shield;
      const fade = G.clamp(pickup.life / 55, 0, 1);
      const c = hex(meta.color);
      const w = 62;
      const h = 36;
      drawSoftRoundRect(g, pickup.x - w / 2, pickup.y - h / 2, w, h, 999, c, 0.84 * fade, Q.pickupGlowRings);
      g.lineStyle(1.6, 0xffffff, 0.70 * fade);
      g.drawRoundedRect(pickup.x - w / 2 + 2, pickup.y - h / 2 + 2, w - 4, h - 4, 999);
      g.beginFill(0x06111d, 0.78 * fade);
      g.drawCircle(pickup.x, pickup.y, 12);
      g.endFill();
      const t = drawText(meta.icon, pickup.x, pickup.y + 0.2, 16, "#ffffff", 900);
      t.alpha = fade;
    }
  }

  function drawPaddleRageRing(g, paddle, side, radius) {
    const meter = G.rage?.[side];
    if (!meter) return 0;

    const ratio = G.getRageRatio?.(side) ?? 0;
    const fire = G.clamp((meter.fireTimer || 0) / 60, 0, 1);
    const energy = Math.max(ratio, meter.ready ? 1 : 0, meter.casting ? 0.82 : 0, fire * 0.75);
    const colorValue = G.getRageUiColor?.(side) || (side === "player" ? "#38e8ff" : "#ff476a");
    const c = hex(colorValue);
    const now = performance.now();
    const nearReady = ratio >= 0.8 || meter.ready;
    const highReady = ratio >= 0.9 || meter.ready;
    const pulseSpeed = meter.ready ? 0.035 : highReady ? 0.03 : nearReady ? 0.018 : 0.012;
    const pulse = 0.5 + Math.sin(now * pulseSpeed) * 0.5;
    const jolt = G.clamp((meter.readyJoltTimer || 0) / 18, 0, 1);
    const ox = jolt > 0 ? (Math.random() - 0.5) * 5 * jolt : 0;
    const oy = jolt > 0 ? (Math.random() - 0.5) * 5 * jolt : 0;
    const cx = paddle.x + ox;
    const cy = paddle.y + oy;
    const ringR = radius + 14 + (nearReady ? pulse * 1.8 : 0) + jolt * 2.4;
    const start = -Math.PI / 2;
    const end = start + Math.PI * 2 * ratio;

    g.lineStyle(7, 0xffffff, 0.15);
    g.drawCircle(cx, cy, ringR);

    if (ratio > 0.002) {
      g.lineStyle(7 + energy * 2.2 + (meter.ready ? pulse * 1.6 : 0), c, 0.78 + energy * 0.16);
      g.moveTo(cx + Math.cos(start) * ringR, cy + Math.sin(start) * ringR);
      g.arc(cx, cy, ringR, start, end);
      g.lineStyle(2.1, 0xffffff, 0.38 + energy * 0.42);
      g.moveTo(cx + Math.cos(start) * (ringR - 4), cy + Math.sin(start) * (ringR - 4));
      g.arc(cx, cy, ringR - 4, start, end);
    }

    if (nearReady) {
      g.lineStyle(highReady ? 3.6 : 2.6, c, highReady ? 0.34 + pulse * 0.36 : 0.18 + pulse * 0.22);
      g.drawCircle(cx, cy, ringR + 6 + pulse * 3.5);

      const boltCount = highReady ? 12 : 7;
      g.lineStyle(highReady ? 2.6 : 2, c, highReady ? 0.92 : 0.72);
      for (let i = 0; i < boltCount; i++) {
        const a = now * (highReady ? 0.0085 : 0.0055) + (Math.PI * 2 * i) / boltCount + Math.sin(now * 0.004 + i) * 0.18;
        const r1 = ringR + 5 + Math.sin(now * 0.012 + i) * 1.6;
        const r2 = r1 + (highReady ? 12 : 8) + pulse * 2.6;
        g.lineStyle(highReady ? 2.6 : 2, i % 3 === 0 ? 0xffffff : c, i % 3 === 0 ? 0.9 : 0.82);
        g.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        g.lineTo(cx + Math.cos(a + 0.035) * r2, cy + Math.sin(a + 0.035) * r2);
      }
    }

    if (meter.ready) {
      const t = drawText("READY", cx, cy + (side === "player" ? -radius - 40 : radius + 40), 18, "#ffffff", 900);
      t.alpha = 0.62 + pulse * 0.38;
    }

    return energy;
  }

  function drawPaddle(paddle, label) {
    const g = layers.actors;
    const side = G.getSideOfPaddle(paddle);
    const radius = G.getPaddleRadius(paddle);
    const color = hex(paddle.color);
    const e = G.effects[side];

    drawGlowSprite(paddle.x, paddle.y, radius, paddle.color, 0.75, 1.55);
    drawGlowSprite(paddle.x, paddle.y, radius, paddle.color, 0.32, 2.25);
    drawGlowSprite(paddle.x, paddle.y, radius, paddle.color, 0.10, 3.0);

    let sprite = paddleSprites[side];
    if (!sprite) {
      sprite = new PIXI.Sprite(makePaddleTexture(paddle.color, 1));
      sprite.anchor.set(0.5);
      paddleSprites[side] = sprite;
      actorSpriteLayer.addChild(sprite);
    } else {
      sprite.texture = makePaddleTexture(paddle.color, 1);
    }
    sprite.visible = true;
    sprite.position.set(paddle.x, paddle.y);
    const size = radius * 2.92;
    sprite.width = size;
    sprite.height = size;
    sprite.alpha = 1;

    g.lineStyle(2.2, 0xffffff, 0.72);
    g.drawCircle(paddle.x, paddle.y, radius * 0.56);
    g.lineStyle(2.2, color, 0.72);
    g.drawCircle(paddle.x, paddle.y, radius * 0.76);


    if (Q.paddleExtras && e.saw > 0) {
      const rot = performance.now() * 0.012;
      const count = 22;
      g.lineStyle(3.4, 0xffbf4d, 0.84);
      for (let i = 0; i < count; i++) {
        const a = rot + (Math.PI * 2 * i) / count;
        const r1 = radius + 5;
        const r2 = radius + 24 + Math.sin(rot + i) * 3;
        g.moveTo(paddle.x + Math.cos(a) * r1, paddle.y + Math.sin(a) * r1);
        g.lineTo(paddle.x + Math.cos(a) * r2, paddle.y + Math.sin(a) * r2);
      }
    }

    if (Q.paddleExtras && e.neuroReverse > 0) {
      const rot = performance.now() * 0.017;
      const pulse = 0.55 + Math.sin(performance.now() * 0.026) * 0.45;
      const count = 18;
      g.beginFill(0xff4db8, 0.13 + pulse * 0.08);
      g.drawCircle(paddle.x, paddle.y, radius + 25 + pulse * 5);
      g.endFill();
      g.lineStyle(4.0, 0xff4db8, 0.68 + pulse * 0.24);
      for (let i = 0; i < count; i++) {
        const a = rot + (Math.PI * 2 * i) / count;
        const jitter = Math.sin(rot * 1.9 + i * 2.4) * 7;
        const r1 = radius + 14 + jitter;
        const r2 = radius + 42 + Math.sin(rot + i) * 9;
        g.moveTo(paddle.x + Math.cos(a) * r1, paddle.y + Math.sin(a) * r1);
        g.lineTo(paddle.x + Math.cos(a + 0.12) * r2, paddle.y + Math.sin(a + 0.12) * r2);
      }
      g.lineStyle(2.6, 0xff4db8, 0.38 + pulse * 0.16);
      g.drawCircle(paddle.x, paddle.y, radius + 25 + pulse * 6);
      g.lineStyle(2.0, 0xff4db8, 0.26 + pulse * 0.10);
      g.drawCircle(paddle.x, paddle.y, radius + 35 + pulse * 8);
    }

    const rageEnergy = drawPaddleRageRing(g, paddle, side, radius);
    if (rageEnergy > 0.02) {
      g.beginFill(hex(G.getRageUiColor?.(side) || paddle.color), Math.min(0.18, 0.035 + rageEnergy * 0.10));
      g.drawCircle(paddle.x, paddle.y, radius * 0.92);
      g.endFill();
    }
    if (rageEnergy > 0.68) {
      g.beginFill(hex(G.getRageUiColor?.(side) || paddle.color), Math.min(0.30, (rageEnergy - 0.55) * 0.6));
      g.drawCircle(paddle.x, paddle.y, radius * 0.43);
      g.endFill();
    }

    const labelSize = radius < 8 ? 7 : radius < 14 ? 11 : 18;
    const labelAlphaText = radius < 6 ? 0.72 : 1;
    const labelText = drawText(label, paddle.x, paddle.y + 1, labelSize, "#ffffff", 900);
    labelText.alpha = labelAlphaText;
  }

  function drawShadowClones() {
    if (!G.shadowClones || !G.shadowClones.length) return;
    const g = layers.actors;
    // v34: Shadow clones must be rendered inside Pixi. v33 referenced layers.glow,
    // which does not exist and previously broke rendering when Role 4 used ULT.
    const glow = layers.fx;
    const now = performance.now();

    for (const clone of G.shadowClones) {
      const alpha = G.clamp((clone.life || 0) / (clone.maxLife || 150), 0, 1);
      const colorValue = clone.color || "#9ffcff";
      const c = hex(colorValue);
      const r = clone.radius || G.puckRadius * 0.78;
      const pulse = 0.55 + Math.sin(now * 0.022 + clone.x * 0.01) * 0.45;

      glow.beginFill(c, (0.16 + pulse * 0.08) * alpha);
      glow.drawCircle(clone.x, clone.y, r * 2.4);
      glow.endFill();
      g.beginFill(c, 0.55 + alpha * 0.25);
      g.drawCircle(clone.x, clone.y, r);
      g.endFill();
      g.lineStyle(2.2, 0xffffff, 0.72 * alpha);
      g.drawCircle(clone.x, clone.y, r * 0.58);
    }
  }

  function drawPuck() {
    const g = layers.actors;
    const isSpeed = G.puckFx.speedGlowTimer > 0;
    const isSlow = G.puckFx.slowGlowTimer > 0;
    const isChaos = G.puckFx.chaosTimer > 0;
    const cloakAlpha = 1;
    const scatter = (G.puckFx.scatterGlowTimer || 0) > 0;
    const color = scatter ? 0xffd86a : isSlow ? 0x92d9ff : isSpeed ? 0xffc94d : 0xffbf4d;
    const colorString = scatter ? "#ffd86a" : isSlow ? "#92d9ff" : isSpeed ? "#ffc94d" : "#ffbf4d";
    const jitterX = isChaos ? (Math.random() - 0.5) * 6 : 0;
    const jitterY = isChaos ? (Math.random() - 0.5) * 6 : 0;
    const x = G.puck.x + jitterX;
    const y = G.puck.y + jitterY;


    drawGlowSprite(x, y, puckRadius, colorString, cloakAlpha * (scatter ? 1.22 : 1.00), scatter ? 4.85 : 4.25);
    drawGlowSprite(x, y, puckRadius, colorString, cloakAlpha * (scatter ? 0.70 : 0.54), scatter ? 6.80 : 6.10);
    drawGlowSprite(x, y, puckRadius, colorString, cloakAlpha * (scatter ? 0.24 : 0.16), scatter ? 9.20 : 8.20);

    if (!puckSprite) {
      puckSprite = new PIXI.Sprite(makePuckTexture(colorString));
      puckSprite.anchor.set(0.5);
      actorSpriteLayer.addChild(puckSprite);
    } else {
      puckSprite.texture = makePuckTexture(colorString);
    }
    puckSprite.visible = true;
    puckSprite.position.set(x, y);
    puckSprite.width = puckRadius * 5.2;
    puckSprite.height = puckRadius * 5.2;
    puckSprite.alpha = cloakAlpha;

    g.lineStyle(2, color, 0.32 * cloakAlpha);
    g.drawCircle(x, y, puckRadius * 1.04);
    g.lineStyle(G.puckFx.cloakTimer > 0 ? 2 : 3.2, 0xffffff, Math.max(0.46, cloakAlpha));
    g.drawCircle(x, y, puckRadius * 0.56);
  }

  function drawTrail() {
    if (!Q.trail || G.trail.length < 2) return;
    const g = layers.fx;
    const step = 1;
    for (let i = 1; i < G.trail.length; i += step) {
      const prev = G.trail[Math.max(0, i - step)];
      const t = G.trail[i];
      const alpha = Math.max(0, t.life / t.maxLife);
      const width = puckRadius * (0.16 + alpha * 0.34);
      const trailColor = hex(t.color || G.puckTrailOverrideColor || "#ffbf4d");
      g.lineStyle(width, trailColor, alpha * 0.64);
      g.moveTo(prev.x, prev.y);
      g.lineTo(t.x, t.y);
    }
  }

  function drawParticles() {
    const g = layers.fx;
    for (const p of G.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      const c = hex(p.color);
      g.beginFill(c, alpha * 0.92);
      g.drawCircle(p.x, p.y, Math.max(0.8, p.size * alpha));
      g.endFill();
    }
  }

  function drawSparks() {
    const g = layers.fx;
    for (const s of G.sparks) {
      const alpha = Math.max(0, s.life / s.maxLife);
      g.lineStyle(Math.max(1.2, s.width * 1.15), hex(s.color), alpha * 0.95);
      g.moveTo(s.x, s.y);
      g.lineTo(s.x - s.vx * s.length * 0.08, s.y - s.vy * s.length * 0.08);
    }
  }

  function drawShockwaves() {
    const g = layers.fx;
    for (const w of G.shockwaves) {
      const alpha = Math.max(0, w.life / w.maxLife);
      g.lineStyle(Math.max(1.2, w.width * alpha * 1.1), hex(w.color), alpha * 0.74);
      g.drawCircle(w.x, w.y, w.r);
    }
  }

  function drawPowerBursts() {
    if (!Q.powerBursts) return;
    const g = layers.fx;
    for (const burst of G.powerBursts) {
      const alpha = Math.max(0, burst.life / burst.maxLife);
      g.lineStyle(Math.max(1, 5 * alpha), hex(burst.color), alpha);
      g.drawCircle(burst.x, burst.y, burst.r);
      const t = drawText(burst.icon, burst.x, burst.y, Math.max(18, 34 * alpha), "#ffffff", 900);
      t.alpha = alpha;
    }
  }

  function drawCriticalWarning() {
    const remaining = G.getRemainingBricks("bottom");
    const ratio = remaining / G.getTotalBricks();
    if (ratio > G.CRITICAL_RATIO || G.state.gameState === G.GAME_STATE.GAME_OVER) return;
    const g = layers.hud;
    const pulse = 0.5 + Math.sin(performance.now() * 0.012) * 0.5;
    const intensity = G.clamp((G.CRITICAL_RATIO - ratio) / G.CRITICAL_RATIO, 0.25, 1);
    g.beginFill(0xff2038, (0.05 + pulse * 0.08) * intensity);
    g.drawRect(0, G.centerY, W, H - G.centerY);
    g.endFill();
    g.lineStyle(8 + pulse * 4, 0xff3048, 0.30 + pulse * 0.25);
    g.drawRect(rail + 12, G.centerY + 12, W - rail * 2 - 24, H - G.centerY - rail - 24);
  }

  function drawBuffHUD() {
    if (!Q.buffs) return;
    drawBuffRow("ai", rail + 18, G.TOP_BRICK_Y + G.BRICK_WALL_H + 12);
    drawBuffRow("player", rail + 18, G.BOTTOM_BRICK_Y - 34);
  }

  function drawBuffRow(side, x, y) {
    const buffs = G.getActiveBuffs(side).slice(0, 7);
    const g = layers.hud;
    buffs.forEach(([type, ratio, charges], index) => {
      const meta = G.POWER_META[type] || G.POWER_META.shield;
      const cx = x + index * 38;
      const cy = y;
      const c = hex(meta.color);
      g.beginFill(0x040914, 0.58);
      g.drawCircle(cx, cy, 13);
      g.endFill();
      g.lineStyle(2, c, 0.8);
      g.drawCircle(cx, cy, 13);
      g.lineStyle(2, 0xffffff, 0.82 * G.clamp(ratio, 0, 1));
      g.drawCircle(cx, cy, 17);
      drawText(meta.icon, cx, cy, 12, "#ffffff", 900);
      if (charges) drawText(String(charges), cx + 11, cy - 11, 9, "#ffffff", 900);
    });
  }

  function drawFloatingTexts() {
    for (const f of G.floatingTexts) {
      const alpha = Math.max(0, f.life / f.maxLife);
      const t = drawText(f.text, f.x, f.y, 20, f.color || "#ffffff", 900);
      t.alpha = alpha;
    }
  }

  function drawComboHUD() {
    const combo = G.getComboDisplay?.();
    if (!combo || !combo.text) return;

    const g = layers.hud;
    const color = hex(combo.color || "#ffc94d");
    const alpha = G.clamp(combo.alpha ?? 1, 0, 1);
    const pulse = combo.pulse || 0;
    const count = combo.count || 0;

    const anchorX = count >= 5 ? W / 2 : G.clamp(combo.x, rail + 120, W - rail - 120);
    const anchorY = count >= 5 ? H * 0.28 : G.clamp(combo.y + 58, rail + 86, G.centerY - 54);
    const scale = 1 + pulse * 0.14;
    const size = (combo.size || 42) * scale;
    const boxW = Math.max(190, combo.text.length * size * 0.50);
    const boxH = size * 1.05;

    // Gold/cyan arcade badge; not too frequent because it only appears from 2+ offensive hits.
    g.beginFill(0x000000, 0.32 * alpha);
    g.drawRoundedRect(anchorX - boxW / 2, anchorY - boxH / 2, boxW, boxH, 18);
    g.endFill();

    g.beginFill(color, (0.08 + pulse * 0.08) * alpha);
    g.drawRoundedRect(anchorX - boxW / 2 - 14, anchorY - boxH / 2 - 9, boxW + 28, boxH + 18, 24);
    g.endFill();

    g.lineStyle(2.6 + pulse * 2.0, color, (0.66 + pulse * 0.2) * alpha);
    g.drawRoundedRect(anchorX - boxW / 2 - 2, anchorY - boxH / 2 - 2, boxW + 4, boxH + 4, 20);

    g.lineStyle(1.15, 0xffffff, 0.52 * alpha);
    g.drawRoundedRect(anchorX - boxW / 2 + 8, anchorY - boxH / 2 + 7, boxW - 16, boxH - 14, 14);

    const tShadow = drawText(combo.text, anchorX + 3, anchorY + 3, size, "#000000", 950);
    tShadow.alpha = 0.34 * alpha;

    const t = drawText(combo.text, anchorX, anchorY, size, combo.color || "#ffc94d", 950);
    t.alpha = alpha;

    if (count >= 5) {
      const sub = count >= 12 ? "NEON BREAK" : count >= 8 ? "ATTACK OVERDRIVE" : "BRICK CHAIN";
      const s = drawText(sub, anchorX, anchorY + size * 0.62, 15, "#ffffff", 850);
      s.alpha = 0.78 * alpha;
    }

    if (combo.timerRatio > 0 && count >= 3) {
      const meterW = Math.min(240, boxW - 30);
      g.beginFill(0xffffff, 0.12 * alpha);
      g.drawRoundedRect(anchorX - meterW / 2, anchorY + boxH / 2 + 8, meterW, 5, 999);
      g.endFill();
      g.beginFill(color, 0.72 * alpha);
      g.drawRoundedRect(anchorX - meterW / 2, anchorY + boxH / 2 + 8, meterW * combo.timerRatio, 5, 999);
      g.endFill();
    }
  }

  function drawGoalText() {
    if (G.state.goalTimer <= 0) return;
    const alpha = Math.min(1, G.state.goalTimer / 25);
    const t1 = drawText("GOAL!", W / 2, H / 2 - 34, 86, "#ffffff", 900);
    const t2 = drawText(G.state.goalText, W / 2, H / 2 + 42, 42, "#ffc94d", 800);
    t1.alpha = alpha;
    t2.alpha = alpha;
  }

  function drawTablePixi() {
    if (contextLost || performance.now() < renderResumeAt) return;

    try {
      clearLayers();
      const shakeX = (Math.random() - 0.5) * G.state.screenShake;
      const shakeY = (Math.random() - 0.5) * G.state.screenShake;
      root.position.set(shakeX, shakeY);
      G.state.screenShake *= 0.86;
    } catch (error) {
      activateEmergencyPixiProfile(error);
      return;
    }

    // 單一視覺模組出錯時只停用該模組，不切換其他 renderer。
    runDrawStep("background", drawBackground);
    runDrawStep("lines", drawLines);
    runDrawStep("brickWalls", drawBrickWalls);
    runDrawStep("barriers", drawBarriers);
    runDrawStep("pickups", drawPickups);
    runDrawStep("trail", drawTrail);
    runDrawStep("particles", drawParticles);
    runDrawStep("sparks", drawSparks);
    runDrawStep("shockwaves", drawShockwaves);
    runDrawStep("rageBeams", drawRageBeams);
    runDrawStep("powerBursts", drawPowerBursts);
    runDrawStep("shadowClones", drawShadowClones);
    runDrawStep("puck", drawPuck);
    runDrawStep("aiPaddle", () => drawPaddle(G.ai, "AI"));
    runDrawStep("playerPaddle", () => drawPaddle(G.player, "玩家"));
    runDrawStep("criticalWarning", drawCriticalWarning);
    runDrawStep("buffHUD", drawBuffHUD);
    runDrawStep("floatingTexts", drawFloatingTexts);
    runDrawStep("comboHUD", drawComboHUD);
    runDrawStep("goalText", drawGoalText);

    runDrawStep("flash", () => {
      if (G.state.flashAlpha > 0.01) {
        layers.hud.beginFill(0xffffff, G.state.flashAlpha);
        layers.hud.drawRect(0, 0, W, H);
        layers.hud.endFill();
      }
    });

    runDrawStep("endTextFrame", endTextFrame);
    runDrawStep("endGlowFrame", endGlowFrame);
    runDrawStep("endBrickFrame", endBrickFrame);

    try {
      app.renderer.render(app.stage);
      renderFailureCount = 0;
      G.rendererMode = "pixi";
      G.rendererQuality = emergencyProfileActive
        ? "Emergency"
        : qualityManager.currentLabel;
      rinkWrap.querySelector(".pixi-error-notice")?.classList.remove("show");
    } catch (error) {
      renderFailureCount += 1;
      activateEmergencyPixiProfile(error);
      try { resizeRenderer(); } catch (resizeError) { console.error("Pixi emergency resize failed.", resizeError); }

      if (renderFailureCount >= 3) {
        G.rendererMode = "pixi-error";
        G.rendererQuality = "RELOAD";
        showPixiErrorNotice("WebGL 連續失去回應。請重新載入頁面。");
        if (G.state && G.GAME_STATE?.PAUSED) G.state.gameState = G.GAME_STATE.PAUSED;
      }
    }
  }

  function resizeRenderer() {
    const rect = rinkWrap.getBoundingClientRect();
    const { pixelWidth, pixelHeight } = qualityManager.resolveDpr(rect.width, rect.height);
    app.renderer.resize(pixelWidth, pixelHeight);
    view.style.width = "100%";
    view.style.height = "100%";
    root.scale.set(pixelWidth / W, pixelHeight / H);
  }

  G.rendererMode = "pixi";
  G.rendererQuality = qualityManager.currentLabel;
  G.pixiApp = app;
  G.resizeRenderer = resizeRenderer;
  G.drawTable = drawTablePixi;

  resizeRenderer();
  }

  startPixiRenderer();
})();
