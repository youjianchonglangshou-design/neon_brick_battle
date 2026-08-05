(() => {
  "use strict";

  const get = (id) => document.getElementById(id);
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
  const createRoomButton = get("onlineCreateRoomButton");
  const roomOutput = get("onlineGeneratedRoom");
  const passwordOutput = get("onlineGeneratedPassword");
  const copyRoomButton = get("onlineCopyRoomButton");
  const shareRoomButton = get("onlineShareRoomButton");
  const copyStatus = get("onlineCopyStatus");
  const regenerateButton = get("onlineRegenerateRoomButton");
  const cancelButton = get("onlineCancelRoomButton");
  const joinForm = get("onlineJoinForm");
  const joinRoomInput = get("onlineJoinRoomCode");
  const joinPasswordInput = get("onlineJoinPassword");
  const joinStatus = get("onlineJoinStatus");

  const ROOM_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let activeTrigger = null;
  let currentRoom = null;
  let statusTimer = 0;

  function secureRandomInt(max) {
    if (!Number.isInteger(max) || max <= 0) return 0;
    const cryptoApi = window.crypto;
    if (!cryptoApi?.getRandomValues) return Math.floor(Math.random() * max);

    const maxUint = 0x100000000;
    const cutoff = maxUint - (maxUint % max);
    const values = new Uint32Array(1);
    do cryptoApi.getRandomValues(values); while (values[0] >= cutoff);
    return values[0] % max;
  }

  function generateRoomCode() {
    let token = "";
    for (let index = 0; index < 6; index += 1) {
      token += ROOM_ALPHABET[secureRandomInt(ROOM_ALPHABET.length)];
    }
    return `NBR-${token}`;
  }

  function generatePassword() {
    return String(secureRandomInt(9000) + 1000);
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
    switchTab("create", { focus: false });
    window.requestAnimationFrame(() => closeButton?.focus());
  }

  function closeOnlineRoom() {
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("online-room-open");
    setExpanded(false);
    clearTemporaryStatus();
    activeTrigger?.focus?.();
    activeTrigger = null;
  }

  function renderRoom(room) {
    currentRoom = room;
    if (roomOutput) roomOutput.textContent = room.code;
    if (passwordOutput) passwordOutput.textContent = room.password;
    if (createIntro) createIntro.hidden = true;
    if (hostLobby) hostLobby.hidden = false;
    setCopyStatus("");
  }

  function createRoom() {
    renderRoom({
      code: generateRoomCode(),
      password: generatePassword(),
      createdAt: Date.now(),
    });
  }

  function resetRoom() {
    currentRoom = null;
    if (hostLobby) hostLobby.hidden = true;
    if (createIntro) createIntro.hidden = false;
    if (roomOutput) roomOutput.textContent = "NBR-XXXXXX";
    if (passwordOutput) passwordOutput.textContent = "----";
    setCopyStatus("");
  }

  function roomShareText() {
    if (!currentRoom) return "";
    return [
      "霓虹磚戰｜網路對戰",
      `房號：${currentRoom.code}`,
      `密碼：${currentRoom.password}`,
      `遊戲網址：${window.location.href.split("#")[0].split("?")[0]}`,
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
    if (!currentRoom) return;
    const copied = await copyText(roomShareText());
    setCopyStatus(copied ? "房號與密碼已複製。" : "無法自動複製，請手動記錄房號與密碼。", 2600);
  }

  async function shareRoomInfo() {
    if (!currentRoom) return;
    const text = roomShareText();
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

  function normalizeRoomCode(value) {
    const raw = String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const token = raw.startsWith("NBR") ? raw.slice(3) : raw;
    return token.slice(0, 6) ? `NBR-${token.slice(0, 6)}` : "";
  }

  function updateJoinRoomInput() {
    if (!joinRoomInput) return;
    const cursorAtEnd = joinRoomInput.selectionStart === joinRoomInput.value.length;
    const normalized = normalizeRoomCode(joinRoomInput.value);
    joinRoomInput.value = normalized;
    if (cursorAtEnd) joinRoomInput.setSelectionRange(normalized.length, normalized.length);
  }

  function updatePasswordInput() {
    if (!joinPasswordInput) return;
    joinPasswordInput.value = joinPasswordInput.value.replace(/\D/g, "").slice(0, 4);
  }

  function setJoinStatus(message, state = "neutral") {
    if (!joinStatus) return;
    joinStatus.textContent = message;
    joinStatus.classList.toggle("is-error", state === "error");
    joinStatus.classList.toggle("is-valid", state === "valid");
  }

  function submitJoin(event) {
    event.preventDefault();
    updateJoinRoomInput();
    updatePasswordInput();
    const roomCode = joinRoomInput?.value || "";
    const password = joinPasswordInput?.value || "";

    if (!/^NBR-[A-Z2-9]{6}$/.test(roomCode)) {
      setJoinStatus("房號格式不完整，請輸入 NBR- 加 6 位英數字。", "error");
      joinRoomInput?.focus();
      return;
    }
    if (!/^\d{4}$/.test(password)) {
      setJoinStatus("密碼需要完整輸入 4 位數字。", "error");
      joinPasswordInput?.focus();
      return;
    }

    setJoinStatus("格式驗證完成。第二階段接上 Cloudflare 後，會在這裡連入對方房間。", "valid");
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
      'button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])'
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

  [desktopTrigger, mobileTrigger].forEach((button) => button?.addEventListener("click", openOnlineRoom));
  backdrop?.addEventListener("click", closeOnlineRoom);
  closeButton?.addEventListener("click", closeOnlineRoom);
  createTab?.addEventListener("click", () => switchTab("create"));
  joinTab?.addEventListener("click", () => switchTab("join"));
  createRoomButton?.addEventListener("click", createRoom);
  regenerateButton?.addEventListener("click", createRoom);
  cancelButton?.addEventListener("click", resetRoom);
  copyRoomButton?.addEventListener("click", copyRoomInfo);
  shareRoomButton?.addEventListener("click", shareRoomInfo);
  joinRoomInput?.addEventListener("input", updateJoinRoomInput);
  joinPasswordInput?.addEventListener("input", updatePasswordInput);
  joinForm?.addEventListener("submit", submitJoin);
  document.addEventListener("keydown", handleKeydown);

  window.NeonOnlineBattleUI = Object.freeze({
    open: openOnlineRoom,
    close: closeOnlineRoom,
    createRoom,
    resetRoom,
    getRoom: () => currentRoom ? { ...currentRoom } : null,
  });
})();
