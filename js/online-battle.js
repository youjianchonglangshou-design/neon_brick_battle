(() => {
  "use strict";

  const get = (id) => document.getElementById(id);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const overlay = get("onlineRoomOverlay");
  if (!overlay) return;

  const desktopTrigger = get("onlineBattleButton");
  const mobileTrigger = get("mobileOnlineBattleButton");
  const backdrop = get("onlineRoomBackdrop");
  const closeButton = get("onlineRoomCloseButton");
  const createTab = get("onlineCreateTab");
  const joinTab = get("onlineJoinTab");
  const createView = get("onlineCreateView");
  const joinView = get("onlineJoinView");
  const createIntro = get("onlineCreateIntro");
  const hostLobby = get("onlineHostLobby");
  const guestLobby = get("onlineGuestLobby");
  const createRoomButton = get("onlineCreateRoomButton");
  const roomOutput = get("onlineGeneratedRoom");
  const passwordOutput = get("onlineGeneratedPassword");
  const joinedRoomOutput = get("onlineJoinedRoom");
  const copyRoomButton = get("onlineCopyRoomButton");
  const shareRoomButton = get("onlineShareRoomButton");
  const copyStatus = get("onlineCopyStatus");
  const regenerateButton = get("onlineRegenerateRoomButton");
  const cancelButton = get("onlineCancelRoomButton");
  const leaveButton = get("onlineLeaveRoomButton");
  const joinForm = get("onlineJoinForm");
  const joinButton = get("onlineJoinRoomButton");
  const joinRoomInput = get("onlineJoinRoomCode");
  const refreshRoomListButton = get("onlineRefreshRoomList");
  const joinPasswordInput = get("onlineJoinPassword");
  const joinStatus = get("onlineJoinStatus");
  const guestStatus = get("onlineGuestStatus");

  const SESSION_KEY = "neonBrickOnlineSessionV1";
  const WORKER_QUERY_KEY = "onlineWorker";
  const WORKER_META_NAME = "neon-online-worker";
  const MAX_RECONNECT_ATTEMPTS = 7;

  let activeTrigger = null;
  let currentRoom = null;
  let currentSession = null;
  let currentRoomState = null;
  let socket = null;
  let socketGeneration = 0;
  let reconnectTimer = 0;
  let reconnectAttempts = 0;
  let manualDisconnect = false;
  let statusTimer = 0;
  let workerBaseUrl = resolveWorkerBaseUrl();
  let characterLobbyEntered = false;
  let lastPublishedLobbySignature = "";
  let battleStartRequested = false;
  let activeMatch = null;
  let lastHeartbeatSentAt = 0;
  let heartbeatTimer = 0;
  let roomListTimer = 0;
  let roomListLoading = false;
  let availableRooms = [];

  function normalizeWorkerBaseUrl(value) {
    const raw = String(value || "").trim().replace(/\/+$/, "");
    if (!raw || /YOUR-|REPLACE|EXAMPLE/i.test(raw)) return "";
    try {
      const url = new URL(raw);
      const local = ["localhost", "127.0.0.1", "0.0.0.0"].includes(url.hostname);
      if (url.protocol !== "https:" && !(local && url.protocol === "http:")) return "";
      return `${url.protocol}//${url.host}${url.pathname.replace(/\/$/, "")}`;
    } catch (_) {
      return "";
    }
  }

  function resolveWorkerBaseUrl() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeWorkerBaseUrl(params.get(WORKER_QUERY_KEY));
    if (fromQuery) {
      try { window.localStorage.setItem("neonOnlineWorkerBaseUrl", fromQuery); } catch (_) {}
      return fromQuery;
    }

    const fromMeta = normalizeWorkerBaseUrl(
      document.querySelector(`meta[name="${WORKER_META_NAME}"]`)?.content
    );
    if (fromMeta) return fromMeta;

    try {
      return normalizeWorkerBaseUrl(window.localStorage.getItem("neonOnlineWorkerBaseUrl"));
    } catch (_) {
      return "";
    }
  }

  function workerSetupMessage() {
    return "尚未設定 Cloudflare Worker 網址。部署 cloudflare-worker 後，把 workers.dev 網址填入 index.html 的 neon-online-worker。";
  }

  function requireWorker(statusTarget = "join") {
    workerBaseUrl = resolveWorkerBaseUrl();
    if (workerBaseUrl) return true;
    if (statusTarget === "copy") setCopyStatus(workerSetupMessage(), 0);
    else setJoinStatus(workerSetupMessage(), "error");
    return false;
  }

  function setExpanded(expanded) {
    [desktopTrigger, mobileTrigger].forEach((button) => {
      button?.setAttribute("aria-expanded", String(expanded));
    });
  }

  function clearTemporaryStatus() {
    if (statusTimer) window.clearTimeout(statusTimer);
    statusTimer = 0;
  }

  function setCopyStatus(message, timeout = 2200) {
    clearTemporaryStatus();
    if (copyStatus) copyStatus.textContent = message;
    if (message && timeout > 0) {
      statusTimer = window.setTimeout(() => {
        if (copyStatus) copyStatus.textContent = "";
        statusTimer = 0;
      }, timeout);
    }
  }

  function setJoinStatus(message, state = "neutral") {
    if (!joinStatus) return;
    joinStatus.textContent = message;
    joinStatus.classList.toggle("is-error", state === "error");
    joinStatus.classList.toggle("is-valid", state === "valid");
  }

  function setGuestStatus(message, state = "valid") {
    if (!guestStatus) return;
    guestStatus.textContent = message;
    guestStatus.classList.toggle("is-error", state === "error");
    guestStatus.classList.toggle("is-valid", state === "valid");
  }

  function setButtonLoading(button, loading, loadingText) {
    if (!button) return;
    if (loading) {
      if (!button.dataset.originalText) button.dataset.originalText = button.textContent;
      button.textContent = loadingText;
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
    } else {
      button.textContent = button.dataset.originalText || button.textContent;
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  }

  function switchTab(tabName, { focus = true } = {}) {
    const createActive = tabName !== "join";
    createTab?.classList.toggle("active", createActive);
    joinTab?.classList.toggle("active", !createActive);
    createTab?.setAttribute("aria-selected", String(createActive));
    joinTab?.setAttribute("aria-selected", String(!createActive));
    createView?.classList.toggle("active", createActive);
    joinView?.classList.toggle("active", !createActive);
    if (createView) createView.hidden = !createActive;
    if (joinView) joinView.hidden = createActive;
    if (createActive) stopRoomListPolling();
    else {
      refreshRoomList({ silent: true });
      startRoomListPolling();
    }
    if (focus) (createActive ? createTab : joinRoomInput)?.focus?.();
  }

  function openOnlineRoom(event) {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    activeTrigger = event?.currentTarget || desktopTrigger || mobileTrigger;
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("online-room-open");
    setExpanded(true);
    if (currentSession?.role === "guest") switchTab("join", { focus: false });
    else switchTab("create", { focus: false });
    window.requestAnimationFrame(() => closeButton?.focus());
  }

  function closeOnlineRoom() {
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("online-room-open");
    setExpanded(false);
    clearTemporaryStatus();
    stopRoomListPolling();
    activeTrigger?.focus?.();
    activeTrigger = null;
  }

  function showHostLobby(room) {
    currentRoom = room;
    if (roomOutput) roomOutput.textContent = room.code;
    if (passwordOutput) passwordOutput.textContent = room.password || "----";
    if (createIntro) createIntro.hidden = true;
    if (hostLobby) hostLobby.hidden = false;
    if (guestLobby) guestLobby.hidden = true;
    if (joinForm) joinForm.hidden = false;
    setCopyStatus("");
  }

  function showGuestLobby(room) {
    currentRoom = room;
    if (joinedRoomOutput) joinedRoomOutput.textContent = room.code;
    if (joinForm) joinForm.hidden = true;
    if (guestLobby) guestLobby.hidden = false;
    if (hostLobby) hostLobby.hidden = true;
    if (createIntro) createIntro.hidden = false;
  }

  function resetRoomUi() {
    characterLobbyEntered = false;
    lastPublishedLobbySignature = "";
    battleStartRequested = false;
    activeMatch = null;
    window.NeonOnlineCharacterLobby?.exit?.();
    currentRoom = null;
    currentRoomState = null;
    if (hostLobby) hostLobby.hidden = true;
    if (guestLobby) guestLobby.hidden = true;
    if (createIntro) createIntro.hidden = false;
    if (joinForm) joinForm.hidden = false;
    if (roomOutput) roomOutput.textContent = "NBR-XXXXXX";
    if (passwordOutput) passwordOutput.textContent = "----";
    if (joinedRoomOutput) joinedRoomOutput.textContent = "NBR-XXXXXX";
    setCopyStatus("");
    setJoinStatus("從清單選擇房主告訴你的房號，再輸入 4 位數密碼。", "neutral");
    setGuestStatus("已離開房間。", "neutral");
    updateAllSlots(null);
    updateTriggerState();
  }

  function updateTriggerState() {
    [desktopTrigger, mobileTrigger].forEach((button) => {
      if (!button) return;
      button.classList.toggle("is-connected", Boolean(currentSession));
      const hint = button.querySelector(":scope > small");
      if (hint) hint.textContent = currentSession?.code || "建立／加入房間";
    });
  }

  function normalizeRoomCode(value) {
    const raw = String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const token = raw.startsWith("NBR") ? raw.slice(3) : raw;
    return token.slice(0, 6) ? `NBR-${token.slice(0, 6)}` : "";
  }

  function stopRoomListPolling() {
    if (roomListTimer) window.clearInterval(roomListTimer);
    roomListTimer = 0;
  }

  function startRoomListPolling() {
    stopRoomListPolling();
    roomListTimer = window.setInterval(() => {
      if (!overlay.classList.contains("show") || joinView?.hidden || currentSession) return;
      refreshRoomList({ silent: true });
    }, 4000);
  }

  function renderRoomOptions(rooms, preferredCode = "") {
    if (!joinRoomInput) return;
    const previous = preferredCode || joinRoomInput.value || "";
    const safeRooms = (Array.isArray(rooms) ? rooms : [])
      .filter((room) => /^NBR-[A-Z2-9]{6}$/.test(String(room?.code || "")))
      .slice(0, 50);
    availableRooms = safeRooms;
    joinRoomInput.textContent = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = safeRooms.length ? "請選擇房主告訴你的房號" : "目前沒有可加入的房間";
    joinRoomInput.appendChild(placeholder);
    for (const room of safeRooms) {
      const option = document.createElement("option");
      option.value = room.code;
      const ageMinutes = Math.max(0, Math.floor((Date.now() - Number(room.createdAt || Date.now())) / 60000));
      option.textContent = ageMinutes > 0 ? `${room.code}｜建立 ${ageMinutes} 分鐘` : `${room.code}｜剛建立`;
      joinRoomInput.appendChild(option);
    }
    if (safeRooms.some((room) => room.code === previous)) joinRoomInput.value = previous;
    else if (safeRooms.length === 1) joinRoomInput.value = safeRooms[0].code;
  }

  async function refreshRoomList({ silent = false } = {}) {
    if (roomListLoading || currentSession || !requireWorker("join")) return availableRooms;
    roomListLoading = true;
    if (refreshRoomListButton) {
      refreshRoomListButton.disabled = true;
      refreshRoomListButton.setAttribute("aria-busy", "true");
    }
    const previous = joinRoomInput?.value || "";
    if (!silent) setJoinStatus("正在讀取可加入的房間…", "neutral");
    try {
      const payload = await apiRequest("/api/rooms", { method: "GET" });
      renderRoomOptions(payload.rooms || [], previous);
      if (!silent) {
        setJoinStatus(
          availableRooms.length ? `找到 ${availableRooms.length} 個可加入房間，請選擇房號並輸入密碼。` : "目前沒有可加入房間，請房主先建立房間。",
          availableRooms.length ? "valid" : "neutral"
        );
      }
      return availableRooms;
    } catch (error) {
      renderRoomOptions([], previous);
      if (!silent) setJoinStatus(error?.message || "無法取得房間列表。", "error");
      return [];
    } finally {
      roomListLoading = false;
      if (refreshRoomListButton) {
        refreshRoomListButton.disabled = false;
        refreshRoomListButton.removeAttribute("aria-busy");
      }
    }
  }

  function updateJoinRoomInput() {
    if (!joinRoomInput || joinRoomInput.tagName === "SELECT") return;
    const cursorAtEnd = joinRoomInput.selectionStart === joinRoomInput.value.length;
    const normalized = normalizeRoomCode(joinRoomInput.value);
    joinRoomInput.value = normalized;
    if (cursorAtEnd) joinRoomInput.setSelectionRange(normalized.length, normalized.length);
  }

  function updatePasswordInput() {
    if (!joinPasswordInput) return;
    joinPasswordInput.value = joinPasswordInput.value.replace(/\D/g, "").slice(0, 4);
  }

  async function apiRequest(path, options = {}) {
    if (!workerBaseUrl) throw new Error(workerSetupMessage());
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(`${workerBaseUrl}${path}`, {
        mode: "cors",
        credentials: "omit",
        cache: "no-store",
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...(options.headers || {}),
        },
        signal: controller.signal,
      });
      let payload = null;
      try { payload = await response.json(); } catch (_) {}
      if (!response.ok) {
        const error = new Error(payload?.error || `Cloudflare 回應 ${response.status}`);
        error.status = response.status;
        error.payload = payload;
        throw error;
      }
      return payload || {};
    } catch (error) {
      if (error?.name === "AbortError") throw new Error("Cloudflare 連線逾時，請稍後再試。");
      throw error;
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function saveSession(session) {
    currentSession = session;
    try { window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (_) {}
    updateTriggerState();
  }

  function clearSession() {
    currentSession = null;
    try { window.sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
    updateTriggerState();
  }

  function loadSession() {
    try {
      const parsed = JSON.parse(window.sessionStorage.getItem(SESSION_KEY) || "null");
      if (!parsed || !parsed.code || !parsed.token || !["host", "guest"].includes(parsed.role)) return null;
      if (parsed.workerBaseUrl && workerBaseUrl && parsed.workerBaseUrl !== workerBaseUrl) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function socketUrl(session) {
    const url = new URL(workerBaseUrl);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    url.pathname = `${url.pathname.replace(/\/$/, "")}/api/rooms/${encodeURIComponent(session.code)}/ws`;
    url.search = new URLSearchParams({ token: session.token }).toString();
    return url.toString();
  }

  function stopReconnectTimer() {
    if (reconnectTimer) window.clearTimeout(reconnectTimer);
    reconnectTimer = 0;
  }

  function disconnectSocket({ manual = true } = {}) {
    manualDisconnect = manual;
    stopReconnectTimer();
    if (heartbeatTimer) window.clearInterval(heartbeatTimer);
    heartbeatTimer = 0;
    socketGeneration += 1;
    if (socket) {
      try { socket.close(1000, manual ? "Client leave" : "Reconnect"); } catch (_) {}
    }
    socket = null;
  }

  function connectSocket(session, { restored = false } = {}) {
    if (!session || !workerBaseUrl) return;
    disconnectSocket({ manual: false });
    manualDisconnect = false;
    const generation = ++socketGeneration;
    const ws = new WebSocket(socketUrl(session));
    socket = ws;

    setConnectionMessage(restored ? "正在恢復 Cloudflare 房間連線…" : "正在連接 Cloudflare Durable Object…", "neutral");

    ws.addEventListener("open", () => {
      if (generation !== socketGeneration) return;
      reconnectAttempts = 0;
      setConnectionMessage("WebSocket 已連線，正在同步房間狀態。", "valid");
      try { ws.send(JSON.stringify({ type: "request-state" })); } catch (_) {}
      if (heartbeatTimer) window.clearInterval(heartbeatTimer);
      heartbeatTimer = window.setInterval(() => {
        if (!socket || socket.readyState !== WebSocket.OPEN) return;
        lastHeartbeatSentAt = Date.now();
        try { socket.send("ping"); } catch (_) {}
      }, 15000);
    });

    ws.addEventListener("message", (event) => {
      if (generation !== socketGeneration) return;
      if (event.data === "pong") {
        const latency = lastHeartbeatSentAt ? Math.max(0, Date.now() - lastHeartbeatSentAt) : 0;
        window.dispatchEvent(new CustomEvent("neon-online-latency", { detail: { latency } }));
        return;
      }
      let message;
      try { message = JSON.parse(event.data); } catch (_) { return; }
      handleSocketMessage(message);
    });

    ws.addEventListener("close", (event) => {
      if (generation !== socketGeneration) return;
      socket = null;
      window.NeonOnlineGameBridge?.setPeerConnected?.(false);
      if (manualDisconnect || !currentSession) return;
      if ([4000, 4001, 4002, 4401, 4403, 4404].includes(event.code)) {
        const reason = event.reason || "房間已關閉或連線憑證失效。";
        handleTerminalDisconnect(reason);
        return;
      }
      scheduleReconnect();
    });

    ws.addEventListener("error", () => {
      if (generation !== socketGeneration) return;
      setConnectionMessage("WebSocket 暫時中斷，正在準備重新連線。", "error");
    });
  }

  function scheduleReconnect() {
    stopReconnectTimer();
    if (!currentSession) return;
    if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      setConnectionMessage("多次重連失敗。請確認 Worker 已部署，或重新建立／加入房間。", "error");
      return;
    }
    const delay = Math.min(12000, 900 * (2 ** reconnectAttempts));
    reconnectAttempts += 1;
    setConnectionMessage(`連線中斷，${Math.ceil(delay / 1000)} 秒後重新連線（${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}）。`, "error");
    reconnectTimer = window.setTimeout(() => connectSocket(currentSession, { restored: true }), delay);
  }

  function handleTerminalDisconnect(reason) {
    setConnectionMessage(reason, "error");
    characterLobbyEntered = false;
    lastPublishedLobbySignature = "";
    battleStartRequested = false;
    activeMatch = null;
    window.NeonOnlineCharacterLobby?.exit?.();
    clearSession();
    window.setTimeout(() => resetRoomUi(), 1600);
  }

  function getCharacterLobbyAdapter() {
    return window.NeonOnlineCharacterLobby || null;
  }

  function getGameAdapter() {
    return window.NeonOnlineGameBridge || null;
  }

  function sendSocket(payload) {
    if (!socket || socket.readyState !== WebSocket.OPEN) return false;
    try {
      socket.send(typeof payload === "string" ? payload : JSON.stringify(payload));
      return true;
    } catch (_) {
      return false;
    }
  }

  function resolvedMusicTrack() {
    return window.AirHockeyMusic?.getResolvedSelectedTrackId?.()
      || currentRoomState?.lobby?.host?.musicTrack
      || "fire";
  }

  function requestBattleStart(room = currentRoomState) {
    if (!currentSession || currentSession.role !== "host" || battleStartRequested) return false;
    if (!room?.hostConnected || !room?.guestConnected) return false;
    if (!room?.lobby?.host?.ready || !room?.lobby?.guest?.ready) return false;
    battleStartRequested = sendSocket({
      type: "start-battle",
      musicTrack: resolvedMusicTrack(),
    });
    if (battleStartRequested) setConnectionMessage("雙方已準備，正在建立即時戰鬥場。", "valid");
    return battleStartRequested;
  }

  function enterBattleFromPayload(payload = {}) {
    const match = payload.match || payload.room?.match;
    if (!currentSession || !match?.id) return false;
    if (activeMatch?.id === match.id && getGameAdapter()?.isActive?.()) return true;
    activeMatch = { ...match };
    battleStartRequested = true;
    closeOnlineRoom();
    getGameAdapter()?.beginBattle?.({
      role: currentSession.role,
      match,
      room: payload.room || currentRoomState || {},
      delayMs: Math.max(0, Number(payload.delayMs) || 0),
    });
    return true;
  }

  function resumeBattleFromRoom(room) {
    const match = room?.match;
    if (!match || !["countdown", "playing"].includes(match.status)) return false;
    const delayMs = match.status === "countdown"
      ? Math.max(0, Number(match.startAt) - Number(room.serverNow || Date.now()))
      : 0;
    return enterBattleFromPayload({ match, room, delayMs });
  }

  function sendInput(input) {
    if (!activeMatch?.id || currentSession?.role !== "guest") return false;
    return sendSocket({ type: "battle-input", matchId: activeMatch.id, input });
  }

  function sendSnapshot(snapshot) {
    if (!activeMatch?.id || currentSession?.role !== "host") return false;
    return sendSocket({ type: "battle-state", matchId: activeMatch.id, snapshot });
  }

  function sendSkill(source = "main") {
    if (!activeMatch?.id || currentSession?.role !== "guest") return false;
    return sendSocket({
      type: "battle-skill",
      matchId: activeMatch.id,
      source: source === "support" ? "support" : "main",
    });
  }

  function sendBattleEvent(event) {
    if (!activeMatch?.id || currentSession?.role !== "host") return false;
    return sendSocket({ type: "battle-event", matchId: activeMatch.id, event });
  }

  function finishBattle(winnerRole) {
    if (!activeMatch?.id || currentSession?.role !== "host") return false;
    return sendSocket({
      type: "battle-finished",
      matchId: activeMatch.id,
      winnerRole: winnerRole === "guest" ? "guest" : "host",
    });
  }

  function returnToLobby() {
    if (!currentSession) return false;
    return sendSocket({ type: "return-lobby", matchId: activeMatch?.id || null });
  }

  function ownLobbyEntry(room) {
    if (!currentSession || !room?.lobby) return null;
    return room.lobby[currentSession.role] || null;
  }

  function publishLobbySelection(selection = null, ready = null, { force = false } = {}) {
    if (!currentSession || !socket || socket.readyState !== WebSocket.OPEN) return false;
    const adapter = getCharacterLobbyAdapter();
    const resolvedSelection = selection || adapter?.getSelection?.() || null;
    const adapterState = adapter?.getState?.() || {};
    const resolvedReady = ready === null ? Boolean(adapterState.localReady) : Boolean(ready);
    if (!resolvedSelection?.main || !resolvedSelection?.support) return false;
    const payload = {
      type: "lobby-update",
      ready: resolvedReady,
      selection: {
        main: String(resolvedSelection.main),
        support: String(resolvedSelection.support),
      },
    };
    if (currentSession.role === "host") payload.musicTrack = resolvedMusicTrack();
    const signature = JSON.stringify(payload);
    if (!force && signature === lastPublishedLobbySignature) return true;
    try {
      socket.send(signature);
      lastPublishedLobbySignature = signature;
      adapter?.setReady?.(resolvedReady);
      return true;
    } catch (_) {
      setConnectionMessage("選角狀態傳送失敗，等待 WebSocket 重新連線。", "error");
      return false;
    }
  }

  function toggleReady() {
    const adapter = getCharacterLobbyAdapter();
    const state = adapter?.getState?.() || {};
    if (!currentRoomState?.hostConnected || !currentRoomState?.guestConnected) {
      setConnectionMessage("對手尚未連線，暫時不能準備。", "error");
      return false;
    }
    if (state.localReady && state.remoteReady) return false;
    const nextReady = !Boolean(state.localReady);
    return publishLobbySelection(adapter?.getSelection?.(), nextReady, { force: true });
  }

  function syncCharacterLobby(room) {
    if (!currentSession || !room) return;
    const bothConnected = Boolean(room.hostConnected && room.guestConnected);
    const adapter = getCharacterLobbyAdapter();
    if (!adapter) return;

    if (!bothConnected) {
      if (characterLobbyEntered) adapter.applyRoomState?.(room);
      return;
    }

    if (!characterLobbyEntered) {
      characterLobbyEntered = true;
      closeOnlineRoom();
      adapter.enter?.({ role: currentSession.role, code: currentSession.code, room });
    } else {
      adapter.applyRoomState?.(room);
    }

    const ownEntry = ownLobbyEntry(room);
    if (!ownEntry?.selection) {
      window.setTimeout(() => publishLobbySelection(adapter.getSelection?.(), false, { force: true }), 0);
    }

    if (resumeBattleFromRoom(room)) return;
    if (room.lobby?.host?.ready && room.lobby?.guest?.ready && currentSession.role === "host") {
      window.setTimeout(() => requestBattleStart(room), 80);
    } else if (!room.lobby?.host?.ready || !room.lobby?.guest?.ready) {
      battleStartRequested = false;
    }
  }

  function handleSocketMessage(message) {
    if (!message || typeof message !== "object") return;
    if (message.type === "welcome") {
      if (message.room) updateAllSlots(message.room);
      window.NeonOnlineGameBridge?.setPeerConnected?.(true);
      setConnectionMessage("Cloudflare 即時房間已連線。", "valid");
      return;
    }
    if (message.type === "room-state") {
      updateAllSlots(message.room);
      window.NeonOnlineGameBridge?.setPeerConnected?.(Boolean(message.room?.hostConnected && message.room?.guestConnected));
      resumeBattleFromRoom(message.room);
      return;
    }
    if (message.type === "battle-start") {
      if (message.room) updateAllSlots(message.room);
      enterBattleFromPayload(message);
      return;
    }
    if (message.type === "remote-input") {
      if (message.matchId === activeMatch?.id) getGameAdapter()?.applyRemoteInput?.(message.input);
      return;
    }
    if (message.type === "remote-skill") {
      if (message.matchId === activeMatch?.id) getGameAdapter()?.applyRemoteSkill?.(message.source);
      return;
    }
    if (message.type === "battle-state") {
      if (message.matchId === activeMatch?.id) getGameAdapter()?.applySnapshot?.(message.snapshot);
      return;
    }
    if (message.type === "battle-event") {
      if (message.matchId === activeMatch?.id) getGameAdapter()?.applyBattleEvent?.(message.event);
      return;
    }
    if (message.type === "battle-ended") {
      activeMatch = message.match || activeMatch;
      if (message.room) currentRoomState = message.room;
      getGameAdapter()?.handleBattleEnded?.(message);
      return;
    }
    if (message.type === "lobby-reset") {
      activeMatch = null;
      battleStartRequested = false;
      characterLobbyEntered = true;
      currentRoomState = message.room || currentRoomState;
      getGameAdapter()?.returnToLobby?.(message.room || currentRoomState);
      getCharacterLobbyAdapter()?.applyRoomState?.(message.room || currentRoomState || {});
      return;
    }
    if (message.type === "heartbeat-ack") {
      const latency = message.echo ? Math.max(0, Date.now() - Number(message.echo)) : 0;
      window.dispatchEvent(new CustomEvent("neon-online-latency", { detail: { latency } }));
      return;
    }
    if (message.type === "room-closed") {
      handleTerminalDisconnect(message.reason || "房主已關閉房間。");
      return;
    }
    if (message.type === "error") {
      battleStartRequested = false;
      setConnectionMessage(message.error || "房間發生錯誤。", "error");
    }
  }

  function setConnectionMessage(message, state = "neutral") {
    if (currentSession?.role === "guest") setGuestStatus(message, state);
    else setCopyStatus(message, state === "valid" ? 2200 : 0);
  }

  function updateSlot(role, { connected, reserved, ready }) {
    all(`[data-online-slot="${role}"]`).forEach((slot) => {
      slot.classList.toggle("connected", Boolean(connected));
      slot.classList.toggle("waiting", !connected);
      slot.classList.toggle("disconnected", !connected && Boolean(reserved));
      slot.classList.toggle("ready", Boolean(connected && ready));
    });

    const isHost = role === "host";
    const isSelf = currentSession?.role === role;
    let statusText;
    let badgeText;
    if (connected) {
      if (ready) statusText = isSelf ? "你已準備完成" : `${isHost ? "房主" : "對手"}已準備完成`;
      else statusText = isSelf ? "你已連線，正在選角" : `${isHost ? "房主" : "對手"}已連線，正在選角`;
      badgeText = ready ? "READY" : (isSelf ? "YOU" : "CONNECTED");
    } else if (reserved) {
      statusText = isHost ? "房主暫時斷線，等待重連" : "對手暫時斷線，保留席位";
      badgeText = "REJOIN";
    } else {
      statusText = isHost ? "等待房主重新連線" : "等待對手加入";
      badgeText = isHost ? "HOST" : "WAIT";
    }
    all(`[data-online-status="${role}"]`).forEach((element) => { element.textContent = statusText; });
    all(`[data-online-badge="${role}"]`).forEach((element) => { element.textContent = badgeText; });
  }

  function updateAllSlots(room) {
    currentRoomState = room || null;
    if (!room?.match && !getGameAdapter()?.isActive?.()) activeMatch = null;
    const hostConnected = Boolean(room?.hostConnected);
    const guestConnected = Boolean(room?.guestConnected);
    const guestReserved = Boolean(room?.guestReserved);
    const hostReady = Boolean(room?.lobby?.host?.ready);
    const guestReady = Boolean(room?.lobby?.guest?.ready);
    updateSlot("host", { connected: hostConnected, reserved: true, ready: hostReady });
    updateSlot("guest", { connected: guestConnected, reserved: guestReserved, ready: guestReady });

    let waitingText = "正在同步 Cloudflare 房間狀態";
    if (hostConnected && guestConnected && hostReady && guestReady) waitingText = "雙方選角與準備狀態已同步";
    else if (hostConnected && guestConnected) waitingText = "雙方已連線｜進入角色選擇與準備同步";
    else if (guestReserved && !guestConnected) waitingText = "對手席位已保留，等待 WebSocket 重新連線";
    else if (hostConnected) waitingText = "等待對手輸入房號與密碼";
    else if (currentSession) waitingText = "等待房主恢復連線";
    all("[data-online-waiting-text]").forEach((element) => { element.textContent = waitingText; });

    syncCharacterLobby(room);
  }

  async function createRoom() {
    if (!requireWorker("copy")) return;
    setButtonLoading(createRoomButton, true, "正在建立…");
    try {
      if (currentSession) await leaveCurrentSession({ closeHostRoom: currentSession.role === "host", silent: true });
      const payload = await apiRequest("/api/rooms", { method: "POST", body: "{}" });
      const room = {
        code: payload.room.code,
        password: payload.room.password,
        createdAt: payload.room.createdAt,
        expiresAt: payload.room.expiresAt,
      };
      const session = {
        role: "host",
        code: room.code,
        password: room.password,
        token: payload.hostToken,
        workerBaseUrl,
      };
      characterLobbyEntered = false;
      lastPublishedLobbySignature = "";
      battleStartRequested = false;
      activeMatch = null;
      saveSession(session);
      showHostLobby(room);
      updateAllSlots({ hostConnected: false, guestConnected: false, guestReserved: false });
      connectSocket(session);
    } catch (error) {
      setCopyStatus(error?.message || "建立房間失敗。", 0);
    } finally {
      setButtonLoading(createRoomButton, false);
    }
  }

  async function submitJoin(event) {
    event.preventDefault();
    updateJoinRoomInput();
    updatePasswordInput();
    const roomCode = joinRoomInput?.value || "";
    const password = joinPasswordInput?.value || "";

    if (!/^NBR-[A-Z2-9]{6}$/.test(roomCode)) {
      setJoinStatus("請先從下拉選單選擇房主告訴你的房號。", "error");
      joinRoomInput?.focus();
      return;
    }
    if (!/^\d{4}$/.test(password)) {
      setJoinStatus("密碼需要完整輸入 4 位數字。", "error");
      joinPasswordInput?.focus();
      return;
    }
    if (!requireWorker("join")) return;

    setButtonLoading(joinButton, true, "正在加入…");
    setJoinStatus("正在向 Cloudflare 驗證房號與密碼…", "neutral");
    try {
      if (currentSession) await leaveCurrentSession({ closeHostRoom: currentSession.role === "host", silent: true });
      const payload = await apiRequest(`/api/rooms/${encodeURIComponent(roomCode)}/join`, {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      const session = {
        role: "guest",
        code: payload.room.code,
        token: payload.guestToken,
        workerBaseUrl,
      };
      characterLobbyEntered = false;
      lastPublishedLobbySignature = "";
      battleStartRequested = false;
      activeMatch = null;
      saveSession(session);
      showGuestLobby({ code: payload.room.code });
      updateAllSlots({ hostConnected: false, guestConnected: false, guestReserved: true });
      setGuestStatus("房號與密碼正確，正在建立 WebSocket。", "valid");
      connectSocket(session);
    } catch (error) {
      setJoinStatus(error?.message || "無法加入房間。", "error");
      if ([404, 409, 410].includes(Number(error?.status))) refreshRoomList({ silent: true });
    } finally {
      setButtonLoading(joinButton, false);
    }
  }

  async function leaveCurrentSession({ closeHostRoom = false, silent = false } = {}) {
    const session = currentSession;
    if (!session) return;
    disconnectSocket({ manual: true });
    characterLobbyEntered = false;
    lastPublishedLobbySignature = "";
    battleStartRequested = false;
    activeMatch = null;
    window.NeonOnlineCharacterLobby?.exit?.();
    try {
      if (closeHostRoom && session.role === "host") {
        await apiRequest(`/api/rooms/${encodeURIComponent(session.code)}`, {
          method: "DELETE",
          body: JSON.stringify({ token: session.token }),
        });
      } else if (session.role === "guest") {
        await apiRequest(`/api/rooms/${encodeURIComponent(session.code)}/leave`, {
          method: "POST",
          body: JSON.stringify({ token: session.token }),
        });
      }
    } catch (error) {
      if (!silent) setConnectionMessage(error?.message || "Cloudflare 未確認離房；本機已清除連線。", "error");
    } finally {
      clearSession();
      resetRoomUi();
    }
  }

  async function regenerateRoom() {
    setButtonLoading(regenerateButton, true, "正在重新生成…");
    try {
      if (currentSession) await leaveCurrentSession({ closeHostRoom: true, silent: true });
      await createRoom();
    } finally {
      setButtonLoading(regenerateButton, false);
    }
  }

  async function cancelRoom() {
    setButtonLoading(cancelButton, true, "正在取消…");
    try {
      await leaveCurrentSession({ closeHostRoom: true });
    } finally {
      setButtonLoading(cancelButton, false);
    }
  }

  async function leaveRoom() {
    setButtonLoading(leaveButton, true, "正在離開…");
    try {
      await leaveCurrentSession({ closeHostRoom: false });
      switchTab("join", { focus: false });
    } finally {
      setButtonLoading(leaveButton, false);
    }
  }

  function roomShareText() {
    if (!currentRoom || !currentSession || currentSession.role !== "host") return "";
    const gameUrl = new URL(window.location.href);
    gameUrl.hash = "";
    gameUrl.search = "";
    if (workerBaseUrl) gameUrl.searchParams.set(WORKER_QUERY_KEY, workerBaseUrl);
    return [
      "霓虹磚戰｜網路對戰",
      `房號：${currentRoom.code}`,
      `密碼：${currentRoom.password}`,
      `遊戲網址：${gameUrl.toString()}`,
    ].join("\n");
  }

  async function copyText(text) {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");
      textarea.remove();
      return success;
    }
  }

  async function copyRoomInfo() {
    const copied = await copyText(roomShareText());
    setCopyStatus(copied ? "房號、密碼與連線網址已複製。" : "無法自動複製，請手動記錄房號與密碼。", 2800);
  }

  async function shareRoomInfo() {
    const text = roomShareText();
    if (!text) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: "霓虹磚戰｜網路對戰", text });
        setCopyStatus("已開啟系統分享。", 1800);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    const copied = await copyText(text);
    setCopyStatus(copied ? "此裝置不支援分享，已改為複製房間資料。" : "請手動記錄房號與密碼。", 2800);
  }

  function handleKeydown(event) {
    if (!overlay.classList.contains("show")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeOnlineRoom();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...overlay.querySelectorAll(
      'button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), select:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])'
    )].filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function restoreSession() {
    const saved = loadSession();
    if (!saved || !workerBaseUrl) return;
    saveSession(saved);
    if (saved.role === "host") {
      showHostLobby({ code: saved.code, password: saved.password || "----" });
      updateAllSlots({ hostConnected: false, guestConnected: false, guestReserved: false });
    } else {
      showGuestLobby({ code: saved.code });
      updateAllSlots({ hostConnected: false, guestConnected: false, guestReserved: true });
    }
    connectSocket(saved, { restored: true });
  }

  [desktopTrigger, mobileTrigger].forEach((button) => button?.addEventListener("click", openOnlineRoom));
  backdrop?.addEventListener("click", closeOnlineRoom);
  closeButton?.addEventListener("click", closeOnlineRoom);
  createTab?.addEventListener("click", () => switchTab("create"));
  joinTab?.addEventListener("click", () => switchTab("join"));
  createRoomButton?.addEventListener("click", createRoom);
  regenerateButton?.addEventListener("click", regenerateRoom);
  cancelButton?.addEventListener("click", cancelRoom);
  leaveButton?.addEventListener("click", leaveRoom);
  copyRoomButton?.addEventListener("click", copyRoomInfo);
  shareRoomButton?.addEventListener("click", shareRoomInfo);
  joinRoomInput?.addEventListener("change", updateJoinRoomInput);
  refreshRoomListButton?.addEventListener("click", () => refreshRoomList({ silent: false }));
  joinPasswordInput?.addEventListener("input", updatePasswordInput);
  joinForm?.addEventListener("submit", submitJoin);
  document.addEventListener("keydown", handleKeydown);
  window.addEventListener("online", () => {
    if (currentSession && !socket) connectSocket(currentSession, { restored: true });
    else if (!joinView?.hidden) refreshRoomList({ silent: true });
  });
  window.addEventListener("neon-online-character-adapter-ready", () => {
    if (currentRoomState) syncCharacterLobby(currentRoomState);
  });
  window.addEventListener("neon-online-game-adapter-ready", () => {
    if (currentRoomState) {
      syncCharacterLobby(currentRoomState);
      resumeBattleFromRoom(currentRoomState);
    }
  });
  window.addEventListener("air-hockey-music-selection-change", (event) => {
    if (currentSession?.role !== "host" || !currentRoomState || getGameAdapter()?.isActive?.()) return;
    const adapter = getCharacterLobbyAdapter();
    const state = adapter?.getState?.() || {};
    if (state.localReady) adapter?.setReady?.(false);
    window.setTimeout(() => publishLobbySelection(adapter?.getSelection?.(), false, { force: true }), 0);
  });

  window.NeonOnlineBattleUI = Object.freeze({
    open: openOnlineRoom,
    close: closeOnlineRoom,
    createRoom,
    leaveRoom: () => leaveCurrentSession({ closeHostRoom: currentSession?.role === "host" }),
    getRoom: () => currentRoom ? { ...currentRoom } : null,
    getSession: () => currentSession ? { ...currentSession, token: undefined } : null,
    getConnectionState: () => currentRoomState ? { ...currentRoomState } : null,
    refreshRoomList,
    publishLobbySelection,
    toggleReady,
    sendInput,
    sendSnapshot,
    sendSkill,
    sendBattleEvent,
    finishBattle,
    returnToLobby,
    getMatch: () => activeMatch ? { ...activeMatch } : null,
    setWorkerUrl(value) {
      const normalized = normalizeWorkerBaseUrl(value);
      if (!normalized) throw new Error("Worker 網址格式不正確。");
      window.localStorage.setItem("neonOnlineWorkerBaseUrl", normalized);
      workerBaseUrl = normalized;
      return normalized;
    },
  });

  resetRoomUi();
  restoreSession();
})();
