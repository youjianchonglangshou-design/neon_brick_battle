// 角色大頭貼集中設定（v52）
// - PORTRAITS：選角畫面與大絕凍結 HUD 的角色頭像路徑。
// - 這支會在遊戲開始前主動 preload + decode，避免第一次大絕時才解碼圖片造成卡頓。
// - 日後要換圖，只改這支檔案的 src 即可。
// - 建議正式遊戲使用 thumb/ 192 x 192；原本 512 x 512 保留作 fullSrc 備份。

(() => {
  const BASE_PATH = "js/media/";
  const THUMB_PATH = `${BASE_PATH}thumb/`;

  const PORTRAITS = {
    fire: {
      src: `${THUMB_PATH}fire.jpg`,
      fullSrc: `${BASE_PATH}fire.jpg`,
      alt: "弗雷姆｜熔岩光束",
    },
    swap: {
      src: `${THUMB_PATH}swap.jpg`,
      fullSrc: `${BASE_PATH}swap.jpg`,
      alt: "席夫特｜量子換位",
    },
    matrix: {
      src: `${THUMB_PATH}matrix.jpg`,
      fullSrc: `${BASE_PATH}matrix.jpg`,
      alt: "梅崔克斯｜矩陣修復",
    },
    clone: {
      src: `${THUMB_PATH}clone.jpg`,
      fullSrc: `${BASE_PATH}clone.jpg`,
      alt: "艾可｜影分身術",
    },
    virus: {
      src: `${THUMB_PATH}virus.jpg`,
      fullSrc: `${BASE_PATH}virus.jpg`,
      alt: "葛利奇｜駭客毒素",
    },
    sniper: {
      src: `${THUMB_PATH}sniper.jpg`,
      fullSrc: `${BASE_PATH}sniper.jpg`,
      alt: "沃伊德｜蟲洞轟炸",
    },
  };

  const imageCache = new Map();
  const loadState = new Map();
  let allReadyPromise = null;

  function get(id) {
    return PORTRAITS?.[id]?.src || "";
  }

  function getAlt(id) {
    return PORTRAITS?.[id]?.alt || "角色頭像";
  }

  function loadOne(id) {
    const item = PORTRAITS?.[id];
    if (!item?.src) return Promise.resolve(false);
    if (loadState.get(id)?.promise) return loadState.get(id).promise;

    const img = new Image();
    img.decoding = "async";
    img.loading = "eager";
    img.src = item.src;
    imageCache.set(id, img);

    const promise = new Promise((resolve) => {
      const markLoaded = () => {
        loadState.set(id, { loaded: true, failed: false, promise });
        resolve(true);
      };
      const markFailed = () => {
        loadState.set(id, { loaded: false, failed: true, promise });
        resolve(false);
      };

      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === "function") {
          img.decode().then(markLoaded).catch(markLoaded);
        } else {
          markLoaded();
        }
        return;
      }

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(markLoaded).catch(markLoaded);
        } else {
          markLoaded();
        }
      };
      img.onerror = markFailed;
    });

    loadState.set(id, { loaded: false, failed: false, promise });
    return promise;
  }

  function warmup(ids = Object.keys(PORTRAITS)) {
    const list = Array.isArray(ids) ? ids : Object.keys(PORTRAITS);
    const unique = [...new Set(list.filter((id) => PORTRAITS[id]))];
    if (!unique.length) return Promise.resolve([]);
    return Promise.allSettled(unique.map(loadOne));
  }

  function warmupAll() {
    if (!allReadyPromise) allReadyPromise = warmup(Object.keys(PORTRAITS));
    return allReadyPromise;
  }

  function isLoaded(id) {
    const state = loadState.get(id);
    return Boolean(state?.loaded);
  }

  function hasFailed(id) {
    const state = loadState.get(id);
    return Boolean(state?.failed);
  }

  function whenReady(id) {
    if (!PORTRAITS[id]) return Promise.resolve(false);
    return loadOne(id);
  }

  // 立即開始預載；requestIdleCallback 只是避免阻塞首屏。
  const boot = () => warmupAll();
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(boot, { timeout: 800 });
  } else {
    setTimeout(boot, 0);
  }

  window.AirHockeyCharacterPortraits = {
    BASE_PATH,
    THUMB_PATH,
    PORTRAITS,
    imageCache,
    get,
    getAlt,
    loadOne,
    warmup,
    warmupAll,
    isLoaded,
    hasFailed,
    whenReady,
  };
})();
