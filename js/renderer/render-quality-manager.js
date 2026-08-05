(() => {
  const system = window.NeonRenderSystem = window.NeonRenderSystem || {};
  const TIER_ORDER = Object.freeze(["emergency", "safe", "balanced", "high", "ultra"]);

  system.detectMobileDevice = function detectMobileDevice(game = {}) {
    const coarsePointer = Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
    const touch = Number(navigator.maxTouchPoints || 0) > 0;
    const narrow = Math.min(window.innerWidth || 9999, window.innerHeight || 9999) < 760;
    return Boolean(game.isMobileScreen || (touch && (coarsePointer || narrow)));
  };

  function finite(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function safeStorageGet(key) {
    try { return window.localStorage?.getItem(key) || ""; } catch (_) { return ""; }
  }

  function safeStorageSet(key, value) {
    try { window.localStorage?.setItem(key, value); } catch (_) { /* storage may be disabled */ }
  }

  function tierIndex(id) {
    return TIER_ORDER.indexOf(id);
  }

  function estimateInitialTier(profile) {
    const saved = safeStorageGet(profile.storageKey);
    if (saved && profile.tiers?.[saved] && saved !== "emergency") return saved;

    const cores = finite(navigator.hardwareConcurrency, 0);
    const memory = finite(navigator.deviceMemory, 0);
    const deviceDpr = Math.max(1, finite(window.devicePixelRatio, 1));
    const cssWidth = Math.max(1, finite(window.innerWidth, 360));
    const cssHeight = Math.max(1, finite(window.innerHeight, 740));
    const physicalPixels = cssWidth * cssHeight * deviceDpr * deviceDpr;

    let score = profile.mobile ? 0 : 2;

    if (cores >= 10) score += 3;
    else if (cores >= 8) score += 2;
    else if (cores >= 6) score += 1;
    else if (cores > 0 && cores <= 4) score -= 2;

    if (memory >= 8) score += 3;
    else if (memory >= 6) score += 2;
    else if (memory >= 4) score += 0;
    else if (memory > 0 && memory <= 3) score -= 2;

    // DPR is a rendering load, not a performance score.
    if (deviceDpr >= 3.5) score -= 2;
    else if (deviceDpr >= 2.75) score -= 1;

    if (physicalPixels >= 6000000) score -= 3;
    else if (physicalPixels >= 4000000) score -= 2;
    else if (physicalPixels >= 2600000) score -= 1;
    else if (physicalPixels <= 1400000) score += 1;

    if (score >= 7) return "ultra";
    if (score >= 4) return "high";
    if (score <= -2) return "safe";
    return profile.defaultTier || "balanced";
  }

  system.createQualityManager = function createQualityManager({ game, profile, effects }) {
    if (!game || !profile || !profile.tiers || !effects) {
      throw new Error("Render quality manager requires game, tier profile and effect tiers.");
    }

    const estimatedTierId = estimateInitialTier(profile);
    const initialTierId = profile.tiers[estimatedTierId]
      ? estimatedTierId
      : (profile.defaultTier || "balanced");

    const settings = {
      mobile: Boolean(profile.mobile),
      drawFps: 0,
    };

    let currentTierId = initialTierId;
    let currentTier = profile.tiers[currentTierId];
    let emergency = false;
    let pendingResize = false;
    let forceResize = false;
    let lowSamples = 0;
    let severeSamples = 0;
    let highSamples = 0;
    let stableSamples = 0;
    let cooldownUntil = 0;
    let lastDownshiftAt = -Infinity;
    let lastFps = 0;
    let gpuCaps = null;

    function publishTelemetry(extra = {}) {
      const detail = {
        qualityMode: "auto",
        qualityTierId: currentTierId,
        qualityTierLabel: currentTier?.label || currentTierId,
        renderProfileId: profile.id,
        ...extra,
      };
      Object.assign(game, detail);
      try {
        window.dispatchEvent(new CustomEvent("neon-render-telemetry", { detail }));
      } catch (_) {
        // Older embedded browsers can omit CustomEvent construction support.
      }
    }

    function applyCaps(caps) {
      if (!caps) return;
      game.FX_SCALE = finite(caps.fxScale, game.FX_SCALE || 1);
      game.PARTICLE_CAP = Math.max(0, finite(caps.particles, 0));
      game.SPARK_CAP = Math.max(0, finite(caps.sparks, 0));
      game.SHOCKWAVE_CAP = Math.max(0, finite(caps.shockwaves, 0));
      game.GHOST_CAP = Math.max(0, finite(caps.ghosts, 0));
      game.DPR_LIMIT = finite(currentTier.dprLimit, 1);
      game.DRAW_INTERVAL = 0;
      game.lowPowerMode = currentTierId === "safe" || currentTierId === "emergency";
      game.ultraLowPowerMode = currentTierId === "emergency";
    }

    function applyTierSettings(tierId, { reason = "auto", immediateResize = false } = {}) {
      const nextTier = profile.tiers[tierId];
      const nextEffects = effects[tierId];
      if (!nextTier || !nextEffects) return false;

      currentTierId = tierId;
      currentTier = nextTier;
      emergency = tierId === "emergency";

      Object.assign(settings, nextEffects, {
        dprLimit: finite(nextTier.dprLimit, 1),
        maxRenderPixels: finite(nextTier.maxRenderPixels, Number.MAX_SAFE_INTEGER),
        minDpr: finite(nextTier.minDpr, 1),
      });
      applyCaps(nextTier.caps);

      pendingResize = true;
      forceResize = forceResize || immediateResize;
      game.rendererQuality = nextTier.label;
      publishTelemetry({ qualityReason: reason });
      return true;
    }

    function requestTier(tierId, options = {}) {
      if (!profile.tiers[tierId] || tierId === currentTierId) return false;
      const now = performance.now();
      if (!options.ignoreCooldown && now < cooldownUntil) return false;

      const changed = applyTierSettings(tierId, options);
      if (changed) {
        cooldownUntil = now + (options.cooldownMs || 7000);
        lowSamples = 0;
        severeSamples = 0;
        highSamples = 0;
        stableSamples = 0;
      }
      return changed;
    }

    function stepTier(direction, options = {}) {
      const currentIndex = tierIndex(currentTierId);
      if (currentIndex < 0) return false;
      const nextIndex = clamp(currentIndex + direction, 0, TIER_ORDER.length - 1);
      const nextId = TIER_ORDER[nextIndex];
      if (!profile.tiers[nextId]) return false;
      return requestTier(nextId, options);
    }

    function resolveDpr(cssWidth, cssHeight) {
      const width = Math.max(1, finite(cssWidth, 1));
      const height = Math.max(1, finite(cssHeight, 1));
      const deviceDpr = Math.max(1, finite(window.devicePixelRatio, 1));
      const pixelBudgetDpr = Math.sqrt(
        Math.max(1, finite(currentTier.maxRenderPixels, Number.MAX_SAFE_INTEGER)) /
        Math.max(1, width * height)
      );
      const renderDpr = Math.max(
        1,
        Math.min(
          deviceDpr,
          Math.max(
            Math.min(deviceDpr, finite(currentTier.minDpr, 1)),
            Math.min(finite(currentTier.dprLimit, 1), pixelBudgetDpr)
          )
        )
      );
      const pixelWidth = Math.max(1, Math.floor(width * renderDpr));
      const pixelHeight = Math.max(1, Math.floor(height * renderDpr));

      pendingResize = false;
      forceResize = false;

      publishTelemetry({
        deviceDpr,
        renderDpr,
        renderCssWidth: width,
        renderCssHeight: height,
        renderPixelWidth: pixelWidth,
        renderPixelHeight: pixelHeight,
      });

      return { deviceDpr, renderDpr, pixelWidth, pixelHeight };
    }

    function registerGpuCapabilities(data = {}) {
      gpuCaps = {
        maxTextureSize: finite(data.maxTextureSize, 0),
        maxRenderbufferSize: finite(data.maxRenderbufferSize, 0),
      };
      game.renderGpuCaps = gpuCaps;

      if (gpuCaps.maxTextureSize > 0 && gpuCaps.maxTextureSize < 4096) {
        requestTier("safe", { reason: "gpu-capability", immediateResize: true, ignoreCooldown: true });
      } else if (
        gpuCaps.maxTextureSize > 0 &&
        gpuCaps.maxTextureSize < 8192 &&
        tierIndex(currentTierId) > tierIndex("balanced")
      ) {
        requestTier("balanced", { reason: "gpu-capability", ignoreCooldown: true });
      }
      publishTelemetry();
    }

    function observeFps(fps, context = {}) {
      const value = finite(fps, 0);
      if (value <= 0 || document.hidden) return;
      lastFps = value;

      const isPlaying = Boolean(context.isPlaying);
      const intense = Boolean(context.intense);
      const now = finite(context.now, performance.now());

      if (!isPlaying) {
        publishTelemetry({ fpsObserved: value });
        return;
      }

      if (value < 35) severeSamples += 1;
      else severeSamples = Math.max(0, severeSamples - 1);

      if (value < 48) lowSamples += 1;
      else lowSamples = Math.max(0, lowSamples - 1);

      if (value >= 57 && !intense) highSamples += 1;
      else highSamples = Math.max(0, highSamples - 2);

      if (value >= 52) stableSamples += 1;
      else stableSamples = 0;

      if (
        severeSamples >= 2 &&
        tierIndex(currentTierId) > tierIndex("emergency") &&
        now - lastDownshiftAt >= 1500
      ) {
        if (stepTier(-1, {
          reason: "fps-severe",
          immediateResize: true,
          ignoreCooldown: true,
          cooldownMs: 9000,
        })) lastDownshiftAt = now;
        return;
      }

      if (
        lowSamples >= 5 &&
        tierIndex(currentTierId) > tierIndex("safe") &&
        now - lastDownshiftAt >= 3500
      ) {
        if (stepTier(-1, {
          reason: "fps-low",
          immediateResize: false,
          ignoreCooldown: true,
          cooldownMs: 9000,
        })) lastDownshiftAt = now;
        return;
      }

      // Upgrade slowly: about 15 seconds of stable 57+ FPS at 500 ms samples.
      if (
        isPlaying &&
        !intense &&
        highSamples >= 30 &&
        tierIndex(currentTierId) < tierIndex("ultra") &&
        now >= cooldownUntil
      ) {
        stepTier(1, {
          reason: "fps-stable",
          immediateResize: false,
          cooldownMs: 20000,
        });
        return;
      }

      // Save only after a meaningful stable window, never persist Emergency.
      if (stableSamples === 40 && currentTierId !== "emergency") {
        safeStorageSet(profile.storageKey, currentTierId);
      }

      publishTelemetry({ fpsObserved: value });
    }

    function commitPendingResize(context = {}) {
      if (!pendingResize || typeof game.resizeRenderer !== "function") return false;
      const safePoint = Boolean(
        forceResize ||
        !context.isPlaying ||
        context.goalTransition ||
        context.hitStop ||
        context.ultimateFreeze
      );
      if (!safePoint) return false;

      pendingResize = false;
      forceResize = false;
      try {
        game.resizeRenderer();
        return true;
      } catch (error) {
        console.error("Automatic Pixi DPR resize failed.", error);
        return false;
      }
    }

    function activateEmergency() {
      emergency = true;
      requestTier("emergency", {
        reason: "webgl-emergency",
        immediateResize: true,
        ignoreCooldown: true,
        cooldownMs: 60000,
      });
      game.rendererQuality = "Emergency";
      return settings;
    }

    applyTierSettings(initialTierId, { reason: "initial-detection", immediateResize: false });

    game.renderProfile = profile;
    game.renderEffects = settings;
    game.renderQualityMode = "auto";
    game.renderQualityManager = {
      get profile() { return profile; },
      get settings() { return settings; },
      get emergency() { return emergency; },
      get currentTierId() { return currentTierId; },
      get currentTier() { return currentTier; },
      get currentLabel() { return currentTier?.label || currentTierId; },
      get pendingResize() { return pendingResize; },
      get lastFps() { return lastFps; },
      get gpuCaps() { return gpuCaps; },
      resolveDpr,
      observeFps,
      commitPendingResize,
      activateEmergency,
      registerGpuCapabilities,
      requestTier,
      applyCaps,
    };

    publishTelemetry();
    return game.renderQualityManager;
  };
})();
