// 角色頭像 DOM 渲染器（v52）
// - 專門負責把角色大頭貼塞進選角卡與大絕 HUD。
// - 使用 <img> 節點，不再用 CSS background-image，避免大絕動畫當下觸發背景圖解碼 / 重合成。
// - 預設使用 js/media/thumb/*.jpg 的 192px 小圖；要改圖路徑請改 character-portraits.js。

(() => {
  const IMG_CLASS = "character-portrait-img";

  function getPortraitApi() {
    return window.AirHockeyCharacterPortraits || null;
  }

  function getChildImg(el) {
    if (!el) return null;
    return Array.from(el.children || []).find((node) => node?.classList?.contains(IMG_CLASS)) || null;
  }

  function removeTextNodes(el) {
    if (!el) return;
    for (const node of Array.from(el.childNodes || [])) {
      if (node.nodeType === Node.TEXT_NODE) node.remove();
    }
  }

  function clear(el) {
    if (!el) return false;
    el.classList.remove("has-character-portrait");
    el.style.removeProperty("--char-portrait");
    el.removeAttribute("aria-label");
    const img = getChildImg(el);
    if (img) img.remove();
    return false;
  }

  function apply(el, id, options = {}) {
    if (!el || !id || id === "random") return clear(el);

    const portraits = getPortraitApi();
    const src = portraits?.get?.(id) || portraits?.PORTRAITS?.[id]?.src || "";
    if (!src) return clear(el);

    const requireLoaded = Boolean(options.requireLoaded);
    const ready = !requireLoaded || !portraits?.isLoaded || portraits.isLoaded(id);
    if (!ready) return clear(el);

    el.classList.add("has-character-portrait");
    el.style.removeProperty("--char-portrait");
    el.setAttribute("aria-label", portraits?.getAlt?.(id) || "角色頭像");
    removeTextNodes(el);

    let img = getChildImg(el);
    if (!img) {
      img = new Image();
      img.className = IMG_CLASS;
      img.decoding = "async";
      img.loading = "eager";
      img.draggable = false;
      img.setAttribute("aria-hidden", "true");
      el.appendChild(img);
    }

    if (img.getAttribute("src") !== src) img.src = src;
    return true;
  }

  function warmup(ids) {
    const portraits = getPortraitApi();
    if (!portraits) return Promise.resolve([]);
    if (Array.isArray(ids) && typeof portraits.warmup === "function") return portraits.warmup(ids);
    if (typeof portraits.warmupAll === "function") return portraits.warmupAll();
    return Promise.resolve([]);
  }

  window.AirHockeyAvatarRenderer = {
    IMG_CLASS,
    apply,
    clear,
    warmup,
  };
})();
