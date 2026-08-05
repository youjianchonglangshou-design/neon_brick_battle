(() => {
  const STORAGE_KEY = "neon-mobile-runtime-monitor";
  const byId = (id) => document.getElementById(id);

  function finiteNumber(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function formatDpr(value) {
    const number = finiteNumber(value, 0);
    return number > 0 ? number.toFixed(2) : "--";
  }

  function formatQuality(label, mode = "auto") {
    const safeLabel = String(label || "偵測中");
    return mode === "auto" ? `自動・${safeLabel}` : safeLabel;
  }

  function isMobileMonitorDevice() {
    const coarsePointer = Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
    const touch = Number(navigator.maxTouchPoints || 0) > 0;
    const narrow = Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 760;
    return Boolean(touch && (coarsePointer || narrow));
  }

  function readMonitorPreference() {
    try {
      return window.localStorage?.getItem(STORAGE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function writeMonitorPreference(enabled) {
    try {
      window.localStorage?.setItem(STORAGE_KEY, enabled ? "1" : "0");
    } catch (_) {
      // Private browsing or restricted storage should not block the UI.
    }
  }

  function syncMonitorToggle(enabled = readMonitorPreference()) {
    const mobile = isMobileMonitorDevice();
    const control = byId("runtimeMonitorControl");
    const toggle = byId("runtimeMonitorToggle");
    const state = byId("runtimeMonitorState");
    const hud = byId("hudRuntimeMonitor");
    const active = Boolean(mobile && enabled);

    if (toggle) {
      toggle.checked = active;
      toggle.disabled = !mobile;
    }
    if (control) {
      control.hidden = !mobile;
      control.classList.toggle("is-active", active);
      control.setAttribute("aria-pressed", String(active));
      control.setAttribute("aria-disabled", String(!mobile));
    }
    if (state) state.textContent = active ? "HUD ON" : "HUD OFF";
    if (hud) {
      hud.hidden = !active;
      hud.setAttribute("aria-hidden", String(!active));
    }

    document.body.classList.toggle("runtime-hud-enabled", active);
    return active;
  }

  function updateRuntimeMonitor({ quality, qualityMode, fps, deviceDpr, renderDpr } = {}) {
    const qualityText = formatQuality(quality, qualityMode || "auto");
    const deviceText = formatDpr(deviceDpr || window.devicePixelRatio || 1);
    const renderText = formatDpr(renderDpr);
    const fpsText = String(Math.max(0, Math.round(finiteNumber(fps, 0))));

    const targets = [
      ["qualityReadout", qualityText],
      ["deviceDprReadout", deviceText],
      ["renderDprReadout", renderText],
      ["fpsReadout", fpsText],
      ["hudQualityReadout", qualityText],
      ["hudDeviceDprReadout", deviceText],
      ["hudRenderDprReadout", renderText],
      ["hudFpsReadout", fpsText],
    ];

    targets.forEach(([id, value]) => {
      const element = byId(id);
      if (element) element.textContent = value;
    });
  }

  function refresh() {
    const game = window.AirHockeyGame || {};
    updateRuntimeMonitor({
      quality: game.qualityTierLabel || game.renderQualityManager?.currentLabel || "偵測中",
      qualityMode: game.qualityMode || game.renderQualityMode || "auto",
      fps: game.state?.fps || game.renderQualityManager?.lastFps || 0,
      deviceDpr: game.deviceDpr || window.devicePixelRatio || 1,
      renderDpr: game.renderDpr || 0,
    });
    syncMonitorToggle(readMonitorPreference());
  }

  window.AirHockeySettingsUI = {
    updateRuntimeMonitor,
    formatDpr,
    formatQuality,
    syncMonitorToggle,
    isRuntimeMonitorEnabled: () => Boolean(document.body.classList.contains("runtime-hud-enabled")),
  };

  const toggle = byId("runtimeMonitorToggle");
  toggle?.addEventListener("change", () => {
    const enabled = Boolean(toggle.checked);
    writeMonitorPreference(enabled);
    syncMonitorToggle(enabled);
  });

  window.addEventListener("neon-render-telemetry", refresh);
  window.addEventListener("resize", refresh, { passive: true });
  window.addEventListener("orientationchange", refresh, { passive: true });
  refresh();
})();
