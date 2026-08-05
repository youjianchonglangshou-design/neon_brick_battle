(() => {
  const byId = (id) => document.getElementById(id);
  const root = byId("ultimateCluster");
  const mainButton = byId("mainUltimateButton");
  const supportButton = byId("supportUltimateButton");
  const mainState = byId("mainUltimateState");
  const supportState = byId("supportUltimateState");
  const supportPortrait = byId("supportUltimatePortrait");
  const chainLabel = byId("ultimateChainLabel");
  const rageValue = byId("ultimateRageValue");
  const lamps = [byId("ragePoint1"), byId("ragePoint2")];
  let handlers = {};
  let lastViewModel = null;
  let lastPortraitId = null;

  function isEditableTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || target.isContentEditable;
  }

  function bind(nextHandlers = {}) {
    handlers = { ...handlers, ...nextHandlers };
  }

  function invoke(name, event) {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    const fn = handlers[name];
    if (typeof fn === "function") fn(event);
  }

  mainButton?.addEventListener("pointerdown", (event) => event.stopPropagation());
  supportButton?.addEventListener("pointerdown", (event) => event.stopPropagation());
  mainButton?.addEventListener("click", (event) => invoke("onMain", event));
  supportButton?.addEventListener("click", (event) => invoke("onSupport", event));

  window.addEventListener("keydown", (event) => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || isEditableTarget(event.target)) return;
    if (document.body.classList.contains("pause-open")) return;
    if (event.code === "Space") {
      event.preventDefault();
      invoke("onMain", event);
    } else if (event.code === "KeyB") {
      invoke("onSupport", event);
    } else if (event.code === "KeyF") {
      invoke("onTestRage", event);
    }
  });

  function applyPortrait(characterId) {
    if (!supportPortrait || characterId === lastPortraitId) return;
    lastPortraitId = characterId || null;
    supportPortrait.setAttribute("aria-label", characterId ? "支援角色頭像" : "");
    const renderer = window.AirHockeyAvatarRenderer;
    if (typeof renderer?.apply === "function" && characterId) {
      renderer.apply(supportPortrait, characterId);
      return;
    }
    const src = window.AirHockeyCharacterPortraits?.get?.(characterId) || "";
    if (src) supportPortrait.src = src;
  }

  function setLamp(lamp, ratio, index) {
    if (!lamp) return;
    const safe = Math.max(0, Math.min(1, Number(ratio) || 0));
    lamp.style.setProperty("--point-fill", `${Math.round(safe * 360)}deg`);
    lamp.classList.toggle("full", safe >= 0.999);
    lamp.classList.toggle("partial", safe > 0 && safe < 0.999);
    lamp.setAttribute("aria-label", `怒氣第 ${index + 1} 點 ${Math.round(safe * 100)}%`);
  }

  function update(vm = {}) {
    lastViewModel = vm;
    if (!root) return;
    const visible = Boolean(vm.visible) && vm.gameState === "playing" && !document.body.classList.contains("character-select-open");
    root.hidden = !visible;
    root.setAttribute("aria-hidden", String(!visible));
    if (!visible) return;

    const [r1, r2] = vm.pointRatios || [0, 0];
    setLamp(lamps[0], r1, 0);
    setLamp(lamps[1], r2, 1);
    if (rageValue) rageValue.textContent = `${Math.round(vm.rageValue || 0)} / ${Math.round(vm.rageMax || 200)}`;

    root.style.setProperty("--main-ult-color", vm.main?.color || "#ffc94d");
    root.style.setProperty("--support-ult-color", vm.support?.color || "#38e8ff");
    root.classList.toggle("chain-ready", (vm.rageValue || 0) >= 200 && !vm.activeSource);
    root.classList.toggle("chain-queued", Boolean(vm.queuedSource));
    root.classList.toggle("casting", Boolean(vm.activeSource));

    const mainQueued = vm.queuedSource === "main";
    const supportQueued = vm.queuedSource === "support";
    const mainCasting = vm.activeSource === "main";
    const supportCasting = vm.activeSource === "support";

    if (mainButton) {
      mainButton.disabled = !vm.canCastMain && !vm.canQueueMain;
      mainButton.classList.toggle("ready", Boolean(vm.canCastMain));
      mainButton.classList.toggle("casting", mainCasting);
      mainButton.classList.toggle("next", mainQueued);
      mainButton.setAttribute("aria-label", vm.main?.ariaLabel || "施放主戰大絕招");
      mainButton.title = `${vm.main?.name || "主戰角色"}｜${vm.main?.ultName || "大絕招"}`;
    }
    if (mainState) mainState.textContent = mainQueued ? "NEXT" : mainCasting ? "CAST" : vm.canCastMain ? "READY" : `${Math.round(Math.min(100, vm.rageValue || 0))}%`;

    if (supportButton) {
      const used = Boolean(vm.support?.used);
      supportButton.disabled = used || (!vm.canCastSupport && !vm.canQueueSupport);
      supportButton.classList.toggle("ready", Boolean(vm.canCastSupport));
      supportButton.classList.toggle("used", used);
      supportButton.classList.toggle("casting", supportCasting);
      supportButton.classList.toggle("next", supportQueued);
      supportButton.setAttribute("aria-label", vm.support?.ariaLabel || "施放支援大絕招");
      supportButton.title = `${vm.support?.name || "支援角色"}｜${vm.support?.ultName || "大絕招"}`;
    }
    if (supportState) supportState.textContent = vm.support?.used ? "USED" : supportQueued ? "NEXT" : supportCasting ? "CAST" : vm.canCastSupport ? "READY" : "SUP";
    applyPortrait(vm.support?.characterId);

    if (chainLabel) {
      const text = vm.queuedSource ? "CHAIN ×2" : (vm.rageValue || 0) >= 200 ? "CHAIN READY" : "";
      chainLabel.textContent = text;
      chainLabel.classList.toggle("show", Boolean(text));
    }
  }

  function setVisible(value) {
    if (!root) return;
    root.hidden = !value;
    root.setAttribute("aria-hidden", String(!value));
  }

  window.addEventListener("neon-render-telemetry", (event) => {
    const tier = event.detail?.qualityTierId;
    const safe = tier === "safe" || tier === "emergency";
    document.body.classList.toggle("render-quality-safe", safe);
  });

  window.AirHockeyUltimateHUD = { bind, update, setVisible, getLastViewModel: () => lastViewModel };
})();
