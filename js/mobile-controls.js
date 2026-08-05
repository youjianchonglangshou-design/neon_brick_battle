(() => {
  const STORAGE_KEY = "neon-mobile-virtual-controls-v90";
  const byId = (id) => document.getElementById(id);

  const root = byId("mobileVirtualControls");
  const joystickZone = byId("virtualJoystickZone");
  const joystickBase = byId("virtualJoystickBase");
  const joystickKnob = byId("virtualJoystickKnob");
  const control = byId("virtualControlsControl");
  const toggle = byId("virtualControlsToggle");

  const axis = {
    active: false,
    x: 0,
    y: 0,
    magnitude: 0,
    pointerId: null,
  };

  let enabled = false;
  let mobileCapable = false;

  function isMobileControlDevice() {
    const coarsePointer = Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
    const touch = Number(navigator.maxTouchPoints || 0) > 0;
    const narrow = Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 760;
    return Boolean(touch && (coarsePointer || narrow));
  }

  function readPreference() {
    try {
      return window.localStorage?.getItem(STORAGE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function writePreference(value) {
    try {
      window.localStorage?.setItem(STORAGE_KEY, value ? "1" : "0");
    } catch (_) {
      // Restricted storage must not disable gameplay.
    }
  }

  function resetAxis() {
    axis.active = false;
    axis.x = 0;
    axis.y = 0;
    axis.magnitude = 0;
    axis.pointerId = null;
    if (joystickKnob) joystickKnob.style.transform = "translate3d(0,0,0)";
  }

  function syncPreference(preferred = readPreference()) {
    mobileCapable = isMobileControlDevice();
    enabled = Boolean(mobileCapable && preferred);

    if (toggle) {
      toggle.checked = enabled;
      toggle.disabled = !mobileCapable;
    }
    if (control) {
      control.hidden = !mobileCapable;
      control.classList.toggle("is-active", enabled);
      control.setAttribute("aria-pressed", String(enabled));
      control.setAttribute("aria-disabled", String(!mobileCapable));
    }
    if (root) {
      root.hidden = !enabled;
      root.setAttribute("aria-hidden", String(!enabled));
    }

    document.body.classList.toggle("mobile-virtual-controls-capable", mobileCapable);
    document.body.classList.toggle("virtual-controls-enabled", enabled);

    if (!enabled) resetAxis();
    if (window.AirHockeyGame?.pointer) window.AirHockeyGame.pointer.active = false;
    return enabled;
  }

  function getJoystickGeometry() {
    const rect = joystickBase?.getBoundingClientRect?.();
    if (!rect || !rect.width || !rect.height) return null;
    return {
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      radius: Math.max(18, Math.min(rect.width, rect.height) * 0.34),
    };
  }

  function updateAxisFromPointer(event) {
    const geometry = getJoystickGeometry();
    if (!geometry) return;

    let dx = event.clientX - geometry.centerX;
    let dy = event.clientY - geometry.centerY;
    const distance = Math.hypot(dx, dy);
    const limitedDistance = Math.min(distance, geometry.radius);

    if (distance > 0.001) {
      dx = (dx / distance) * limitedDistance;
      dy = (dy / distance) * limitedDistance;
    } else {
      dx = 0;
      dy = 0;
    }

    axis.x = dx / geometry.radius;
    axis.y = dy / geometry.radius;
    axis.magnitude = Math.min(1, limitedDistance / geometry.radius);
    axis.active = true;

    if (joystickKnob) {
      joystickKnob.style.transform = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0)`;
    }
  }

  function beginJoystick(event) {
    if (!enabled || !mobileCapable) return;
    event.preventDefault();
    event.stopPropagation();

    axis.pointerId = event.pointerId;
    joystickZone?.setPointerCapture?.(event.pointerId);
    updateAxisFromPointer(event);

    const gameState = window.AirHockeyGame?.state?.gameState;
    const states = window.AirHockeyConfig?.GAME_STATE;
    if (states && (gameState === states.READY || gameState === states.PAUSED) && !document.body.classList.contains("pause-open")) {
      byId("startButton")?.click();
    }
  }

  function moveJoystick(event) {
    if (!enabled || axis.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    updateAxisFromPointer(event);
  }

  function endJoystick(event) {
    if (axis.pointerId !== null && event.pointerId !== axis.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    try { joystickZone?.releasePointerCapture?.(event.pointerId); } catch (_) { /* already released */ }
    resetAxis();
  }

  function updatePresentation({ gameState, transitioning } = {}) {
    const states = window.AirHockeyConfig?.GAME_STATE || {};
    const gameOver = gameState === states.GAME_OVER;
    const selectorOpen = document.body.classList.contains("character-select-open");
    const transitionOpen = document.body.classList.contains("challenge-transition-open");
    const pauseOpen = document.body.classList.contains("pause-open");
    const visible = Boolean(enabled && !selectorOpen && !transitionOpen && !transitioning && !gameOver && !pauseOpen);

    document.body.classList.toggle("virtual-controls-visible", visible);
    if (root) root.setAttribute("aria-hidden", String(!visible));
    if (!visible || gameState !== states.PLAYING) resetAxis();
  }

  joystickZone?.addEventListener("pointerdown", beginJoystick, { passive: false });
  joystickZone?.addEventListener("pointermove", moveJoystick, { passive: false });
  joystickZone?.addEventListener("pointerup", endJoystick, { passive: false });
  joystickZone?.addEventListener("pointercancel", endJoystick, { passive: false });
  joystickZone?.addEventListener("lostpointercapture", resetAxis);

  toggle?.addEventListener("change", () => {
    const requested = Boolean(toggle.checked);
    writePreference(requested);
    syncPreference(requested);
  });

  window.addEventListener("blur", resetAxis);
  window.addEventListener("resize", () => syncPreference(readPreference()), { passive: true });
  window.addEventListener("orientationchange", () => {
    resetAxis();
    syncPreference(readPreference());
  }, { passive: true });

  window.AirHockeyMobileControls = {
    isCapable: () => mobileCapable,
    isEnabled: () => enabled,
    getAxis: () => ({
      active: Boolean(enabled && axis.active),
      x: axis.x,
      y: axis.y,
      magnitude: axis.magnitude,
    }),
    reset: resetAxis,
    syncPreference,
    updatePresentation,
  };

  syncPreference(readPreference());
})();
