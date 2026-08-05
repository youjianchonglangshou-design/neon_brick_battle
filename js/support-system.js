(() => {
  const STORAGE_KEY = "neon-support-character-v91";
  const DEFAULT_IDS = ["fire", "swap", "matrix", "clone", "virus", "sniper"];
  const state = {
    player: { characterId: null, used: false },
    ai: { characterId: null, used: false },
  };

  const AI_WEIGHTS = {
    fire: ["swap", "virus"],
    swap: ["fire", "sniper"],
    matrix: ["fire", "clone"],
    clone: ["virus", "fire"],
    virus: ["sniper", "clone"],
    sniper: ["swap", "virus"],
  };

  function ids() {
    const source = window.AirHockeyCharacters?.CHARACTER_IDS;
    return Array.isArray(source) && source.length ? [...source] : [...DEFAULT_IDS];
  }

  function validate(mainId, supportId) {
    return Boolean(supportId && supportId !== mainId && ids().includes(supportId));
  }

  function firstLegal(mainId, preferred = null) {
    const legal = ids().filter((id) => id !== mainId);
    if (preferred && legal.includes(preferred)) return preferred;
    return legal[0] || null;
  }

  function readSavedPlayerChoice() {
    try { return window.localStorage?.getItem(STORAGE_KEY) || null; } catch (_) { return null; }
  }

  function savePlayerChoice(characterId) {
    try { window.localStorage?.setItem(STORAGE_KEY, characterId || ""); } catch (_) { /* optional */ }
  }

  function setChoice(side, characterId, mainId = null, options = {}) {
    const key = side === "ai" ? "ai" : "player";
    const currentMain = mainId || window.AirHockeyGame?.getCharacterId?.(key);
    const next = validate(currentMain, characterId) ? characterId : firstLegal(currentMain, characterId);
    state[key].characterId = next;
    if (options.resetUsed !== false) state[key].used = false;
    if (key === "player" && options.persist !== false) savePlayerChoice(next);
    return next;
  }

  function ensureChoice(side, mainId = null) {
    const key = side === "ai" ? "ai" : "player";
    const currentMain = mainId || window.AirHockeyGame?.getCharacterId?.(key);
    const preferred = key === "player" ? (state.player.characterId || readSavedPlayerChoice()) : state.ai.characterId;
    return setChoice(key, preferred, currentMain, { resetUsed: false, persist: key === "player" });
  }

  function autoSelectAi(mainId, randomRatio = 0.3) {
    const legal = ids().filter((id) => id !== mainId);
    if (!legal.length) return null;
    const weighted = (AI_WEIGHTS[mainId] || []).filter((id) => legal.includes(id));
    const useRandom = Math.random() < randomRatio || !weighted.length;
    const pool = useRandom ? legal : [...weighted, ...weighted, ...legal];
    const selected = pool[Math.floor(Math.random() * pool.length)] || legal[0];
    state.ai.characterId = selected;
    state.ai.used = false;
    return selected;
  }

  function getChoice(side) {
    return state[side === "ai" ? "ai" : "player"].characterId;
  }

  function isUsed(side) {
    return Boolean(state[side === "ai" ? "ai" : "player"].used);
  }

  function markUsed(side) {
    state[side === "ai" ? "ai" : "player"].used = true;
  }

  function resetMatch(side = null) {
    const targets = side ? [side === "ai" ? "ai" : "player"] : ["player", "ai"];
    targets.forEach((key) => { state[key].used = false; });
  }

  function getCharacter(side) {
    const id = getChoice(side);
    return window.AirHockeyCharacters?.CHARACTER_DATA?.[id] || null;
  }

  window.AirHockeySupportSystem = {
    state,
    validate,
    firstLegal,
    setChoice,
    ensureChoice,
    autoSelectAi,
    getChoice,
    getCharacter,
    isUsed,
    markUsed,
    resetMatch,
  };
})();
