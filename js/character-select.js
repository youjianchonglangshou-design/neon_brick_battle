(() => {
  const FALLBACK_IDS = Object.freeze(["fire", "swap", "matrix", "clone", "virus", "sniper"]);

  function list(ids, characterData = null) {
    const source = Array.isArray(ids) && ids.length ? ids : FALLBACK_IDS;
    return characterData ? source.filter((id) => characterData[id]) : [...source];
  }

  function random(ids) {
    const source = list(ids);
    return source[Math.floor(Math.random() * source.length)] || "fire";
  }

  function shuffle(ids) {
    const output = [...list(ids)];
    for (let index = output.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [output[index], output[swapIndex]] = [output[swapIndex], output[index]];
    }
    return output;
  }

  function step(ids, currentId, amount = 1) {
    const source = list(ids);
    const currentIndex = Math.max(0, source.indexOf(currentId));
    const nextIndex = (currentIndex + Number(amount || 0) + source.length) % source.length;
    return source[nextIndex] || source[0] || "fire";
  }

  function isMobileLayout() {
    return Boolean(
      window.matchMedia?.("(max-width: 680px), (pointer: coarse) and (max-width: 900px)")?.matches ||
      window.innerWidth <= 680
    );
  }

  window.AirHockeyCharacterSelect = {
    FALLBACK_IDS,
    list,
    random,
    shuffle,
    step,
    isMobileLayout,
  };
})();

/* v93.2: desktop viewport auto-fit.
   Keep the selector's original proportions, but mount it at document level and
   scale it against the browser's real visible viewport. This avoids requiring
   Chrome zoom changes on 1366x768 and other short desktop displays. */
(() => {
  const ROOT = document.documentElement;
  let frameId = 0;
  let panelResizeObserver = null;

  function viewportMetrics() {
    const viewport = window.visualViewport;
    return {
      width: Math.max(1, viewport?.width || window.innerWidth || ROOT.clientWidth || 1),
      height: Math.max(1, viewport?.height || window.innerHeight || ROOT.clientHeight || 1),
      offsetLeft: Math.max(0, viewport?.offsetLeft || 0),
      offsetTop: Math.max(0, viewport?.offsetTop || 0),
    };
  }

  function useMobileSelector() {
    const { width } = viewportMetrics();
    return Boolean(
      window.matchMedia?.("(max-width: 680px), (pointer: coarse) and (max-width: 900px)")?.matches ||
      width <= 680
    );
  }

  function mountSelectorAtDocumentLevel() {
    const overlay = document.getElementById("characterSelectOverlay");
    if (!overlay) return null;

    // A fixed element inside the blurred game panel can still inherit a local
    // containing block in some browsers. Moving only this overlay to <body>
    // guarantees that its dimensions are based on the real browser viewport.
    if (overlay.parentElement !== document.body) document.body.appendChild(overlay);

    const mobile = useMobileSelector();
    overlay.classList.toggle("mobile-select-mode", mobile);
    overlay.classList.toggle("desktop-select-mode", !mobile);
    return overlay;
  }

  function fitDesktopSelector() {
    frameId = 0;
    const metrics = viewportMetrics();
    ROOT.style.setProperty("--neon-viewport-width", `${metrics.width}px`);
    ROOT.style.setProperty("--neon-viewport-height", `${metrics.height}px`);
    ROOT.style.setProperty("--neon-viewport-left", `${metrics.offsetLeft}px`);
    ROOT.style.setProperty("--neon-viewport-top", `${metrics.offsetTop}px`);

    const overlay = mountSelectorAtDocumentLevel();
    const panel = document.getElementById("desktopCharacterPanel");
    if (!overlay || !panel) return;

    if (useMobileSelector()) {
      panel.style.removeProperty("--desktop-selector-scale");
      return;
    }

    // Measure at the original 100% design scale, then scale only when the
    // visible browser height is shorter than the selector's natural height.
    panel.style.setProperty("--desktop-selector-scale", "1");
    const naturalWidth = Math.max(panel.scrollWidth, panel.offsetWidth, 1);
    const naturalHeight = Math.max(panel.scrollHeight, panel.offsetHeight, 1);
    const horizontalRoom = Math.max(320, metrics.width - 24);
    const verticalRoom = Math.max(320, metrics.height - 18);
    const scale = Math.min(1, horizontalRoom / naturalWidth, verticalRoom / naturalHeight);

    // Avoid excessive floating-point churn during ResizeObserver callbacks.
    panel.style.setProperty("--desktop-selector-scale", String(Math.floor(scale * 1000) / 1000));
  }

  function requestFit() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(fitDesktopSelector);
  }

  function initializeResponsiveSelector() {
    const panel = document.getElementById("desktopCharacterPanel");
    mountSelectorAtDocumentLevel();
    requestFit();

    if (panel && "ResizeObserver" in window) {
      panelResizeObserver?.disconnect();
      panelResizeObserver = new ResizeObserver(requestFit);
      panelResizeObserver.observe(panel);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeResponsiveSelector, { once: true });
  } else {
    initializeResponsiveSelector();
  }

  window.addEventListener("load", requestFit, { once: true });
  window.addEventListener("resize", requestFit, { passive: true });
  window.addEventListener("orientationchange", requestFit, { passive: true });
  window.visualViewport?.addEventListener("resize", requestFit, { passive: true });
  window.visualViewport?.addEventListener("scroll", requestFit, { passive: true });

  window.NeonResponsiveLayout = Object.freeze({ requestFit, fitDesktopSelector });
})();
