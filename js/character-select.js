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
