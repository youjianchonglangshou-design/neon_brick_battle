
/* ===== config.js ===== */
(() => {
  window.AirHockeyConfig = {
    W: 900,
    H: 1200,
    rail: 38,
    goalWidth: 330,
    paddleRadius: 54,
    puckRadius: 28,

    difficulties: {
      easy: { aiSpeed: 8.5, reaction: 0.052, error: 88, strike: 0.82, predict: 8 },
      normal: { aiSpeed: 11.2, reaction: 0.078, error: 42, strike: 1, predict: 16 },
      hard: {
        // v84: 「高手」不只是數值微增，而是明顯的高壓 AI。
        // 速度足以追上高速球、反應近乎即時、預判更遠，並大幅壓低失誤。
        aiSpeed: 19.5,
        reaction: 0.22,
        error: 3.5,
        strike: 1.36,
        predict: 52,
      },
    },

    GAME_STATE: {
      READY: "ready",
      PLAYING: "playing",
      PAUSED: "paused",
      GAME_OVER: "gameOver",
    },
  };

  const { GAME_STATE } = window.AirHockeyConfig;

  window.AirHockeyConfig.statusText = {
    [GAME_STATE.READY]: "擊潰對方霓虹磚牆，先取得 2 勝者獲勝",
    [GAME_STATE.PLAYING]: "遊戲進行中",
    [GAME_STATE.PAUSED]: "已暫停",
    [GAME_STATE.GAME_OVER]: "BO3 結束",
  };

  window.AirHockeyConfig.shortStatusText = {
    [GAME_STATE.READY]: "待機",
    [GAME_STATE.PLAYING]: "遊戲中",
    [GAME_STATE.PAUSED]: "暫停",
    [GAME_STATE.GAME_OVER]: "結束",
  };
})();


/* ===== dom.js ===== */
(() => {
  const byId = (id) => document.getElementById(id);
  const rinkWrap = document.querySelector(".rink-wrap");

  window.AirHockeyDOM = {
    rinkWrap,
    pixiStage: byId("pixiStage"),
    playerScoreEl: byId("playerScore"),
    aiScoreEl: byId("aiScore"),
    challengeProgress: byId("challengeProgress"),
    rallyCountEl: byId("rallyCount"),
    bestRallyEl: byId("bestRally"),
    speedReadoutEl: byId("speedReadout"),
    bannerEl: byId("roundBanner"),
    rageButton: byId("rageButton"),
    ultimateFreezeHud: byId("ultimateFreezeHud"),
    ultimateFreezeIcon: byId("ultimateFreezeIcon"),
    ultimateFreezeCharacter: byId("ultimateFreezeCharacter"),
    ultimateFreezeTitle: byId("ultimateFreezeTitle"),
    ultimateFreezeQuote: byId("ultimateFreezeQuote"),
    characterSelectOverlay: byId("characterSelectOverlay"),
    vsTransitionOverlay: byId("vsTransitionOverlay"),
    vsPlayerPortrait: byId("vsPlayerPortrait"),
    vsAiPortrait: byId("vsAiPortrait"),
    vsPlayerCodename: byId("vsPlayerCodename"),
    vsAiCodename: byId("vsAiCodename"),
    challengeTransitionOverlay: byId("challengeTransitionOverlay"),
    challengeTransitionEyebrow: byId("challengeTransitionEyebrow"),
    challengeTransitionTitle: byId("challengeTransitionTitle"),
    challengeTransitionPortrait: byId("challengeTransitionPortrait"),
    challengeTransitionName: byId("challengeTransitionName"),
    challengeTransitionProgress: byId("challengeTransitionProgress"),
    characterCards: byId("characterCards"),
    aiCharacterCards: byId("aiCharacterCards"),
    playerPickSlot: byId("playerPickSlot"),
    aiPickSlot: byId("aiPickSlot"),
    selectedPlayerPreview: byId("selectedPlayerPreview"),
    selectedAiPreview: byId("selectedAiPreview"),
    characterStartButton: byId("characterStartButton"),
    challengeModeButton: byId("challengeModeButton"),
    mobileChallengeModeButton: byId("mobileChallengeModeButton"),
    musicSelectButton: byId("musicSelectButton"),
    musicSelectCurrent: byId("musicSelectCurrent"),
    mobileMusicSelectButton: byId("mobileMusicSelectButton"),
    mobileMusicSelectCurrent: byId("mobileMusicSelectCurrent"),
    musicPickerOverlay: byId("musicPickerOverlay"),
    musicPickerBackdrop: byId("musicPickerBackdrop"),
    musicPickerCloseButton: byId("musicPickerCloseButton"),
    musicTrackList: byId("musicTrackList"),
    musicTrackOptions: [...document.querySelectorAll("[data-music-track]")],
    musicCharacterProfile: byId("musicCharacterProfile"),
    musicCharacterPortrait: byId("musicCharacterPortrait"),
    musicCharacterName: byId("musicCharacterName"),
    musicCharacterTrack: byId("musicCharacterTrack"),
    musicCharacterRole: byId("musicCharacterRole"),
    musicCharacterPersonality: byId("musicCharacterPersonality"),
    musicCharacterStats: byId("musicCharacterStats"),
    musicCharacterStory: byId("musicCharacterStory"),
    aiCharacterPreview: byId("aiCharacterPreview"),
    playerPrevCharacter: byId("playerPrevCharacter"),
    playerNextCharacter: byId("playerNextCharacter"),
    aiPrevCharacter: byId("aiPrevCharacter"),
    aiNextCharacter: byId("aiNextCharacter"),
    sharedCharacterStrip: byId("sharedCharacterStrip"),
    activeSideIndicator: byId("activeSideIndicator"),
    playerRandomCharacter: byId("playerRandomCharacter"),
    aiRandomCharacter: byId("aiRandomCharacter"),
    playerCharacterOrb: byId("playerCharacterOrb"),
    aiCharacterOrb: byId("aiCharacterOrb"),
    playerCharacterRole: byId("playerCharacterRole"),
    aiCharacterRole: byId("aiCharacterRole"),
    playerCharacterDesc: byId("playerCharacterDesc"),
    aiCharacterDesc: byId("aiCharacterDesc"),
    mobileCharacterPanel: byId("mobileCharacterPanel"),
    mobilePlayerPickButton: byId("mobilePlayerPickButton"),
    mobileAiPickButton: byId("mobileAiPickButton"),
    mobilePlayerOrb: byId("mobilePlayerOrb"),
    mobileAiOrb: byId("mobileAiOrb"),
    mobilePlayerName: byId("mobilePlayerName"),
    mobileAiName: byId("mobileAiName"),
    mobilePlayerRole: byId("mobilePlayerRole"),
    mobileAiRole: byId("mobileAiRole"),
    mobileActiveSideLabel: byId("mobileActiveSideLabel"),
    mobileRandomButton: byId("mobileRandomButton"),
    desktopRandomButton: byId("desktopRandomButton"),
    mobileCharacterGrid: byId("mobileCharacterGrid"),
    mobileCharacterDetail: byId("mobileCharacterDetail"),
    desktopCharacterDetail: byId("desktopCharacterDetail"),
    mobileCharacterPreview: byId("mobileCharacterPreview"),
    mobileCharacterStartButton: byId("mobileCharacterStartButton"),
    statusEl: byId("statusMessage"),
    nowPlayingTrack: byId("nowPlayingTrack"),
    nowPlayingTitle: byId("nowPlayingTitle"),
    startButton: byId("startButton"),
    resetButton: byId("resetButton"),
    characterSelectMenuButton: byId("characterSelectMenuButton"),
    quickStartButton: byId("quickStartButton"),
    quickResetButton: byId("quickResetButton"),
    gameOverCenterPanel: byId("gameOverCenterPanel"),
    gameOverCenterBadge: byId("gameOverCenterBadge"),
    gameOverCenterSub: byId("gameOverCenterSub"),
    challengeWinnerLife: byId("challengeWinnerLife"),
    challengeWinnerLifeImage: byId("challengeWinnerLifeImage"),
    gameOverPlayAgainButton: byId("gameOverPlayAgainButton"),
    quickCharacterSelectButton: byId("quickCharacterSelectButton"),
    gameDock: document.querySelector(".game-dock"),
    fullscreenButton: byId("fullscreenButton"),
    musicToggle: byId("musicToggle"),
    soundToggle: byId("soundToggle"),
    hapticToggle: byId("hapticToggle"),
    hapticLabel: byId("hapticLabel"),
    hapticReadoutEl: byId("hapticReadout"),
    difficultySelect: byId("difficultySelect"),
    fpsReadoutEl: byId("fpsReadout"),
    qualityReadoutEl: byId("qualityReadout"),
    deviceDprReadoutEl: byId("deviceDprReadout"),
    renderDprReadoutEl: byId("renderDprReadout"),
    statusReadoutEl: byId("statusReadout"),
    targetScoreInput: byId("targetScore"),
    targetScoreReadout: byId("targetScoreReadout"),
    difficultyButtons: document.querySelectorAll(".difficulty-btn"),
    pauseMenuButton: byId("pauseMenuButton"),
    pauseOverlay: byId("pauseOverlay"),
    overlayBackdrop: byId("overlayBackdrop"),
    overlayCloseButton: byId("overlayCloseButton"),
  };
})();


/* ===== utils.js ===== */
(() => {
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  window.AirHockeyUtils = { clamp };
})();


/* ===== ui.js ===== */
(() => {
  const {
    difficulties,
    GAME_STATE,
    statusText,
    shortStatusText,
  } = window.AirHockeyConfig;

  const { clamp } = window.AirHockeyUtils;

  function getContextualStatusText(state) {
    const challenge = state.challenge;
    if (challenge?.active) {
      const current = Math.max(1, Number(challenge.current) || 1);
      const total = Math.max(current, Number(challenge.total) || 5);
      if (state.gameState === GAME_STATE.GAME_OVER) {
        if (challenge.outcome === "completed") return "全員制霸";
        if (challenge.outcome === "failed") return `挑戰止步於 ${current} / ${total}`;
      }
      if (state.gameState === GAME_STATE.PLAYING) return `挑戰全員 ${current} / ${total}｜遊戲進行中`;
      if (state.gameState === GAME_STATE.PAUSED) return `挑戰全員 ${current} / ${total}｜已暫停`;
      return `挑戰全員 ${current} / ${total}｜擊潰目前 AI 對手`;
    }
    return statusText[state.gameState];
  }

  function syncChallengeHud(state) {
    const progress = window.AirHockeyDOM.challengeProgress;
    if (!progress) return;
    const challenge = state.challenge;
    const active = Boolean(challenge?.active);
    progress.hidden = !active;
    progress.classList.toggle("show", active);
    if (active) {
      const current = Math.max(1, Number(challenge.current) || 1);
      const total = Math.max(current, Number(challenge.total) || 5);
      progress.textContent = `挑戰全員 ${current} / ${total}`;
    }
  }

  function setStartButtonText(state) {
    const { startButton, quickStartButton } = window.AirHockeyDOM;

    let text = "開始";
    if (state.gameState === GAME_STATE.PLAYING) text = "暫停";
    if (state.gameState === GAME_STATE.PAUSED) text = "繼續";
    if (state.gameState === GAME_STATE.GAME_OVER) text = "再戰一場";

    if (startButton) startButton.textContent = text;
    if (quickStartButton) quickStartButton.textContent = text;
  }

  function setGameState(state, nextState) {
    const {
      statusEl,
      statusReadoutEl,
      gameOverCenterPanel,
      gameOverCenterBadge,
      gameOverCenterSub,
      gameOverPlayAgainButton,
      challengeWinnerLife,
      challengeWinnerLifeImage,
      gameDock,
    } = window.AirHockeyDOM;

    state.gameState = nextState;
    statusEl.textContent = getContextualStatusText(state);
    if (statusReadoutEl) statusReadoutEl.textContent = state.challenge?.active ? "挑戰" : shortStatusText[state.gameState];
    syncChallengeHud(state);
    setStartButtonText(state);

    // v58：BO3 結束時直接疊在球桌正中央顯示 WINNER / LOSER，不會再被下方版面
    // 擠壓或蓋住；其他任何狀態（含重新開始下一局、暫停、重設）一律隱藏。
    if (gameOverCenterPanel) {
      const isGameOver = nextState === GAME_STATE.GAME_OVER;
      gameOverCenterPanel.classList.toggle("show", isGameOver);
      gameOverCenterPanel.setAttribute("aria-hidden", isGameOver ? "false" : "true");

      // v74：結果畫面接管操作時，隱藏主畫面底部整排控制，避免
      // 「再戰一場」與開始／重設／選角等功能重複。保留版面高度，
      // 可避免 Pixi 畫布在結算瞬間因容器重排而被拉伸。
      gameDock?.classList.toggle("game-over-hidden", isGameOver);
      gameDock?.setAttribute("aria-hidden", isGameOver ? "true" : "false");

      const challengeOutcome = isGameOver && state.challenge?.active
        ? state.challenge.outcome
        : null;
      gameOverCenterPanel.classList.toggle("challenge-result", Boolean(challengeOutcome));

      if (challengeWinnerLife) challengeWinnerLife.hidden = true;
      if (gameOverPlayAgainButton) gameOverPlayAgainButton.textContent = "再戰一場";

      if (isGameOver && gameOverCenterBadge) {
        if (challengeOutcome === "completed") {
          gameOverCenterBadge.textContent = "ALL CHALLENGERS DEFEATED";
          gameOverCenterBadge.classList.add("is-winner", "is-challenge-title");
          gameOverCenterBadge.classList.remove("is-loser");
          if (gameOverCenterSub) gameOverCenterSub.textContent = "全員制霸";
          if (gameOverPlayAgainButton) gameOverPlayAgainButton.textContent = "再次挑戰";

          if (challengeWinnerLife && challengeWinnerLifeImage) {
            const playerId = state.challenge?.playerId || "fire";
            const lifeSrc = `js/media/winner_life/${playerId}.jpg`;
            const fallbackSrc = `js/media/${playerId}.jpg`;
            challengeWinnerLifeImage.onerror = () => {
              challengeWinnerLifeImage.onerror = null;
              challengeWinnerLifeImage.src = fallbackSrc;
            };
            challengeWinnerLifeImage.src = lifeSrc;
            challengeWinnerLife.hidden = false;
          }
        } else if (challengeOutcome === "failed") {
          const current = Math.max(1, Number(state.challenge?.current) || 1);
          const total = Math.max(current, Number(state.challenge?.total) || 5);
          gameOverCenterBadge.textContent = "CHALLENGE ENDED";
          gameOverCenterBadge.classList.add("is-loser", "is-challenge-title");
          gameOverCenterBadge.classList.remove("is-winner");
          if (gameOverCenterSub) gameOverCenterSub.textContent = `挑戰止步於 ${current} / ${total}`;
          if (gameOverPlayAgainButton) gameOverPlayAgainButton.textContent = "重新挑戰";
        } else {
          const playerWon = state.matchWinnerSide === "player";
          gameOverCenterBadge.textContent = playerWon ? "WINNER" : "LOSER";
          gameOverCenterBadge.classList.toggle("is-winner", playerWon);
          gameOverCenterBadge.classList.toggle("is-loser", !playerWon);
          gameOverCenterBadge.classList.remove("is-challenge-title");
          if (gameOverCenterSub) {
            const p = state.scores?.player ?? 0;
            const a = state.scores?.ai ?? 0;
            gameOverCenterSub.textContent = `BO3 結束｜玩家 ${p} - ${a} AI`;
          }
        }
      } else if (gameOverCenterBadge) {
        gameOverCenterBadge.classList.remove("is-challenge-title");
      }
    }
  }

  function getTargetScore() {
    const { targetScoreInput, targetScoreReadout } = window.AirHockeyDOM;
    const value = Number(targetScoreInput?.value ?? 2);

    if (!Number.isFinite(value)) {
      if (targetScoreInput) targetScoreInput.value = 2;
      if (targetScoreReadout) targetScoreReadout.textContent = "2";
      return 2;
    }

    const safeValue = clamp(Math.round(value), 1, 5);
    if (targetScoreInput) targetScoreInput.value = safeValue;
    if (targetScoreReadout) targetScoreReadout.textContent = safeValue;
    return safeValue;
  }

  function showBanner(state, text, ms = 1100) {
    const { bannerEl } = window.AirHockeyDOM;
    bannerEl.textContent = text;
    bannerEl.classList.add("show");
    state.bannerTimer = ms;
  }

  function updateUI(state, puck) {
    const {
      playerScoreEl,
      aiScoreEl,
      rallyCountEl,
      bestRallyEl,
      speedReadoutEl,
      fpsReadoutEl,
      qualityReadoutEl,
      hapticReadoutEl,
      statusEl,
      statusReadoutEl,
      targetScoreInput,
      targetScoreReadout,
      rageButton,
    } = window.AirHockeyDOM;

    playerScoreEl.textContent = state.scores.player;
    aiScoreEl.textContent = state.scores.ai;
    if (rallyCountEl) rallyCountEl.textContent = state.rally;
    if (bestRallyEl) bestRallyEl.textContent = state.bestRally;
    if (speedReadoutEl) speedReadoutEl.textContent = Math.round(Math.hypot(puck.vx, puck.vy));
    const renderGame = window.AirHockeyGame || {};
    if (window.AirHockeySettingsUI?.updateRuntimeMonitor) {
      window.AirHockeySettingsUI.updateRuntimeMonitor({
        quality: renderGame.qualityTierLabel || renderGame.renderQualityManager?.currentLabel || "偵測中",
        qualityMode: renderGame.qualityMode || renderGame.renderQualityMode || "auto",
        fps: state.fps,
        deviceDpr: renderGame.deviceDpr || window.devicePixelRatio || 1,
        renderDpr: renderGame.renderDpr || 0,
      });
    } else {
      if (fpsReadoutEl) fpsReadoutEl.textContent = state.fps;
      if (qualityReadoutEl) qualityReadoutEl.textContent = "自動・偵測中";
    }
    if (hapticReadoutEl) {
      const supported = Boolean(window.AirHockeyGame?.state?.hapticsSupported);
      const enabled = Boolean(window.AirHockeyGame?.state?.hapticsEnabled);
      hapticReadoutEl.textContent = supported ? (enabled ? "ON" : "OFF") : "N/A";
    }
    statusEl.textContent = getContextualStatusText(state);
    if (statusReadoutEl) statusReadoutEl.textContent = state.challenge?.active ? "挑戰" : shortStatusText[state.gameState];
    syncChallengeHud(state);
    if (targetScoreReadout) targetScoreReadout.textContent = targetScoreInput?.value || "2";
    const playerCharacter = window.AirHockeyGame?.getCharacter?.("player");
    const canReleasePlayerUltimate = Boolean(
      (window.AirHockeyGame?.rage?.player?.value || 0) >= 100 &&
      state.gameState === GAME_STATE.PLAYING &&
      !window.AirHockeyGame?.rage?.player?.casting
    );
    if (rageButton) {
      rageButton.disabled = true;
      rageButton.classList.remove("show", "ready");
      rageButton.setAttribute("aria-hidden", "true");
    }
    window.AirHockeyGame?.syncUltimateHud?.();
    window.AirHockeyMobileControls?.updatePresentation?.({
      gameState: state.gameState,
      transitioning: Boolean(state.vsTransitionPlaying || state.challengeTransitionPlaying),
    });
    setStartButtonText(state);
  }

  function setDifficulty(state, nextDifficulty) {
    const { difficultySelect, difficultyButtons } = window.AirHockeyDOM;
    state.difficulty = difficulties[nextDifficulty] ? nextDifficulty : "normal";
    difficultySelect.value = state.difficulty;

    difficultyButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.difficulty === state.difficulty);
    });

    const label = [...difficultyButtons]
      .find((button) => button.dataset.difficulty === state.difficulty)?.textContent || "標準";

    showBanner(state, `難度：${label}`, 900);
  }

  window.AirHockeyUI = {
    setGameState,
    getTargetScore,
    showBanner,
    updateUI,
    setDifficulty,
  };
})();


/* ===== core.js ===== */
(() => {
  const G = window.AirHockeyGame = window.AirHockeyGame || {};

  const {
    W,
    H,
    rail,
    goalWidth,
    paddleRadius,
    puckRadius,
    difficulties,
    GAME_STATE,
  } = window.AirHockeyConfig;

  Object.assign(G, { W, H, rail, goalWidth, paddleRadius, puckRadius, difficulties, GAME_STATE });
  G.centerY = H / 2;

  const {
    startButton,
    resetButton,
    quickStartButton,
    quickResetButton,
    fullscreenButton,
    difficultySelect,
    targetScoreInput,
    difficultyButtons,
    hapticToggle,
    pauseMenuButton,
    pauseOverlay,
    overlayBackdrop,
    overlayCloseButton,
    rinkWrap,
    pixiStage,
    rageButton,
    characterSelectOverlay,
    vsTransitionOverlay,
    vsPlayerPortrait,
    vsAiPortrait,
    vsPlayerCodename,
    vsAiCodename,
    challengeTransitionOverlay,
    challengeTransitionEyebrow,
    challengeTransitionTitle,
    challengeTransitionPortrait,
    challengeTransitionName,
    challengeTransitionProgress,
    characterCards,
    aiCharacterCards,
    playerPickSlot,
    aiPickSlot,
    selectedPlayerPreview,
    selectedAiPreview,
    characterStartButton,
    challengeModeButton,
    mobileChallengeModeButton,
    aiCharacterPreview,
    playerPrevCharacter,
    playerNextCharacter,
    aiPrevCharacter,
    aiNextCharacter,
    sharedCharacterStrip,
    activeSideIndicator,
    playerRandomCharacter,
    aiRandomCharacter,
    playerCharacterOrb,
    aiCharacterOrb,
    playerCharacterRole,
    aiCharacterRole,
    playerCharacterDesc,
    aiCharacterDesc,
    mobileCharacterPanel,
    mobilePlayerPickButton,
    mobileAiPickButton,
    mobilePlayerOrb,
    mobileAiOrb,
    mobilePlayerName,
    mobileAiName,
    mobilePlayerRole,
    mobileAiRole,
    mobileActiveSideLabel,
    mobileRandomButton,
    desktopRandomButton,
    mobileCharacterGrid,
    mobileCharacterDetail,
    desktopCharacterDetail,
    mobileCharacterPreview,
    mobileCharacterStartButton,
    characterSelectMenuButton,
    gameOverCenterPanel,
    gameOverPlayAgainButton,
    quickCharacterSelectButton,
  } = window.AirHockeyDOM;

  Object.assign(G, {
    startButton,
    resetButton,
    quickStartButton,
    quickResetButton,
    fullscreenButton,
    difficultySelect,
    targetScoreInput,
    difficultyButtons,
    hapticToggle,
    pauseMenuButton,
    pauseOverlay,
    overlayBackdrop,
    overlayCloseButton,
    rinkWrap,
    pixiStage,
    rageButton,
    characterSelectOverlay,
    vsTransitionOverlay,
    vsPlayerPortrait,
    vsAiPortrait,
    vsPlayerCodename,
    vsAiCodename,
    challengeTransitionOverlay,
    challengeTransitionEyebrow,
    challengeTransitionTitle,
    challengeTransitionPortrait,
    challengeTransitionName,
    challengeTransitionProgress,
    characterCards,
    aiCharacterCards,
    playerPickSlot,
    aiPickSlot,
    selectedPlayerPreview,
    selectedAiPreview,
    characterStartButton,
    challengeModeButton,
    mobileChallengeModeButton,
    aiCharacterPreview,
    playerPrevCharacter,
    playerNextCharacter,
    aiPrevCharacter,
    aiNextCharacter,
    sharedCharacterStrip,
    activeSideIndicator,
    playerRandomCharacter,
    aiRandomCharacter,
    playerCharacterOrb,
    aiCharacterOrb,
    playerCharacterRole,
    aiCharacterRole,
    playerCharacterDesc,
    aiCharacterDesc,
    mobileCharacterPanel,
    mobilePlayerPickButton,
    mobileAiPickButton,
    mobilePlayerOrb,
    mobileAiOrb,
    mobilePlayerName,
    mobileAiName,
    mobilePlayerRole,
    mobileAiRole,
    mobileActiveSideLabel,
    mobileRandomButton,
    desktopRandomButton,
    mobileCharacterGrid,
    mobileCharacterDetail,
    desktopCharacterDetail,
    mobileCharacterPreview,
    mobileCharacterStartButton,
    characterSelectMenuButton,
    gameOverCenterPanel,
    gameOverPlayAgainButton,
    quickCharacterSelectButton,
  });

  Object.assign(G, window.AirHockeyUtils);
  Object.assign(G, window.AirHockeyAudio);
  Object.assign(G, window.AirHockeyUI);

  // v79: convert arena X coordinates into conservative stereo positions.
  // Keep a little center bleed so headphones do not feel unnaturally hard-panned.
  G.audioPanAtX = (x) => {
    const numericX = Number(x);
    if (!Number.isFinite(numericX)) return 0;
    return Math.max(-0.88, Math.min(0.88, ((numericX / W) * 2 - 1) * 0.92));
  };

  const characterModule = window.AirHockeyCharacters || {};
  G.CHARACTER_IDS = characterModule.CHARACTER_IDS || ["fire", "swap", "matrix", "clone", "virus", "sniper"];
  G.CHARACTER_DATA = characterModule.CHARACTER_DATA || {};
  G.characterChoices = { player: "fire", ai: "swap" };
  G.characterRoundFlags = { player: {}, ai: {} };
  G.supportState = window.AirHockeySupportSystem?.state || {
    player: { characterId: null, used: false },
    ai: { characterId: null, used: false },
  };

  G.isMobileScreen = window.matchMedia?.("(max-width: 760px)")?.matches || window.innerWidth <= 760;
  G.weakDevice = Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  // v13: PixiJS style recovery.
  // Keep mobile layout detection, but do NOT downgrade visual effects just because it is a phone.
  G.forceFullVisuals = true;
  G.lowPowerMode = false;
  G.ultraLowPowerMode = false;
  G.FX_SCALE = 0.95;
  G.DPR_LIMIT = 1.6;
  G.GRID_STEP = 64;
  G.PARTICLE_CAP = 260;
  G.SPARK_CAP = 220;
  G.SHOCKWAVE_CAP = 18;
  G.GHOST_CAP = 20;
  G.DRAW_INTERVAL = 0;

  // v87: 本作固定使用 Pixi/WebGL，舊 Canvas 2D renderer 與 fallback 已完全移除。
  G.PIXI_ONLY = true;
  G.rendererMode = "pixi-pending";
  G.rendererQuality = "loading";
  G.renderQualityMode = "auto";
  G.qualityMode = "auto";
  G.qualityTierLabel = "偵測中";
  G.deviceDpr = Math.max(1, Number(window.devicePixelRatio) || 1);
  G.renderDpr = 0;
  G.drawTable = () => {};
  G.resizeRenderer = null;
  document.body.classList.add("pixi-only");

  G.state = {
    gameState: GAME_STATE.READY,
    difficulty: "normal",
    last: performance.now(),
    scores: { player: 0, ai: 0 },
    rally: 0,
    bestRally: Number(localStorage.getItem("airHockeyBestRally") || 0),
    screenShake: 0,
    bannerTimer: 0,
    flashAlpha: 0,
    freezeHudTimer: 0,
    goalText: "",
    goalTimer: 0,
    fps: 0,
    fpsFrames: 0,
    fpsTimer: 0,
    hitStopTimer: 0,
    lastDraw: 0,
    pauseFrameDrawn: false,
    hapticsEnabled: true,
    hapticsSupported: false,
    hapticCriticalTriggered: false,
    attackCombo: null,
    characterLocked: false,
    challengeMode: false,
    challengeTransitionPlaying: false,
    challenge: {
      active: false,
      outcome: null,
      playerId: null,
      initialAiId: null,
      currentAiId: null,
      current: 1,
      total: 5,
      defeatedIds: [],
      remainingIds: [],
    },
  };

  G.trail = [];
  G.particles = [];
  G.sparks = [];
  G.shockwaves = [];
  G.paddleGhosts = [];
  G.pickups = [];
  G.powerBursts = [];
  G.rageBeams = [];
  G.shadowClones = [];
  G.floatingTexts = [];
  G.ultimateFreezeTimeouts = [];
  G.rageActionTimeouts = [];
  G.ultTelegraphs = [];
  G.ultimateFreezeState = { active: false, side: null, effect: "", quote: "", title: "", characterName: "" };

  G.pointer = {
    active: false,
    x: W / 2,
    y: H * 0.78,
  };

  G.player = {
    x: W / 2,
    y: H * 0.78,
    px: W / 2,
    py: H * 0.78,
    vx: 0,
    vy: 0,
    color: "#ff5a2f",
  };

  G.ai = {
    x: W / 2,
    y: H * 0.22,
    px: W / 2,
    py: H * 0.22,
    vx: 0,
    vy: 0,
    color: "#9b5cff",
    wobble: 0,
    targetX: W / 2,
    targetY: H * 0.22,
  };

  G.puck = {
    x: W / 2,
    y: G.centerY,
    vx: 0,
    vy: 0,
  };

  G.BRICK_COLS = 15;
  G.BRICK_ROWS = 2;
  G.BRICK_GAP = 7;
  G.BRICK_H = 24;
  G.BRICK_SIDE_MARGIN = rail + 18;
  G.BRICK_AREA_W = W - G.BRICK_SIDE_MARGIN * 2;
  G.BRICK_W = (G.BRICK_AREA_W - G.BRICK_GAP * (G.BRICK_COLS - 1)) / G.BRICK_COLS;
  G.BRICK_WALL_H = G.BRICK_ROWS * G.BRICK_H + (G.BRICK_ROWS - 1) * G.BRICK_GAP;
  G.TOP_BRICK_Y = rail + 42;
  G.BOTTOM_BRICK_Y = H - rail - 42 - G.BRICK_WALL_H;
  G.BRICK_RADIUS = 9;
  G.CRITICAL_RATIO = 0.28;

  G.POWER_BRICKS_PER_SIDE = 4;
  G.PICKUP_TTL = 300;
  G.POWER_TYPES = [
    "shield",
    "restore",
    "bigPaddle",
    "shrinkOpponent",
    "speedBall",
    "slowBall",
    "scatterShot",
    "saw",
  ];

  G.POWER_META = {
    shield: { icon: "◇", label: "防護罩", color: "#80f7ff" },
    restore: { icon: "+", label: "修復30%", color: "#51f59b" },
    bigPaddle: { icon: "◎", label: "我方變大", color: "#38e8ff" },
    shrinkOpponent: { icon: "◌", label: "對手縮小", color: "#ff7aa0" },
    speedBall: { icon: "⚡", label: "黃球加速", color: "#ffc94d" },
    slowBall: { icon: "❄", label: "對手緩速", color: "#92d9ff" },
    scatterShot: { icon: "✦", label: "散彈衝擊", color: "#ffd86a" },
    saw: { icon: "✹", label: "鋸齒旋轉", color: "#ffbf4d" },
    virus: { icon: "☣", label: "神經毒素", color: "#ff4db8" },
  };

  G.POWER_DURATIONS = {
    shield: 560,
    bigPaddle: 360,
    shrinkOpponent: 330,
    speedBall: 360,
    slowBall: 360,
    scatterShot: 420,
    saw: 300,
  };

  G.topBricks = [];
  G.bottomBricks = [];

  with (G) {
  function scaledFxAmount(amount, min = 1) {
    const floor = ultraLowPowerMode ? 0 : min;
    return Math.max(floor, Math.round(amount * FX_SCALE));
  }

  function fxShadow(value) {
    if (ultraLowPowerMode) return Math.min(7.5, value * 0.26);
    if (lowPowerMode) return Math.min(10, value * 0.34);
    return value;
  }

  function getCharacterId(side) {
    return characterChoices?.[side] || (side === "player" ? "fire" : "swap");
  }

  function getCharacter(side) {
    const id = getCharacterId(side);
    return CHARACTER_DATA[id] || CHARACTER_DATA.fire || {
      id: "fire",
      name: "熔岩光束",
      role: "火力型",
      primary: side === "player" ? "#ff5a2f" : "#9b5cff",
      secondary: "#ffc94d",
      rageMultiplier: 1,
    };
  }

  function getCharacterColor(side, key = "primary") {
    const activeCharacterId = G.rage?.[side]?.activeCast?.characterId;
    const character = (activeCharacterId && CHARACTER_DATA?.[activeCharacterId]) || getCharacter(side);
    return character?.[key] || character?.primary || getColorBySide(side);
  }

  function applyCharacterColors() {
    player.color = getCharacterColor("player", "primary");
    ai.color = getCharacterColor("ai", "primary");

    // v68: the BO3 score numerals inherit the currently selected character colors.
    const scoreDom = window.AirHockeyDOM || {};
    scoreDom.playerScoreEl?.closest?.(".score-pill")?.style.setProperty("--score-color", player.color);
    scoreDom.aiScoreEl?.closest?.(".score-pill")?.style.setProperty("--score-color", ai.color);

    G.refreshBrickWallColors?.();
  }

  function setCharacter(side, id) {
    if (!CHARACTER_DATA[id]) return false;
    characterChoices[side] = id;
    if (side === "ai") window.AirHockeySupportSystem?.autoSelectAi?.(id);
    else window.AirHockeySupportSystem?.ensureChoice?.("player", id);
    applyCharacterColors();
    return true;
  }

  function pickAiCharacter(playerId = characterChoices.player) {
    const ids = CHARACTER_IDS.length ? CHARACTER_IDS : ["fire", "swap"];
    if (ids.length <= 1) return ids[0] || "fire";
    return ids.find((id) => id !== playerId) || ids[0];
  }

  function resetCharacterRoundFlags() {
    characterRoundFlags.player = {};
    characterRoundFlags.ai = {};
  }

  function canUseCharacterUltimate(side) {
    // v49: every character ultimate can be used whenever rage is full.
    return true;
  }

  // v77: AI 的敗勢判斷同時參考 BO3 比分與本局磚牆差。
  function getAiBattleContext() {
    const totalBricks = G.getTotalBricks?.() || (G.BRICK_COLS || 15) * (G.BRICK_ROWS || 2);
    const ownWallRemaining = G.getRemainingBricks?.("top") ?? totalBricks;
    const opponentWallRemaining = G.getRemainingBricks?.("bottom") ?? totalBricks;
    const scoreBehind = (G.state?.scores?.ai ?? 0) < (G.state?.scores?.player ?? 0);
    const wallBehind = ownWallRemaining + 2 < opponentWallRemaining;
    const wallCritical = ownWallRemaining <= totalBricks * 0.35 && ownWallRemaining < opponentWallRemaining;

    return {
      losing: scoreBehind || wallBehind || wallCritical,
      scoreBehind,
      wallBehind,
      wallCritical,
      ownWallRemaining,
      opponentWallRemaining,
      totalBricks,
    };
  }

  applyCharacterColors();

  function createSideEffects() {
    return {
      shield: { timer: 0, hits: 0, flash: 0 },
      bigPaddle: 0,
      smallPaddle: 0,
      speedBoost: { timer: 0, hits: 0 },
      slowField: 0,
      scatterShot: { timer: 0, hits: 0 },
      saw: 0,
      neuroReverse: 0,
      neuroMisdirect: 0,
      // Deprecated powerups kept as zeroed fields so older fallback renderers stay safe.
      magnet: 0,
      cloak: { timer: 0, hits: 0 },
      shockAmp: { timer: 0, hits: 0 },
      decoy: 0,
      reflector: { timer: 0, hits: 0 },
    };
  }

  function getSideOfPaddle(paddle) {
    return paddle === ai ? "ai" : "player";
  }

  function getPaddleBySide(side) {
    return side === "ai" ? ai : player;
  }

  function getColorBySide(side) {
    return side === "ai" ? ai.color : player.color;
  }

  function getOpponentSide(side) {
    return side === "player" ? "ai" : "player";
  }

  function getEffectTimer(side, key) {
    const effect = effects[side][key];
    return typeof effect === "number" ? effect : effect.timer;
  }

  function getPaddleRadius(paddle) {
    const side = getSideOfPaddle(paddle);
    let radius = paddleRadius;

    if (effects[side].bigPaddle > 0) radius *= 1.34;
    if (effects[side].smallPaddle > 0) radius = Math.max(3.8, puckRadius * 0.25);

    return radius;
  }

    G.effects = {
      player: createSideEffects(),
      ai: createSideEffects(),
    };

    G.puckFx = {
      cloakTimer: 0,
      cloakOwner: null,
      scatterGlowTimer: 0,
      lastHitSide: null,
      speedGlowTimer: 0,
      slowGlowTimer: 0,
      chaosTimer: 0,
    };

    Object.assign(G, {
      scaledFxAmount,
      fxShadow,
      createSideEffects,
      getSideOfPaddle,
      getPaddleBySide,
      getColorBySide,
      getOpponentSide,
      getEffectTimer,
      getPaddleRadius,
      getCharacterId,
      getCharacter,
      getCharacterColor,
      setCharacter,
      pickAiCharacter,
      applyCharacterColors,
      resetCharacterRoundFlags,
      canUseCharacterUltimate,
      getAiBattleContext,
    });
  }
})();


/* ===== install feedback controllers from feedback.js ===== */
(() => {
  window.AirHockeyHaptics?.install?.(window.AirHockeyGame, window.AirHockeyDOM);
  window.AirHockeyMusic?.install?.(window.AirHockeyGame, window.AirHockeyDOM);
})();


/* ===== combo.js ===== */
(() => {
  const G = window.AirHockeyGame;
  if (!G) return;

  const COMBO_WINDOW_MS = 1250;
  const DISPLAY_MS = 980;
  const END_FADE_MS = 380;

  const TIERS = [
    { at: 2, label: "HIT", text: (n) => `${n} HIT`, color: "#ffe875", size: 34, shake: 0, haptic: null },
    { at: 3, label: "COMBO", text: (n) => `${n} COMBO`, color: "#ffc94d", size: 42, shake: 8, haptic: "combo3" },
    { at: 5, label: "CHAIN", text: (n) => `${n} CHAIN`, color: "#fff06a", size: 50, shake: 13, haptic: "combo5" },
    { at: 8, label: "OVERDRIVE", text: (n) => `${n} OVERDRIVE`, color: "#ffbf4d", size: 60, shake: 20, haptic: "combo8" },
    { at: 12, label: "BRICK STORM", text: () => `BRICK STORM`, color: "#ffffff", size: 66, shake: 28, haptic: "combo12" },
  ];

  function makeComboState() {
    return {
      owner: null,
      count: 0,
      timerMs: 0,
      displayMs: 0,
      endMs: 0,
      x: G.W / 2,
      y: G.TOP_BRICK_Y + G.BRICK_WALL_H + 48,
      text: "",
      color: "#ffc94d",
      size: 42,
      pulse: 0,
      max: 0,
      lastHitAt: 0,
      tierFlags: Object.create(null),
      active: false,
    };
  }

  function ensureComboState() {
    if (!G.state.attackCombo) G.state.attackCombo = makeComboState();
    return G.state.attackCombo;
  }

  function getComboTier(count) {
    let tier = null;
    for (const entry of TIERS) {
      if (count >= entry.at) tier = entry;
    }
    return tier;
  }

  function resetCombo(reason = "reset") {
    const c = ensureComboState();
    if (c.count >= 3 && c.displayMs > 0 && reason === "timeout") {
      c.endMs = END_FADE_MS;
    } else {
      c.endMs = 0;
    }
    c.owner = null;
    c.count = 0;
    c.timerMs = 0;
    c.displayMs = 0;
    c.lastHitAt = 0;
    c.active = false;
    c.tierFlags = Object.create(null);
  }

  function forceEndCombo(reason = "end") {
    const c = ensureComboState();
    if (c.count >= 3) {
      c.endMs = END_FADE_MS;
    }
    c.owner = null;
    c.count = 0;
    c.timerMs = 0;
    c.displayMs = 0;
    c.active = false;
  }

  function registerBrickCombo(owner, brick, hit) {
    const c = ensureComboState();

    // Only player offensive hits on the enemy/top wall create the arcade combo.
    // AI breaking the player's wall should feel dangerous, not rewarding.
    if (owner !== "player") {
      if (c.active) forceEndCombo("enemy-hit");
      return;
    }

    const now = performance.now();
    if (!c.active || c.owner !== owner || now - c.lastHitAt > COMBO_WINDOW_MS) {
      c.owner = owner;
      c.count = 0;
      c.tierFlags = Object.create(null);
    }

    c.count += 1;
    c.max = Math.max(c.max || 0, c.count);
    c.timerMs = COMBO_WINDOW_MS;
    c.displayMs = c.count >= 2 ? DISPLAY_MS : 0;
    c.endMs = 0;
    c.active = true;
    c.lastHitAt = now;
    c.x = brick.x + brick.w / 2;
    c.y = brick.y + brick.h / 2;

    const tier = getComboTier(c.count);
    if (tier) {
      c.text = tier.text(c.count);
      c.color = tier.color;
      c.size = tier.size;
      c.pulse = 1;

      // Small local text for 2 hit, larger tier text from 3 onward.
      G.spawnFloatingText?.(c.x, c.y - 22, c.text, tier.color);

      if (!c.tierFlags[tier.at]) {
        c.tierFlags[tier.at] = true;

        if (tier.at >= 3) {
          const power = tier.at >= 12 ? 2.1 : tier.at >= 8 ? 1.7 : tier.at >= 5 ? 1.35 : 1.05;
          G.spawnShockwave?.(c.x, c.y, tier.color, power);
          G.spawnParticles?.(c.x, c.y, tier.color, tier.at >= 8 ? 74 : tier.at >= 5 ? 50 : 34, 8 + power * 3.2);
          G.spawnSparks?.(hit?.x ?? c.x, hit?.y ?? c.y, tier.color, tier.at >= 8 ? 82 : tier.at >= 5 ? 56 : 36, power, hit?.nx ?? 0, hit?.ny ?? -1);
          G.state.screenShake = Math.max(G.state.screenShake, tier.shake);
          if (tier.at >= 8) G.state.hitStopTimer = Math.max(G.state.hitStopTimer, 42 + tier.at * 2);
          G.comboTierSound?.(tier.at);
          G.haptic?.(tier.haptic, { force: tier.at >= 8 });
        }
      }
    }
  }

  function updateComboState(elapsedMs) {
    const c = ensureComboState();
    const ms = Math.max(0, elapsedMs || 0);
    if (c.pulse > 0) c.pulse = Math.max(0, c.pulse - ms / 280);
    if (c.displayMs > 0) c.displayMs = Math.max(0, c.displayMs - ms);
    if (c.endMs > 0) c.endMs = Math.max(0, c.endMs - ms);

    if (!c.active) return;

    c.timerMs -= ms;
    if (c.timerMs <= 0) {
      forceEndCombo("timeout");
      return;
    }

    // Once the puck returns to the player's half, the attack wave is over.
    if (G.puck.y > G.centerY + G.puckRadius * 1.5) {
      forceEndCombo("returned-half");
    }
  }

  function getComboDisplay() {
    const c = ensureComboState();
    if (c.displayMs <= 0 && c.endMs <= 0) return null;
    const alpha = c.displayMs > 0 ? Math.min(1, c.displayMs / 180) : Math.min(0.45, c.endMs / END_FADE_MS);
    return {
      count: c.count,
      text: c.text,
      color: c.color,
      size: c.size,
      x: c.x,
      y: c.y,
      alpha,
      pulse: c.pulse,
      timerRatio: Math.max(0, c.timerMs / COMBO_WINDOW_MS),
    };
  }

  Object.assign(G, {
    makeComboState,
    ensureComboState,
    getComboTier,
    registerBrickCombo,
    updateComboState,
    resetCombo,
    forceEndCombo,
    getComboDisplay,
  });

  ensureComboState();
})();


/* ===== layout.js ===== */
(() => {
  const G = window.AirHockeyGame;
  with (G) {
  function openPauseOverlay() {
    if (window.NeonOnlineGameBridge?.isActive?.()) {
      G.showBanner?.(G.state, "網路對戰不能由單一玩家暫停", 1200);
      return;
    }
    state.pauseFrameDrawn = false;
    if (state.gameState === GAME_STATE.PLAYING) {
      setGameState(state, GAME_STATE.PAUSED);
      showBanner(state, "已暫停", 650);
      pauseSound();
    }

    document.body.classList.add("pause-open");
    pauseMenuButton?.setAttribute("aria-expanded", "true");
    pauseOverlay?.setAttribute("aria-hidden", "false");
  }

  function closePauseOverlay() {
    state.pauseFrameDrawn = false;
    document.body.classList.remove("pause-open");
    pauseMenuButton?.setAttribute("aria-expanded", "false");
    pauseOverlay?.setAttribute("aria-hidden", "true");
  }

  function resizeGameRenderer() {
    if (typeof resizeRenderer === "function") resizeRenderer();
  }

  function resetPuck(direction = Math.random() > 0.5 ? 1 : -1) {
    puck.x = W / 2;
    puck.y = centerY;

    const angle = -Math.PI / 2 + direction * (Math.random() * 0.52 - 0.26);
    const speed = 8.8;

    puck.vx = Math.sin(angle) * speed;
    puck.vy = Math.cos(angle) * speed * direction;

    state.rally = 0;
    trail.length = 0;
  }

  function getTopPaddleMinY() {
    return TOP_BRICK_Y + BRICK_WALL_H + paddleRadius + 12;
  }

  function getPlayerPaddleMaxY() {
    return BOTTOM_BRICK_Y - paddleRadius - 12;
  }

    Object.assign(G, {
      openPauseOverlay,
      closePauseOverlay,
      resizeGameRenderer,
      resetPuck,
      getTopPaddleMinY,
      getPlayerPaddleMaxY
    });
  }
})();


/* ===== bricks.js ===== */
(() => {
  const G = window.AirHockeyGame;
  with (G) {
  function getBrickColorForWallSide(side) {
    return side === "top"
      ? (getCharacterColor?.("ai", "primary") || "#ff476a")
      : (getCharacterColor?.("player", "primary") || "#38e8ff");
  }

  function refreshBrickWallColors() {
    topBricks?.forEach((brick) => { brick.color = getBrickColorForWallSide("top"); });
    bottomBricks?.forEach((brick) => { brick.color = getBrickColorForWallSide("bottom"); });
  }

  function makeBricks(side) {
    const y0 = side === "top" ? TOP_BRICK_Y : BOTTOM_BRICK_Y;
    const color = getBrickColorForWallSide(side);
    const bricks = [];

    for (let row = 0; row < BRICK_ROWS; row++) {
      for (let col = 0; col < BRICK_COLS; col++) {
        bricks.push({
          side,
          row,
          col,
          x: BRICK_SIDE_MARGIN + col * (BRICK_W + BRICK_GAP),
          y: y0 + row * (BRICK_H + BRICK_GAP),
          w: BRICK_W,
          h: BRICK_H,
          color,
          alive: true,
          flash: 0,
          restoreFlash: 0,
          powerType: null,
          goldEdge: false,
          goldRageOwner: null,
          specialType: null,
          virusOwner: null,
          virusTimer: 0,
        });
      }
    }

    return bricks;
  }

  function resetBrickWalls() {
    topBricks = makeBricks("top");
    bottomBricks = makeBricks("bottom");
    assignPowerBricks(topBricks);
    assignPowerBricks(bottomBricks);
  }

  function assignPowerBricks(bricks) {
    const candidates = [...bricks].sort(() => Math.random() - 0.5);
    const chosen = [];

    for (const brick of candidates) {
      const tooClose = chosen.some((picked) => picked.row === brick.row && Math.abs(picked.col - brick.col) <= 1);
      if (tooClose) continue;
      chosen.push(brick);
      if (chosen.length >= POWER_BRICKS_PER_SIDE) break;
    }

    chosen.forEach((brick, index) => {
      brick.powerType = POWER_TYPES[(Math.floor(Math.random() * POWER_TYPES.length) + index) % POWER_TYPES.length];
    });
  }

  function getBricks(side) {
    return side === "top" ? topBricks : bottomBricks;
  }

  function getRemainingBricks(side) {
    return getBricks(side).filter((brick) => brick.alive).length;
  }

  function getTotalBricks() {
    return BRICK_COLS * BRICK_ROWS;
  }

    Object.assign(G, {
      makeBricks,
      resetBrickWalls,
      assignPowerBricks,
      getBrickColorForWallSide,
      refreshBrickWallColors,
      getBricks,
      getRemainingBricks,
      getTotalBricks
    });
  }
})();


/* ===== fx.js ===== */
(() => {
  const G = window.AirHockeyGame;
  with (G) {
  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function spawnFloatingText(x, y, text, color = "#ffffff") {
    floatingTexts.push({ x, y, text, color, life: 80, maxLife: 80, vy: -0.45 });
    if (floatingTexts.length > 18) floatingTexts.shift();
  }

  function spawnPowerBurst(x, y, type, side) {
    const meta = POWER_META[type] || POWER_META.shield;
    powerBursts.push({
      x,
      y,
      icon: meta.icon,
      label: meta.label,
      color: meta.color,
      side,
      r: 22,
      life: 72,
      maxLife: 72,
    });
    if (powerBursts.length > 14) powerBursts.shift();
  }

  function spawnParticles(x, y, color, amount = 18, power = 7) {
    amount = scaledFxAmount(amount);
    if (amount <= 0) return;
    power *= lowPowerMode ? 0.82 : 1;

    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * power + 1.5;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 34 + Math.random() * 20,
        maxLife: 54,
        size: 3 + Math.random() * 5,
        color,
      });
    }

    if (particles.length > PARTICLE_CAP) particles.splice(0, particles.length - PARTICLE_CAP);
  }

  function spawnSparks(x, y, color, amount = 18, power = 1, normalX = 0, normalY = 0) {
    amount = scaledFxAmount(amount);
    if (amount <= 0) return;
    power *= lowPowerMode ? 0.85 : 1;
    const baseAngle = Math.atan2(normalY, normalX);

    for (let i = 0; i < amount; i++) {
      const spread = (Math.random() - 0.5) * Math.PI * 1.15;
      const fallback = Math.random() * Math.PI * 2;
      const angle = normalX || normalY ? baseAngle + spread : fallback;
      const speed = 4.2 + Math.random() * 10 * power;

      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 10 + Math.random() * 14,
        maxLife: 24,
        length: 10 + Math.random() * 28 * power,
        width: 1 + Math.random() * 2.2,
        color,
      });
    }

    if (sparks.length > SPARK_CAP) sparks.splice(0, sparks.length - SPARK_CAP);
  }

  function spawnShockwave(x, y, color, power = 1) {
    if (ultraLowPowerMode && shockwaves.length >= SHOCKWAVE_CAP) return;
    power *= ultraLowPowerMode ? 0.42 : lowPowerMode ? 0.72 : 1;
    shockwaves.push({
      x,
      y,
      r: 14,
      maxR: 54 + 58 * power,
      life: 14 + 7 * power,
      maxLife: 14 + 7 * power,
      width: 2.2 + 3.2 * power,
      color,
    });

    if (shockwaves.length > SHOCKWAVE_CAP) shockwaves.shift();
  }

  function spawnPaddleGhost(paddle) {
    if (GHOST_CAP <= 0) return;
    const speed = Math.hypot(paddle.vx, paddle.vy);
    if (speed < 1.4) return;
    if (lowPowerMode && Math.random() < 0.55) return;

    paddleGhosts.push({
      x: paddle.x,
      y: paddle.y,
      radius: getPaddleRadius(paddle),
      color: paddle.color,
      life: 12,
      maxLife: 12,
    });

    if (paddleGhosts.length > GHOST_CAP) paddleGhosts.shift();
  }

  function triggerImpact(x, y, color, power, normalX, normalY, kind = "wall") {
    const safePower = clamp(power, 0.65, 1.65);

    state.screenShake = Math.max(state.screenShake, (ultraLowPowerMode ? 4 : 9) + safePower * (ultraLowPowerMode ? 4 : 11));
    state.hitStopTimer = Math.max(state.hitStopTimer, ultraLowPowerMode ? 0 : kind === "paddle" ? 52 + safePower * 18 : 18 + safePower * 10);

    spawnParticles(x, y, color, Math.round(12 + safePower * 16), 3 + safePower * 4);
    spawnSparks(x, y, color, Math.round(18 + safePower * 24), safePower, normalX, normalY);
    spawnShockwave(x, y, color, safePower);

    const pan = audioPanAtX?.(x) ?? 0;
    if (kind === "paddle") {
      paddleSound(color === ai.color, safePower, pan);
    } else if (kind === "gate") {
      gatePressureSound?.(safePower, y < centerY ? "ai" : "player", pan);
    } else {
      railHitSound?.(safePower, pan);
    }
  }

  function triggerGoalEffect(isPlayer, isMatchWin = false) {
    const color = isPlayer ? "#38e8ff" : "#ff476a";
    const y = isPlayer ? rail : H - rail;

    state.screenShake = isMatchWin ? 44 : 36;
    state.flashAlpha = isMatchWin ? 0.94 : 0.82;
    state.hitStopTimer = Math.max(state.hitStopTimer, isMatchWin ? 150 : 120);

    if (isMatchWin) matchWinSound?.(isPlayer);
    else roundWinSound?.(isPlayer);
    spawnParticles(W / 2, y, color, 90, 14);
    spawnSparks(W / 2, y, color, 120, 1.55, 0, isPlayer ? 1 : -1);
    spawnShockwave(W / 2, y, color, 1.75);
    setTimeout(() => spawnShockwave(W / 2, centerY, "#ffffff", 1.2), 90);
  }

  function updateParticles(dt, options = {}) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= dt;

      if (p.life <= 0) particles.splice(i, 1);
    }

    for (const t of trail) t.life -= dt;
    while (trail.length && trail[0].life <= 0) trail.shift();

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];

      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.92;
      s.vy *= 0.92;
      s.life -= dt;

      if (s.life <= 0) sparks.splice(i, 1);
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const w = shockwaves[i];
      const t = 1 - w.life / w.maxLife;

      w.r = 14 + (w.maxR - 14) * t;
      w.life -= dt;

      if (w.life <= 0) shockwaves.splice(i, 1);
    }

    if (Array.isArray(ultTelegraphs)) {
      for (let i = ultTelegraphs.length - 1; i >= 0; i--) {
        const t = ultTelegraphs[i];
        t.life -= dt;
        if (t.life <= 0) ultTelegraphs.splice(i, 1);
      }
    }

    for (let i = paddleGhosts.length - 1; i >= 0; i--) {
      const g = paddleGhosts[i];
      g.life -= dt;
      g.radius += 1.2 * dt;
      if (g.life <= 0) paddleGhosts.splice(i, 1);
    }

    if (G.puckTrailOverrideTimer > 0) {
      G.puckTrailOverrideTimer = Math.max(0, G.puckTrailOverrideTimer - dt);
      if (G.puckTrailOverrideTimer <= 0) G.puckTrailOverrideColor = null;
    }

    if (options.visualOnly) {
      for (let i = powerBursts.length - 1; i >= 0; i--) {
        const burst = powerBursts[i];
        burst.life = Math.max(0, (Number(burst.life) || 0) - dt);
        if (Number.isFinite(burst.r)) burst.r += 2.1 * dt;
        if (burst.life <= 0) powerBursts.splice(i, 1);
      }
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const item = floatingTexts[i];
        item.life = Math.max(0, (Number(item.life) || 0) - dt);
        if (Number.isFinite(item.y)) item.y -= 0.55 * dt;
        if (item.life <= 0) floatingTexts.splice(i, 1);
      }
      if (Array.isArray(G.rageBeams)) {
        for (let i = G.rageBeams.length - 1; i >= 0; i--) {
          const beam = G.rageBeams[i];
          beam.life = Math.max(0, (Number(beam.life) || 0) - dt);
          if (beam.life <= 0) G.rageBeams.splice(i, 1);
        }
      }
      for (const pickup of pickups) {
        if (Number.isFinite(pickup.x) && Number.isFinite(pickup.vx)) pickup.x += pickup.vx * dt;
        if (Number.isFinite(pickup.y) && Number.isFinite(pickup.vy)) pickup.y += pickup.vy * dt;
        if (Number.isFinite(pickup.phase)) pickup.phase += 0.08 * dt;
      }
      for (const clone of shadowClones) {
        if (Number.isFinite(clone.x) && Number.isFinite(clone.vx)) clone.x += clone.vx * dt;
        if (Number.isFinite(clone.y) && Number.isFinite(clone.vy)) clone.y += clone.vy * dt;
      }
    } else {
      updatePowerSystems(dt);
      updateRageSystems?.(dt);
    }

    if (state.goalTimer > 0) state.goalTimer -= dt;
    state.flashAlpha *= 0.9;
  }

    Object.assign(G, {
      randomBetween,
      spawnFloatingText,
      spawnPowerBurst,
      spawnParticles,
      spawnSparks,
      spawnShockwave,
      spawnPaddleGhost,
      triggerImpact,
      triggerGoalEffect,
      updateParticles
    });
  }
})();


/* ===== powerups.js ===== */
(() => {
  const G = window.AirHockeyGame;
  with (G) {
  function spawnPickupFromBrick(brick) {
    if (!brick.powerType) return;

    const owner = brick.side === "top" ? "player" : "ai";
    const activeForOwner = pickups.filter((pickup) => pickup.owner === owner).length;
    if (activeForOwner >= 1) return;

    const fromLeft = Math.random() > 0.5;
    const targetY = owner === "player"
      ? randomBetween(centerY + 100, getPlayerPaddleMaxY() - 78)
      : randomBetween(getTopPaddleMinY() + 78, centerY - 100);

    const pickup = {
      type: brick.powerType,
      owner,
      x: fromLeft ? -55 : W + 55,
      y: targetY,
      vx: fromLeft ? randomBetween(2.4, 3.25) : -randomBetween(2.4, 3.25),
      vy: randomBetween(-0.35, 0.35),
      baseY: targetY,
      phase: Math.random() * Math.PI * 2,
      life: PICKUP_TTL,
      maxLife: PICKUP_TTL,
      size: 24,
    };

    pickups.push(pickup);
    if (owner === "player") haptic?.("powerBrick");
    spawnPowerBurst(brick.x + brick.w / 2, brick.y + brick.h / 2, brick.powerType, owner);
    spawnFloatingText(brick.x + brick.w / 2, brick.y - 12, POWER_META[brick.powerType].label, POWER_META[brick.powerType].color);
  }

  function restoreBricks(side, ratio = 0.3) {
    const bricks = getBricks(side);
    const missing = bricks.filter((brick) => !brick.alive).sort(() => Math.random() - 0.5);
    const count = Math.min(missing.length, Math.max(1, Math.ceil(getTotalBricks() * ratio)));
    const restored = missing.slice(0, count);

    for (const brick of restored) {
      brick.alive = true;
      brick.restoreFlash = 1;
      if (!brick.powerType && Math.random() < 0.22) {
        brick.powerType = POWER_TYPES[Math.floor(Math.random() * POWER_TYPES.length)];
      }
      spawnParticles(brick.x + brick.w / 2, brick.y + brick.h / 2, brick.color, 9, 3.6);
    }

    return restored.length;
  }

  function activatePower(type, side) {
    const owner = getPaddleBySide(side);
    const opponent = getOpponentSide(side);
    const meta = POWER_META[type] || POWER_META.shield;

    switch (type) {
      case "shield":
        effects[side].shield.timer = POWER_DURATIONS.shield;
        effects[side].shield.hits = 4;
        effects[side].shield.flash = 1;
        break;
      case "restore": {
        const restored = restoreBricks(side, 0.3);
        spawnFloatingText(owner.x, owner.y - 78, `修復 ${restored} 磚`, meta.color);
        break;
      }
      case "bigPaddle":
        effects[side].bigPaddle = POWER_DURATIONS.bigPaddle;
        break;
      case "shrinkOpponent":
        effects[opponent].smallPaddle = POWER_DURATIONS.shrinkOpponent;
        break;
      case "speedBall":
        effects[side].speedBoost.timer = POWER_DURATIONS.speedBall;
        effects[side].speedBoost.hits = 4;
        break;
      case "slowBall":
        effects[side].slowField = POWER_DURATIONS.slowBall;
        break;
      case "scatterShot":
        effects[side].scatterShot.timer = POWER_DURATIONS.scatterShot;
        effects[side].scatterShot.hits = 4;
        break;
      case "saw":
        effects[side].saw = POWER_DURATIONS.saw;
        break;
      default:
        break;
    }

    state.screenShake = Math.max(state.screenShake, 12);
    state.flashAlpha = Math.max(state.flashAlpha, 0.08);
    spawnPowerBurst(owner.x, owner.y, type, side);
    spawnParticles(owner.x, owner.y, meta.color, 30, 8);
    spawnShockwave(owner.x, owner.y, meta.color, 1.15);
    spawnFloatingText(owner.x, owner.y - 84, `${meta.label}啟動`, meta.color);
    if (side === "player") haptic?.("powerup");
    showBanner(state, `${side === "player" ? "玩家" : "AI"}：${meta.label}`, 950);
    powerupSound?.(type, side, audioPanAtX?.(owner.x) ?? 0);
  }

  function decrementTimedEffects(side, dt) {
    const e = effects[side];
    e.bigPaddle = Math.max(0, e.bigPaddle - dt);
    e.smallPaddle = Math.max(0, e.smallPaddle - dt);
    e.slowField = Math.max(0, e.slowField - dt);
    e.saw = Math.max(0, e.saw - dt);
    e.neuroReverse = Math.max(0, (e.neuroReverse || 0) - dt);
    e.neuroMisdirect = Math.max(0, (e.neuroMisdirect || 0) - dt);
    e.shield.flash = Math.max(0, (e.shield.flash || 0) - dt / 18);

    for (const key of ["shield", "speedBoost", "scatterShot"]) {
      e[key].timer = Math.max(0, e[key].timer - dt);
      if (e[key].timer <= 0 || e[key].hits <= 0) {
        e[key].timer = 0;
        e[key].hits = 0;
      }
    }
  }

  function updatePickups(dt) {
    for (let i = pickups.length - 1; i >= 0; i--) {
      const pickup = pickups[i];
      const meta = POWER_META[pickup.type] || POWER_META.shield;
      pickup.phase += 0.085 * dt;
      pickup.x += pickup.vx * dt;
      pickup.y += pickup.vy * dt + Math.sin(pickup.phase) * 0.22 * dt;
      pickup.life -= dt;

      if (pickup.x > 72 && pickup.x < W - 72) {
        pickup.vx *= Math.pow(0.988, dt);
      }

      const ownerPaddle = getPaddleBySide(pickup.owner);
      const radius = getPaddleRadius(ownerPaddle);
      const dist = Math.hypot(pickup.x - ownerPaddle.x, pickup.y - ownerPaddle.y);

      if (dist < radius + pickup.size + 4) {
        activatePower(pickup.type, pickup.owner);
        pickups.splice(i, 1);
        continue;
      }

      if (pickup.life <= 0 || pickup.x < -90 || pickup.x > W + 90) {
        spawnParticles(pickup.x, pickup.y, meta.color, 18, 4);
        spawnFloatingText(pickup.x, pickup.y, "MISS", "#9fb2c7");
        pickups.splice(i, 1);
      }
    }
  }


  function updateVirusBricks(dt) {
    for (const brick of topBricks.concat(bottomBricks)) {
      if (!brick.virusTimer) continue;
      brick.virusTimer = Math.max(0, brick.virusTimer - dt);
      if (brick.virusTimer <= 0) {
        brick.virusTimer = 0;
        brick.virusOwner = null;
        if (brick.specialType === "virus") brick.specialType = null;
      }
    }
  }

  function updatePowerSystems(dt) {
    decrementTimedEffects("player", dt);
    decrementTimedEffects("ai", dt);
    updateVirusBricks(dt);
    updatePickups(dt);

    puckFx.cloakTimer = Math.max(0, puckFx.cloakTimer - dt);
    puckFx.scatterGlowTimer = Math.max(0, (puckFx.scatterGlowTimer || 0) - dt);
    puckFx.speedGlowTimer = Math.max(0, puckFx.speedGlowTimer - dt);
    puckFx.slowGlowTimer = Math.max(0, puckFx.slowGlowTimer - dt);
    puckFx.chaosTimer = Math.max(0, puckFx.chaosTimer - dt);

    for (let i = powerBursts.length - 1; i >= 0; i--) {
      const b = powerBursts[i];
      b.life -= dt;
      b.r += 1.9 * dt;
      if (b.life <= 0) powerBursts.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const f = floatingTexts[i];
      f.life -= dt;
      f.y += f.vy * dt;
      if (f.life <= 0) floatingTexts.splice(i, 1);
    }
  }

  function getActiveBuffs(side) {
    const e = effects[side];
    const buffs = [];
    if (e.shield.timer > 0) buffs.push(["shield", e.shield.timer / POWER_DURATIONS.shield, e.shield.hits]);
    if (e.bigPaddle > 0) buffs.push(["bigPaddle", e.bigPaddle / POWER_DURATIONS.bigPaddle]);
    if (e.smallPaddle > 0) buffs.push(["shrinkOpponent", e.smallPaddle / POWER_DURATIONS.shrinkOpponent]);
    if (e.speedBoost.timer > 0) buffs.push(["speedBall", e.speedBoost.timer / POWER_DURATIONS.speedBall, e.speedBoost.hits]);
    if (e.slowField > 0) buffs.push(["slowBall", e.slowField / POWER_DURATIONS.slowBall]);
    if (e.scatterShot.timer > 0) buffs.push(["scatterShot", e.scatterShot.timer / POWER_DURATIONS.scatterShot, e.scatterShot.hits]);
    if (e.saw > 0) buffs.push(["saw", e.saw / POWER_DURATIONS.saw]);
    if (e.neuroReverse > 0) buffs.push(["virus", Math.min(1, e.neuroReverse / 132)]);
    return buffs;
  }

    Object.assign(G, {
      spawnPickupFromBrick,
      restoreBricks,
      activatePower,
      decrementTimedEffects,
      updatePickups,
      updateVirusBricks,
      updatePowerSystems,
      getActiveBuffs
    });
  }
})();


/* ===== rage.js ===== */
(() => {
  const G = window.AirHockeyGame;
  if (!G) return;

  with (G) {
  const RAGE_POINT_COST = 100;
  const RAGE_MAX = 200;
  const TEST_SHORTCUTS_ENABLED = true;
  const RAGE_ATTACK_BRICK_GAIN = 7;
  const RAGE_TAKE_BRICK_DAMAGE_GAIN = 3.5;
  const RAGE_ATTACK_GATE_GAIN = 5;
  const RAGE_TAKE_GATE_PRESSURE_GAIN = 8;
  const RAGE_DEFENSE_SAVE_GAIN = 8;
  const RAGE_GOLD_BRICK_GAIN = 5;
  const RAGE_VIRUS_CHAIN_GAIN = 5;
  const RAGE_CLONE_BRICK_BONUS = 8;
  const RAGE_GOAL_HIT_COOLDOWN = 30;
  const RAGE_DEFENSE_SAVE_COOLDOWN = 36;
  const RAGE_BEAM_LIFE = 36;
  const RAGE_FIRE_TIMER = 52;
  const RAGE_CAST_DELAY_FRAMES = 30;
  const RAGE_CAST_FREEZE_MS = 1250; // v52: shorter hit-stop; avoids looking like a browser hang when ULT HUD opens.
  const RAGE_CHAIN_FREEZE_MS = 650; // v91: the queued second cast keeps the banner, but repeats a shorter global freeze.
  const SWAP_RITUAL_MS = 320;
  const WORMHOLE_AIM_MS = 360;
  const WORMHOLE_PRE_FIRE_MS = Math.max(0, WORMHOLE_AIM_MS - 100);
  const MATRIX_PRIME_MS = 320;
  const CLONE_SPLIT_MS = 480;
  const CLONE_PRE_SPLIT_MS = Math.max(0, CLONE_SPLIT_MS - 120);
  const VIRUS_LINK_MS = 760;
  const FIRE_CHARGE_MS = 260;
  const ULTIMATE_DUCK_MS = {
    fire: 2450,
    swap: 2520,
    matrix: 2520,
    clone: 2700,
    virus: 3000,
    sniper: 2580,
  };
  const RAGE_COLOR = "#ffc94d";
  const RAGE_PLAYER_UI_COLOR = "#38e8ff";
  const RAGE_AI_UI_COLOR = "#ff476a";
  const ULT_PRESENTATION = window.AirHockeyUltimatePresentation || {};

  function getRageUiColor(side) {
    return getCharacterColor?.(side, "primary") || (side === "player" ? RAGE_PLAYER_UI_COLOR : RAGE_AI_UI_COLOR);
  }

  function getRageUltColor(side) {
    return getCharacterColor?.(side, "secondary") || getRageUiColor(side);
  }

  function isValidRageSide(side) {
    return side === "player" || side === "ai";
  }

  function getCharacterRageProfile(side) {
    const character = getCharacter?.(side);
    return character?.rageProfile || {};
  }

  function getRageProfileValue(side, key, fallback = 1) {
    const value = Number(getCharacterRageProfile(side)?.[key]);
    return Number.isFinite(value) ? Math.max(0, value) : fallback;
  }

  function getBrickOwnerSide(brick) {
    return brick?.side === "bottom" ? "player" : brick?.side === "top" ? "ai" : null;
  }

  // Legacy compatibility shim. v49 rage is responsibility-based, not one global multiplier.
  function getCharacterRageMultiplier() {
    return 1;
  }

  function createRageMeter() {
    return {
      value: 0,
      ready: false, // legacy renderer compatibility; derived from value >= 100
      goalHitCooldown: 0,
      defenseSaveCooldown: 0,
      fireTimer: 0,
      castTimer: 0,
      castResolveTimer: 0,
      aiReleaseTimer: 0,
      aiWaitOverflow: 0,
      pulse: 0,
      readyJoltTimer: 0,
      casting: false,
      blastStarted: false,
      activeCast: null,
      queuedCast: null,
      queuedResolveTimer: 0,
      pendingBlast: null,
      lastCastEndedAt: 0,
      chainCount: 0,
    };
  }

  function clearUltimateFreezeTimeouts() {
    if (!Array.isArray(G.ultimateFreezeTimeouts)) G.ultimateFreezeTimeouts = [];
    while (G.ultimateFreezeTimeouts.length) {
      clearTimeout(G.ultimateFreezeTimeouts.pop());
    }
  }

  function clearRageActionTimeouts() {
    if (!Array.isArray(G.rageActionTimeouts)) G.rageActionTimeouts = [];
    while (G.rageActionTimeouts.length) {
      clearTimeout(G.rageActionTimeouts.pop());
    }
  }

  function queueRageAction(callback, ms) {
    if (typeof callback !== "function") return null;
    if (!Array.isArray(G.rageActionTimeouts)) G.rageActionTimeouts = [];
    const timer = setTimeout(() => {
      const index = G.rageActionTimeouts.indexOf(timer);
      if (index >= 0) G.rageActionTimeouts.splice(index, 1);
      if (state.gameState !== GAME_STATE.PLAYING) return;
      callback();
    }, ms);
    G.rageActionTimeouts.push(timer);
    return timer;
  }

  function msToFrames(ms) {
    return Math.max(1, ms / 16.67);
  }

  function pushUltTelegraph(effect) {
    if (!effect) return null;
    if (!Array.isArray(G.ultTelegraphs)) G.ultTelegraphs = [];
    const life = effect.life ?? effect.maxLife ?? 24;
    const item = {
      ...effect,
      life,
      maxLife: effect.maxLife ?? life,
    };
    G.ultTelegraphs.push(item);
    if (G.ultTelegraphs.length > 80) G.ultTelegraphs.splice(0, G.ultTelegraphs.length - 80);
    return item;
  }

  function tintLiveFxForUltimate(color, life = 42) {
    if (!color) return;

    // Existing puck trail / particles may have been created before the ult cast.
    // Recolor them here so quantum swap does not keep the default yellow puck sparks.
    if (Array.isArray(trail)) {
      for (const item of trail) item.color = color;
    }
    if (Array.isArray(particles)) {
      for (const item of particles) item.color = color;
    }
    if (Array.isArray(sparks)) {
      for (const item of sparks) item.color = color;
    }

    G.puckTrailOverrideColor = color;
    G.puckTrailOverrideTimer = Math.max(G.puckTrailOverrideTimer || 0, life);
  }

  function getWallBounds(bricks) {
    const aliveOrAll = bricks.filter((brick) => brick.alive);
    const list = aliveOrAll.length ? aliveOrAll : bricks;
    if (!list.length) return null;

    const minX = Math.min(...list.map((brick) => brick.x));
    const minY = Math.min(...list.map((brick) => brick.y));
    const maxX = Math.max(...list.map((brick) => brick.x + brick.w));
    const maxY = Math.max(...list.map((brick) => brick.y + brick.h));
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  function getWallRowBounds(bricks, row) {
    const rowBricks = bricks.filter((brick) => brick.alive && brick.row === row);
    if (!rowBricks.length) return null;

    const minX = Math.min(...rowBricks.map((brick) => brick.x));
    const minY = Math.min(...rowBricks.map((brick) => brick.y));
    const maxX = Math.max(...rowBricks.map((brick) => brick.x + brick.w));
    const maxY = Math.max(...rowBricks.map((brick) => brick.y + brick.h));
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  function pulseWallRow(bricks, row, color, label = "") {
    const bounds = getWallRowBounds(bricks, row);
    if (!bounds) return;

    for (const brick of bricks) {
      if (brick.alive && brick.row === row) brick.flash = 1;
    }

    pushUltTelegraph({
      type: "rowPulse",
      x: bounds.x - 6,
      y: bounds.y - 5,
      w: bounds.w + 12,
      h: bounds.h + 10,
      color,
      label,
      life: 18,
      maxLife: 18,
    });

    spawnSparks(bounds.x + bounds.w / 2, bounds.y + bounds.h / 2, color, 18, 0.58, 0, 0);
  }

  function pulseWallGhost(bricks, color, offsetY = 0) {
    const bounds = getWallBounds(bricks);
    if (!bounds) return;

    pushUltTelegraph({
      type: "wallGhost",
      x: bounds.x - 8,
      y: bounds.y - 8,
      w: bounds.w + 16,
      h: bounds.h + 16,
      color,
      offsetY,
      life: 28,
      maxLife: 28,
    });
  }

  function pulseTargetBrick(brick, color, life = 26) {
    if (!brick?.alive) return;
    brick.flash = 1;
    pushUltTelegraph({
      type: "brickPulse",
      x: brick.x - 4,
      y: brick.y - 4,
      w: brick.w + 8,
      h: brick.h + 8,
      color,
      life,
      maxLife: life,
    });
  }

  function pulseRing(x, y, color, options = {}) {
    const life = options.life ?? 24;
    pushUltTelegraph({
      type: "ring",
      x,
      y,
      color,
      rStart: options.rStart ?? 24,
      rEnd: options.rEnd ?? 126,
      width: options.width ?? 4.5,
      shrink: Boolean(options.shrink),
      life,
      maxLife: options.maxLife ?? life,
    });
  }

  function pulseCrosshair(x, y, color, options = {}) {
    const life = options.life ?? 34;
    pushUltTelegraph({
      type: "crosshair",
      x,
      y,
      color,
      radius: options.radius ?? 46,
      life,
      maxLife: options.maxLife ?? life,
    });
  }

  function pulseJamField(x, y, color, options = {}) {
    const life = options.life ?? 28;
    pushUltTelegraph({
      type: "jamField",
      x,
      y,
      color,
      noiseColor: options.noiseColor || "#8c1f5c",
      radius: options.radius ?? 54,
      life,
      maxLife: options.maxLife ?? life,
    });
  }

  function pulseDrainLink(x1, y1, x2, y2, color, options = {}) {
    const life = options.life ?? 24;
    pushUltTelegraph({
      type: "drainBeam",
      x1,
      y1,
      x2,
      y2,
      color,
      width: options.width ?? 20,
      life,
      maxLife: options.maxLife ?? life,
    });
  }

  function pulseQuantumSigil(x, y, color, options = {}) {
    const life = options.life ?? msToFrames(SWAP_RITUAL_MS);
    pushUltTelegraph({
      type: "quantumSigil",
      x,
      y,
      color,
      subColor: options.subColor || "#f0c8ff",
      radius: options.radius ?? Math.min(W * 0.30, 210),
      rotations: options.rotations ?? 1.72,
      label: options.label || "S",
      life,
      maxLife: options.maxLife ?? life,
    });
  }

  function extendPuckTrailForFreeze() {
    const speed = Math.hypot(puck.vx, puck.vy);
    const dirX = speed > 0.01 ? puck.vx / speed : 0;
    const dirY = speed > 0.01 ? puck.vy / speed : 0;
    const segments = speed > 1.2 ? 9 : 5;
    for (let i = segments; i >= 1; i--) {
      trail.push({
        x: puck.x - dirX * i * 14,
        y: puck.y - dirY * i * 14,
        speed: Math.max(18, speed * 8),
        life: 38 + i * 2,
        maxLife: 38 + i * 2,
      });
    }
    const maxTrail = (lowPowerMode ? 18 : 34) + Math.round(Math.min(lowPowerMode ? 8 : 18, speed));
    while (trail.length > maxTrail + 10) trail.shift();
  }

  function showUltimateFreezeHud(side, character, options = {}) {
    try {
      showUltimateFreezeHudInner(side, character, options);
    } catch (err) {
      // v54：任何一步（含頭像套用）出錯都只 log，不讓例外往外丟，
      // 避免中斷 rAF 遊戲主迴圈造成整場「當機」卡死。
      console.warn('showUltimateFreezeHud failed, skipped:', err);
    }
  }

  function showUltimateFreezeHudInner(side, character, options = {}) {
    const hud = window.AirHockeyDOM?.ultimateFreezeHud;
    if (!hud) return;

    clearUltimateFreezeTimeouts();

    const meta = ULT_PRESENTATION[character?.id] || ULT_PRESENTATION.fire;
    const quote = meta.quotes[Math.floor(Math.random() * meta.quotes.length)] || "Fire!";
    const icon = window.AirHockeyDOM?.ultimateFreezeIcon;
    const nameEl = window.AirHockeyDOM?.ultimateFreezeCharacter;
    const titleEl = window.AirHockeyDOM?.ultimateFreezeTitle;
    const quoteEl = window.AirHockeyDOM?.ultimateFreezeQuote;
    const rink = window.AirHockeyDOM?.rinkWrap;

    const compact = Boolean(options.compact);
    hud.setAttribute('aria-hidden', 'false');
    hud.classList.toggle('chain-compact', compact);
    hud.dataset.effect = meta.effect || 'beam';
    hud.dataset.side = side;
    if (icon) {
      icon.style.setProperty('--ult-main', character?.primary || '#38e8ff');
      icon.style.setProperty('--ult-sub', character?.secondary || character?.primary || '#ffc94d');
      icon.style.setProperty('--ult-dark', character?.dark || '#09111b');
      icon.style.setProperty('--char-main', character?.primary || '#38e8ff');
      icon.style.setProperty('--char-sub', character?.secondary || character?.primary || '#ffc94d');
      // v54：大絕凍結 HUD 重新改用角色大頭貼。
      // 只有在該角色頭像「已完成預載 + decode」時才套用大頭貼；
      // 只要尚未就緒、id 無效、或套用過程丟例外，一律立即退回原本球體 icon，
      // 確保大絕施放瞬間絕不會在主執行緒同步解碼圖片，避免卡頓或當機。
      let usedPortrait = false;
      const avatarRenderer = window.AirHockeyAvatarRenderer;
      try {
        if (character?.id && character.id !== 'random' && typeof avatarRenderer?.apply === 'function') {
          usedPortrait = Boolean(avatarRenderer.apply(icon, character.id, { requireLoaded: true }));
        }
      } catch (err) {
        console.warn('Ultimate freeze portrait skipped:', err);
        usedPortrait = false;
      }
      if (!usedPortrait) {
        if (typeof avatarRenderer?.clear === 'function') avatarRenderer.clear(icon);
        else {
          icon.classList.remove('has-character-portrait');
          icon.style.removeProperty('--char-portrait');
          icon.querySelector?.('.character-portrait-img')?.remove?.();
        }
      }
    }
    if (nameEl) nameEl.textContent = character?.name || '熔岩光束';
    if (titleEl) titleEl.textContent = meta.title || (character?.ultName || 'ULTIMATE');
    if (quoteEl) quoteEl.textContent = quote;

    G.ultimateFreezeState = {
      active: true,
      side,
      effect: meta.effect || 'beam',
      quote,
      title: meta.title || 'ULTIMATE',
      characterName: character?.name || '角色',
    };

    if (rink) rink.classList.add('ultimate-freeze-active');
    hud.classList.remove('blast');
    // restart animation
    void hud.offsetWidth;
    hud.classList.add('show');

    const blastDelay = compact ? 720 : 1820;
    const endDelay = compact ? 980 : 2140;
    const blastTimer = setTimeout(() => {
      hud.classList.add('blast');
    }, blastDelay);

    const endTimer = setTimeout(() => {
      hud.classList.remove('show', 'blast', 'chain-compact');
      if (rink) rink.classList.remove('ultimate-freeze-active');
      hud.setAttribute('aria-hidden', 'true');
      G.ultimateFreezeState.active = false;
    }, endDelay);

    G.ultimateFreezeTimeouts.push(blastTimer, endTimer);
  }

  if (!G.rage) G.rage = { player: createRageMeter(), ai: createRageMeter() };
  if (!G.rageBeams) G.rageBeams = [];

  function clearUltimateTransientState(side = null, keepBeams = true) {
    const targets = side ? [side] : ["player", "ai"];
    for (const key of targets) {
      const meter = G.rage?.[key];
      if (!meter) continue;
      meter.casting = false;
      meter.blastStarted = false;
      meter.activeCast = null;
      meter.queuedCast = null;
      meter.queuedResolveTimer = 0;
      meter.pendingBlast = null;
      meter.castTimer = 0;
      meter.castResolveTimer = 0;
      meter.fireTimer = 0;
      meter.chainCount = 0;
      meter.ready = meter.value >= RAGE_POINT_COST;
    }
    if (!keepBeams && Array.isArray(G.rageBeams)) G.rageBeams.length = 0;
    clearUltimateFreezeTimeouts();
    clearRageActionTimeouts();
    if (Array.isArray(G.ultTelegraphs)) G.ultTelegraphs.length = 0;
    const hud = window.AirHockeyDOM?.ultimateFreezeHud;
    if (hud) {
      hud.classList.remove('show', 'blast', 'chain-compact');
      hud.setAttribute('aria-hidden', 'true');
    }
    window.AirHockeyDOM?.rinkWrap?.classList.remove('ultimate-freeze-active');
    G.ultimateFreezeState = { active: false, side: null, effect: '', quote: '', title: '', characterName: '' };
  }

  function resetRoundTransientState() {
    clearUltimateTransientState(null, true);
    syncUltimateHud();
  }

  function resetMatchResources() {
    G.rage.player = createRageMeter();
    G.rage.ai = createRageMeter();
    window.AirHockeySupportSystem?.resetMatch?.();
    clearUltimateTransientState(null, false);
    syncUltimateHud();
  }

  // Legacy name retained for older call sites: default means full match reset.
  function resetRageMeters(keepBeams = false) {
    if (keepBeams) resetRoundTransientState();
    else resetMatchResources();
  }

  function getRageRatio(side) {
    const meter = G.rage?.[side];
    if (!meter) return 0;
    // Pixi renderer remains unchanged in v91; keep its legacy 0..100 ring semantics.
    return clamp(meter.value / RAGE_POINT_COST, 0, 1);
  }

  function getGoalRageSide(top) {
    return top ? "ai" : "player";
  }

  function isRageReady(side) {
    return Boolean((G.rage?.[side]?.value || 0) >= RAGE_POINT_COST);
  }

  function getSupportCharacter(side) {
    const id = window.AirHockeySupportSystem?.getChoice?.(side) || G.supportState?.[side]?.characterId;
    return CHARACTER_DATA?.[id] || null;
  }

  function getUltimateHudState(side = "player") {
    const meter = G.rage?.[side] || createRageMeter();
    const mainCharacter = getCharacter?.(side);
    const supportCharacter = getSupportCharacter(side);
    const supportUsed = window.AirHockeySupportSystem?.isUsed?.(side) ?? Boolean(G.supportState?.[side]?.used);
    const playing = state.gameState === GAME_STATE.PLAYING;
    const queueOpen = Boolean(
      meter.casting &&
      meter.chainCount < 2 &&
      meter.value >= RAGE_POINT_COST &&
      !meter.queuedCast
    );
    const canCastNow = Boolean(playing && !meter.casting && !meter.queuedCast && meter.value >= RAGE_POINT_COST);
    return {
      visible: state.gameState === GAME_STATE.PLAYING && !document.body.classList.contains("character-select-open") && !state.vsTransitionPlaying && !state.challengeTransitionPlaying,
      gameState: state.gameState,
      rageValue: meter.value,
      rageMax: RAGE_MAX,
      pointRatios: [clamp(meter.value, 0, 100) / 100, clamp(meter.value - 100, 0, 100) / 100],
      canCastMain: canCastNow,
      canCastSupport: Boolean(canCastNow && supportCharacter && !supportUsed),
      canQueueMain: Boolean(playing && queueOpen),
      canQueueSupport: Boolean(playing && queueOpen && supportCharacter && !supportUsed),
      canQueueSecond: queueOpen,
      activeSource: meter.activeCast?.source || null,
      queuedSource: meter.queuedCast?.source || null,
      main: {
        characterId: mainCharacter?.id || "fire",
        name: mainCharacter?.name || "主戰角色",
        ultName: mainCharacter?.ultName || "大絕招",
        label: "ULT",
        color: mainCharacter?.secondary || mainCharacter?.primary || "#ffc94d",
        ariaLabel: `施放主戰：${mainCharacter?.name || "角色"}・${mainCharacter?.ultName || "大絕招"}，消耗 1 點`,
      },
      support: {
        characterId: supportCharacter?.id || null,
        name: supportCharacter?.name || "未選支援",
        ultName: supportCharacter?.ultName || "大絕招",
        used: supportUsed,
        color: supportCharacter?.primary || "#38e8ff",
        ariaLabel: supportUsed
          ? `支援 ${supportCharacter?.name || "角色"} 已使用`
          : `施放支援：${supportCharacter?.name || "角色"}・${supportCharacter?.ultName || "大絕招"}，消耗 1 點`,
      },
      chainCount: meter.chainCount || 0,
    };
  }

  function syncUltimateHud() {
    const meter = G.rage?.player;
    if (meter) meter.ready = meter.value >= RAGE_POINT_COST;
    window.AirHockeyUltimateHUD?.update?.(getUltimateHudState("player"));
  }

  function syncRageButton() {
    const button = window.AirHockeyDOM?.rageButton;
    if (button) {
      button.disabled = true;
      button.classList.remove("show", "ready");
      button.setAttribute("aria-hidden", "true");
    }
    syncUltimateHud();
  }

  function announceRagePoint(side, point) {
    const meter = G.rage?.[side];
    if (!meter) return;
    const color = getRageUiColor(side);
    meter.readyJoltTimer = 18;
    meter.pulse = 1.25;
    rageReadySound?.(side, getCharacterId(side));
    state.screenShake = Math.max(state.screenShake, point === 2 ? 13 : 9);
    state.flashAlpha = Math.max(state.flashAlpha, point === 2 ? 0.09 : 0.06);
    spawnShockwave(W / 2, side === "player" ? H - rail : rail, color, point === 2 ? 1.25 : 1.05);
    spawnFloatingText(W / 2, side === "player" ? H - rail - 58 : rail + 58, point === 2 ? "CHAIN READY" : "ULT READY", color);
    if (side === "player") {
      haptic?.("powerup");
      showBanner(state, point === 2 ? "CHAIN READY｜SPACE / B" : "ULT READY｜SPACE / B", 1200);
    }
    if (side === "ai") {
      meter.aiReleaseTimer = window.AirHockeyCharacterAI?.getUltReleaseDelay(getCharacterId("ai"), {
        losing: getAiBattleContext?.().losing,
      }) ?? randomBetween(50, 110);
    }
  }

  function addRage(side, amount, x, y, label = "RAGE") {
    const meter = G.rage?.[side];
    if (!meter || amount <= 0 || meter.value >= RAGE_MAX) return false;

    const gain = Number(amount) || 0;
    const before = meter.value;
    meter.value = clamp(before + gain, 0, RAGE_MAX);
    meter.ready = meter.value >= RAGE_POINT_COST;
    const color = getRageUiColor(side);
    meter.pulse = Math.max(meter.pulse, meter.value >= 180 ? 1.25 : 1);

    if (before < 80 && meter.value >= 80) {
      tone(side === "player" ? 720 : 430, 0.045, "triangle", 0.018);
      tone(side === "player" ? 1080 : 650, 0.04, "sine", 0.012, 0.025);
    }
    if (before < 90 && meter.value >= 90) {
      tone(side === "player" ? 860 : 500, 0.045, "square", 0.018);
      tone(side === "player" ? 1290 : 740, 0.045, "triangle", 0.014, 0.025);
    }
    if (before < 100 && meter.value >= 100) announceRagePoint(side, 1);
    if (before < 200 && meter.value >= 200) announceRagePoint(side, 2);

    if (x != null && y != null && !(before < 100 && meter.value >= 100) && !(before < 200 && meter.value >= 200)) {
      spawnFloatingText(x, y, `${label} +${Math.round(meter.value - before)}`, color);
    }

    syncRageButton();
    return meter.value !== before;
  }

  function clearGoldBrickMarker(brick) {
    if (!brick) return;
    brick.goldRageOwner = null;
    brick.goldEdge = false;
    if (brick.specialType === "gold") brick.specialType = null;
  }

  function chargeRageFromGoalHit(defenderSide, x, y, attackerSide = puckFx?.lastHitSide || null) {
    const defenderMeter = G.rage?.[defenderSide];
    if (!defenderMeter || defenderMeter.goalHitCooldown > 0) return;
    if (Math.abs(x - W / 2) > goalWidth / 2 + puckRadius) return;

    defenderMeter.goalHitCooldown = RAGE_GOAL_HIT_COOLDOWN;

    // v49 rule: self-hit on your own gate gives no rage.
    if (!isValidRageSide(attackerSide) || attackerSide === defenderSide) return;

    addRage(
      attackerSide,
      RAGE_ATTACK_GATE_GAIN * getRageProfileValue(attackerSide, "attackGate"),
      x,
      y + (defenderSide === "player" ? -48 : 48),
      "PUSH"
    );

    addRage(
      defenderSide,
      RAGE_TAKE_GATE_PRESSURE_GAIN * getRageProfileValue(defenderSide, "takeGatePressure"),
      x,
      y + (defenderSide === "player" ? -26 : 26),
      "GATE"
    );
  }

  function chargeRageFromBrickLoss(brick, attackerSide = puckFx?.lastHitSide || null, hit = null, options = {}) {
    if (!brick) return;
    const defenderSide = getBrickOwnerSide(brick);
    const x = hit?.x ?? brick.x + brick.w / 2;
    const y = hit?.y ?? brick.y + brick.h / 2;

    if (!isValidRageSide(attackerSide)) attackerSide = null;

    // Role 3: matrix gold only pays when the opponent breaks it.
    // It uses the gold owner's rageProfile.gold multiplier. Self-breaking gold gives 0.
    if (brick.goldRageOwner) {
      const owner = brick.goldRageOwner;
      if (isValidRageSide(attackerSide) && attackerSide !== owner) {
        addRage(owner, RAGE_GOLD_BRICK_GAIN * getRageProfileValue(owner, "gold"), x, y, "GOLD");
      }
      clearGoldBrickMarker(brick);
      return;
    }

    // v49 rule: self-damage gives no rage to either side.
    if (!defenderSide || !isValidRageSide(attackerSide) || attackerSide === defenderSide) return;

    if (!options.skipAttackRage) {
      addRage(
        attackerSide,
        RAGE_ATTACK_BRICK_GAIN * getRageProfileValue(attackerSide, "attackBrick"),
        x,
        y,
        "ATK"
      );
    }

    if (!options.skipDefenderRage) {
      addRage(
        defenderSide,
        RAGE_TAKE_BRICK_DAMAGE_GAIN * getRageProfileValue(defenderSide, "takeBrickDamage"),
        x,
        y + (defenderSide === "player" ? -18 : 18),
        "DMG"
      );
    }
  }

  function chargeRageFromDefenseSave(side, x, y) {
    const meter = G.rage?.[side];
    if (!meter || meter.defenseSaveCooldown > 0 || meter.value >= RAGE_MAX) return;

    const playerSave = side === "player" && y > H - rail - 270 && puck.vy < 0;
    const aiSave = side === "ai" && y < rail + 270 && puck.vy > 0;
    if (!playerSave && !aiSave) return;

    meter.defenseSaveCooldown = RAGE_DEFENSE_SAVE_COOLDOWN;
    addRage(
      side,
      RAGE_DEFENSE_SAVE_GAIN * getRageProfileValue(side, "save"),
      x,
      y + (side === "player" ? -58 : 58),
      "SAVE"
    );
  }

  function pickRageTargets(side) {
    const targetSide = side === "player" ? "top" : "bottom";
    const alive = getBricks(targetSide)
      .filter((brick) => brick.alive)
      .sort(() => Math.random() - 0.5);

    const breakCount = Math.min(alive.length, 4 + Math.floor(Math.random() * 3));
    return {
      brickSide: targetSide,
      bricks: alive.slice(0, breakCount),
    };
  }

  function pushRageBeam(side, x1, y1, x2, y2, hit = true, colorOverride = null) {
    G.rageBeams.push({
      side,
      x1,
      y1,
      x2,
      y2,
      hit,
      color: colorOverride || getRageUltColor(side),
      life: RAGE_BEAM_LIFE,
      maxLife: RAGE_BEAM_LIFE,
      width: randomBetween(7, 12),
      wobble: Math.random() * Math.PI * 2,
    });

    if (G.rageBeams.length > 18) G.rageBeams.splice(0, G.rageBeams.length - 18);
  }

  function consumeUltimateShieldBlocks(defenderSide, originX, originY, dir, color, maxBlocks = null) {
    const shield = effects?.[defenderSide]?.shield;
    if (!shield || shield.timer <= 0 || shield.hits <= 0) return 0;

    const blocks = Math.min(shield.hits, maxBlocks ?? (1 + Math.floor(Math.random() * 2)));
    shield.hits -= blocks;
    shield.flash = 1;
    if (shield.hits <= 0) shield.timer = 0;

    const y = getShieldLineY?.(defenderSide) ?? (defenderSide === "player" ? BOTTOM_BRICK_Y - 30 : TOP_BRICK_Y + BRICK_WALL_H + 30);
    state.screenShake = Math.max(state.screenShake, 16 + blocks * 4);
    spawnShockwave(W / 2, y, color, 1.45);
    spawnSparks(W / 2, y, color, 42 + blocks * 18, 1.25, 0, -dir);
    spawnFloatingText(W / 2, y + (defenderSide === "player" ? -32 : 32), `SHIELD -${blocks}`, color);
    if (defenderSide === "player") haptic?.("shieldBlock");
    return blocks;
  }

  function clearTransferredSpecialMarkers(brick, { keepPowerType = false } = {}) {
    if (!keepPowerType) brick.powerType = null;
    // Future-proof cleanup for role-specific brick states. These fields do not all exist yet.
    brick.goldRageOwner = null;
    brick.goldEdge = false;
    brick.virusOwner = null;
    brick.virusTimer = 0;
    brick.specialType = null;
  }

  function telegraphSwapUltimate(side, payload) {
    const color = payload?.color || getRageUltColor(side);
    const ritualColor = getCharacterColor?.(side, "primary") || "#7b61ff";
    const dir = payload?.dir ?? (side === "player" ? -1 : 1);
    const casterWall = side === "player" ? bottomBricks : topBricks;
    const defenderWall = side === "player" ? topBricks : bottomBricks;
    const rows = Array.from({ length: BRICK_ROWS }, (_, row) => row);
    const arenaPulseRadius = Math.max(W, H) * 0.62;
    const arenaPulseRadius2 = Math.max(W, H) * 0.78;
    const arenaPulseRadius3 = Math.max(W, H) * 0.94;

    state.screenShake = Math.max(state.screenShake, 10);
    spawnFloatingText(W / 2, centerY + dir * 76, "FIELD SHIFT", ritualColor);
    showBanner(state, side === "player" ? "量子換位：空間重組中..." : "AI 量子換位：空間重組中...", 820);
    tintLiveFxForUltimate(ritualColor, msToFrames(SWAP_RITUAL_MS) + 48);

    pulseQuantumSigil(W / 2, centerY, ritualColor, {
      subColor: "#f0c8ff",
      radius: Math.min(W * 0.34, 244),
      rotations: 1.82,
      life: msToFrames(SWAP_RITUAL_MS),
    });
    pulseRing(W / 2, centerY, ritualColor, { rStart: 34, rEnd: arenaPulseRadius, width: 8.2, life: 22 });
    spawnShockwave(W / 2, centerY, ritualColor, 1.18);
    ultimateSound?.("swap", "telegraph", side);

    rows.forEach((row) => {
      queueRageAction(() => pulseWallRow(defenderWall, row, ritualColor, "SHIFT"), row * 58);
      queueRageAction(() => pulseWallRow(casterWall, row, ritualColor, "SHIFT"), row * 58 + 32);
    });

    queueRageAction(() => {
      pulseRing(W / 2, centerY, ritualColor, { rStart: 58, rEnd: arenaPulseRadius2, width: 9.2, life: 18 });
      spawnShockwave(W / 2, centerY, ritualColor, 1.38);
    }, 148);

    queueRageAction(() => {
      pulseRing(W / 2, centerY, ritualColor, { rStart: 84, rEnd: arenaPulseRadius3, width: 10.4, life: 14 });
      state.screenShake = Math.max(state.screenShake, 16);
      ultimateSound?.("swap", "charge", side);
    }, 236);

    queueRageAction(() => {
      pulseWallGhost(topBricks, ritualColor, -18);
      pulseWallGhost(bottomBricks, ritualColor, 18);
      swapBrickWallStates(side, payload);
    }, SWAP_RITUAL_MS);

    return true;
  }

  function swapBrickWallStates(side, payload) {
    // v59: 我方磚塊數量比對手多時，互換反而虧本（把我方較健康的牆體
    // 讓給對手），改成把對手的磚塊隨機集中到左側或右側。前搖動畫不受影響，
    // 只有這個結算階段分支。
    const casterWallForCheck = side === "player" ? bottomBricks : topBricks;
    const defenderWallForCheck = side === "player" ? topBricks : bottomBricks;
    const casterAliveCount = casterWallForCheck.filter((brick) => brick.alive).length;
    const defenderAliveCount = defenderWallForCheck.filter((brick) => brick.alive).length;

    if (casterAliveCount > defenderAliveCount) {
      return consolidateOpponentBricks(side, payload, {
        casterWall: casterWallForCheck,
        defenderWall: defenderWallForCheck,
      });
    }

    const color = payload?.color || getRageUiColor(side);
    const fxColor = getCharacterColor?.(side, "primary") || color;
    const originX = payload?.originX ?? W / 2;
    const originY = payload?.originY ?? centerY;
    const dir = payload?.dir ?? (side === "player" ? -1 : 1);
    const maxLen = Math.min(topBricks.length, bottomBricks.length);
    const casterWall = side === "player" ? bottomBricks : topBricks;
    const defenderWall = side === "player" ? topBricks : bottomBricks;
    const casterWallColor = getBrickColorForWallSide?.(side === "player" ? "bottom" : "top") || getCharacterColor?.(side, "primary") || getRageUiColor(side);
    const defenderWallColor = getBrickColorForWallSide?.(side === "player" ? "top" : "bottom") || getCharacterColor?.(getOpponentSide?.(side), "primary") || getRageUiColor(getOpponentSide?.(side));

    for (let i = 0; i < maxLen; i++) {
      const casterBrick = casterWall[i];
      const defenderBrick = defenderWall[i];
      const casterAlive = Boolean(casterBrick.alive);
      const defenderAlive = Boolean(defenderBrick.alive);
      const casterPowerType = casterAlive ? casterBrick.powerType : null;

      // Role 2 rule: the caster's own power bricks are carried into the enemy field,
      // so the caster can still hit them and collect the pickup. The defender's
      // original power/special markers do not come back to the caster.
      defenderBrick.alive = casterAlive;
      defenderBrick.powerType = casterPowerType;
      defenderBrick.color = defenderWallColor;
      clearTransferredSpecialMarkers(defenderBrick, { keepPowerType: true });

      casterBrick.alive = defenderAlive;
      casterBrick.color = casterWallColor;
      clearTransferredSpecialMarkers(casterBrick, { keepPowerType: false });

      defenderBrick.flash = defenderBrick.alive ? 1 : 0;
      casterBrick.flash = casterBrick.alive ? 1 : 0;
      defenderBrick.restoreFlash = 0;
      casterBrick.restoreFlash = 0;
    }

    tintLiveFxForUltimate(fxColor, 46);

    // Exchange-impact afterimage: both whole walls leave a brief purple spatial echo.
    pulseWallGhost(topBricks, fxColor, -22);
    pulseWallGhost(bottomBricks, fxColor, 22);

    characterRoundFlags[side] = characterRoundFlags[side] || {};
    characterRoundFlags[side].swapUsed = true;

    state.screenShake = Math.max(state.screenShake, 34);
    state.flashAlpha = Math.max(state.flashAlpha, 0.22);
    spawnShockwave(W / 2, centerY, fxColor, 2.25);
    spawnShockwave(originX, originY, fxColor, 1.55);
    spawnSparks(W / 2, centerY, fxColor, 120, 1.85, 0, dir);
    spawnParticles(W / 2, centerY, fxColor, 82, 11);
    spawnFloatingText(W / 2, centerY + dir * 82, "FIELD SWAP", fxColor);
    showBanner(state, side === "player" ? "陣地強制互換！" : "AI 陣地互換！", 1200);
    ultimateSound?.("swap", "impact", side);

    const topLeft = getRemainingBricks("top");
    const bottomLeft = getRemainingBricks("bottom");
    if (topLeft === 0 && bottomLeft === 0) {
      winRound(side);
    } else if (topLeft === 0) {
      winRound("player");
    } else if (bottomLeft === 0) {
      winRound("ai");
    }

    syncRageButton();
    return true;
  }

  function consolidateOpponentBricks(side, payload, ctx = {}) {
    const color = payload?.color || getRageUiColor(side);
    const fxColor = getCharacterColor?.(side, "primary") || color;
    const originX = payload?.originX ?? W / 2;
    const originY = payload?.originY ?? centerY;
    const dir = payload?.dir ?? (side === "player" ? -1 : 1);
    const defenderWall = ctx.defenderWall || (side === "player" ? topBricks : bottomBricks);
    const packLeft = Math.random() < 0.5;

    for (let row = 0; row < BRICK_ROWS; row++) {
      const rowBricks = defenderWall.filter((brick) => brick.row === row).sort((a, b) => a.col - b.col);
      const aliveStates = rowBricks
        .filter((brick) => brick.alive)
        .map((brick) => ({
          powerType: brick.powerType,
          goldEdge: brick.goldEdge,
          goldRageOwner: brick.goldRageOwner,
          specialType: brick.specialType,
          virusOwner: brick.virusOwner,
          virusTimer: brick.virusTimer,
        }));
      const aliveCount = aliveStates.length;
      const startCol = packLeft ? 0 : rowBricks.length - aliveCount;

      rowBricks.forEach((brick, idx) => {
        const packedIndex = idx - startCol;
        const shouldBeAlive = packedIndex >= 0 && packedIndex < aliveCount;

        if (shouldBeAlive) {
          const st = aliveStates[packedIndex];
          brick.alive = true;
          brick.powerType = st.powerType;
          brick.goldEdge = st.goldEdge;
          brick.goldRageOwner = st.goldRageOwner;
          brick.specialType = st.specialType;
          brick.virusOwner = st.virusOwner;
          brick.virusTimer = st.virusTimer;
        } else {
          brick.alive = false;
          clearTransferredSpecialMarkers(brick, { keepPowerType: false });
        }

        brick.flash = brick.alive ? 1 : 0;
        brick.restoreFlash = 0;
      });
    }

    tintLiveFxForUltimate(fxColor, 46);
    pulseWallGhost(defenderWall, fxColor, side === "player" ? -22 : 22);

    characterRoundFlags[side] = characterRoundFlags[side] || {};
    characterRoundFlags[side].swapUsed = true;

    state.screenShake = Math.max(state.screenShake, 30);
    state.flashAlpha = Math.max(state.flashAlpha, 0.2);
    spawnShockwave(W / 2, centerY, fxColor, 2.0);
    spawnShockwave(originX, originY, fxColor, 1.4);
    spawnSparks(W / 2, centerY, fxColor, 100, 1.6, 0, dir);
    spawnParticles(W / 2, centerY, fxColor, 70, 10);
    spawnFloatingText(W / 2, centerY + dir * 82, packLeft ? "WALL SHIFT ◀" : "WALL SHIFT ▶", fxColor);
    showBanner(state, side === "player" ? "量子換位：對手磚牆強制集中！" : "AI 量子換位：對手磚牆強制集中！", 1200);
    ultimateSound?.("swap", "impact", side);

    const topLeft = getRemainingBricks("top");
    const bottomLeft = getRemainingBricks("bottom");
    if (topLeft === 0 && bottomLeft === 0) {
      winRound(side);
    } else if (topLeft === 0) {
      winRound("player");
    } else if (bottomLeft === 0) {
      winRound("ai");
    }

    syncRageButton();
    return true;
  }

  function getWallSideByPlayerSide(side) {
    return side === "player" ? "bottom" : "top";
  }


  function pickMatrixRepairTargetRow(side) {
    const wallSide = getWallSideByPlayerSide(side);
    const bricks = getBricks(wallSide);
    const rows = [];

    for (let row = 0; row < BRICK_ROWS; row++) {
      const rowBricks = bricks.filter((brick) => brick.row === row);
      const missing = rowBricks.filter((brick) => !brick.alive).length;
      rows.push({ row, rowBricks, missing });
    }

    rows.sort((a, b) => b.missing - a.missing || Math.random() - 0.5);
    return rows[0]?.row ?? 0;
  }

  function telegraphMatrixRepair(side, payload) {
    const color = payload?.color || getRageUltColor(side);
    const coreColor = getCharacterColor?.(side, "primary") || color;
    const goldColor = getCharacterColor?.(side, "secondary") || "#ffd85a";
    const wallSide = getWallSideByPlayerSide(side);
    const bricks = getBricks(wallSide);
    const bounds = getWallBounds(bricks);
    const targetRow = pickMatrixRepairTargetRow(side);
    const focusX = bounds ? bounds.x + bounds.w / 2 : W / 2;
    const focusY = bounds ? bounds.y + bounds.h / 2 : (side === "player" ? BOTTOM_BRICK_Y : TOP_BRICK_Y + BRICK_WALL_H);
    const dir = side === "player" ? -1 : 1;

    state.screenShake = Math.max(state.screenShake, 10);
    spawnFloatingText(focusX, focusY + dir * 54, "PATCH LOCK", goldColor);
    showBanner(state, side === "player" ? "矩陣修復：防線掃描中..." : "AI 矩陣修復：防線掃描中...", 820);
    pulseWallGhost(bricks, coreColor, 0);
    pulseRing(focusX, focusY, coreColor, { rStart: 22, rEnd: 112, width: 5.6, life: 22 });
    spawnShockwave(focusX, focusY, coreColor, 1.05);
    spawnSparks(focusX, focusY, coreColor, 42, 0.78, 0, dir);
    ultimateSound?.("matrix", "telegraph", side);

    for (let row = 0; row < BRICK_ROWS; row++) {
      queueRageAction(() => pulseWallRow(bricks, row, row === targetRow ? goldColor : coreColor, row === targetRow ? "PATCH" : "SCAN"), 70 + row * 72);
    }

    queueRageAction(() => {
      pulseWallRow(bricks, targetRow, goldColor, "PATCH");
      pulseRing(focusX, focusY, goldColor, { rStart: 48, rEnd: 154, width: 6.4, life: 18 });
      spawnShockwave(focusX, focusY, goldColor, 1.22);
      ultimateSound?.("matrix", "charge", side);
    }, 210);

    queueRageAction(() => {
      matrixRepairWall(side, {
        ...payload,
        __matrixTargetRow: targetRow,
      });
    }, MATRIX_PRIME_MS);

    return true;
  }

  function telegraphShadowCloneAttack(side, payload) {
    const color = payload?.color || getRageUltColor(side);
    const coreColor = getCharacterColor?.(side, "primary") || color;
    const originX = puck.x;
    const originY = puck.y;
    // v50: shadow clones always split toward the opponent field, regardless of the puck's current travel direction.
    const baseAngle = side === "player" ? -Math.PI / 2 : Math.PI / 2;
    const spread = [-0.54, -0.27, 0, 0.27, 0.54];
    const dir = side === "player" ? -1 : 1;

    state.screenShake = Math.max(state.screenShake, 10);
    spawnFloatingText(originX, originY + dir * 58, "CLONE SPLIT", coreColor);
    showBanner(state, side === "player" ? "影分身：殘影展開中..." : "AI 影分身：殘影展開中...", 820);
    pulseCrosshair(originX, originY, coreColor, { radius: 44, life: msToFrames(CLONE_SPLIT_MS) });
    pulseRing(originX, originY, coreColor, { rStart: 16, rEnd: 98, width: 5.2, life: 24 });
    spawnShockwave(originX, originY, coreColor, 1.12);
    spawnSparks(originX, originY, coreColor, 44, 0.9, 0, dir);
    ultimateSound?.("clone", "telegraph", side);

    for (const offset of spread) {
      const angle = baseAngle + offset;
      const x2 = originX + Math.cos(angle) * 178;
      const y2 = originY + Math.sin(angle) * 178;
      pushRageBeam(side, originX, originY, x2, y2, false);
    }

    queueRageAction(() => {
      const x = puck.x;
      const y = puck.y;
      pulseRing(x, y, coreColor, { rStart: 34, rEnd: 138, width: 6.0, life: 18 });
      spawnShockwave(x, y, coreColor, 1.28);
      spawnFloatingText(x, y + dir * 44, "PHANTOM READY", coreColor);
      ultimateSound?.("clone", "charge", side);
    }, 210);

    queueRageAction(() => {
      const x = puck.x;
      const y = puck.y;
      pulseRing(x, y, coreColor, { rStart: 92, rEnd: 22, width: 7.2, life: 12 });
      spawnSparks(x, y, coreColor, 56, 0.95, 0, dir);
      state.screenShake = Math.max(state.screenShake, 16);
    }, CLONE_PRE_SPLIT_MS);

    queueRageAction(() => {
      activateShadowCloneAttack(side, payload);
    }, CLONE_SPLIT_MS);

    return true;
  }

  function matrixRepairWall(side, payload) {
    const wallSide = getWallSideByPlayerSide(side);
    const bricks = getBricks(wallSide);
    const color = payload?.color || getRageUltColor(side);
    const originX = payload?.originX ?? W / 2;
    const originY = payload?.originY ?? (side === "player" ? H - rail : rail);
    const rows = [];

    for (let row = 0; row < BRICK_ROWS; row++) {
      const rowBricks = bricks.filter((brick) => brick.row === row);
      const missing = rowBricks.filter((brick) => !brick.alive).length;
      rows.push({ row, rowBricks, missing });
    }

    rows.sort((a, b) => b.missing - a.missing || Math.random() - 0.5);
    const preferredTargetRow = Number(payload?.__matrixTargetRow);
    const target = rows.find((item) => item.row === preferredTargetRow) || rows[0] || { rowBricks: [] };
    let restored = 0;

    // Keep only the newest matrix gold set on the owner's wall. This prevents stacking rage batteries.
    for (const brick of bricks) {
      if (brick.goldRageOwner === side) {
        brick.goldRageOwner = null;
        brick.goldEdge = false;
        if (brick.specialType === "gold") brick.specialType = null;
      }
    }

    for (const brick of target.rowBricks) {
      if (!brick.alive) {
        brick.alive = true;
        restored++;
      }
      brick.color = getBrickColorForWallSide?.(wallSide) || getCharacterColor?.(side, "primary") || color;
      brick.flash = 1;
      brick.restoreFlash = 1;
      spawnParticles(brick.x + brick.w / 2, brick.y + brick.h / 2, brick.color, 12, 4.2);
    }

    const aliveInRow = target.rowBricks.filter((brick) => brick.alive);
    const preferred = aliveInRow.filter((brick) => !brick.powerType);
    const candidates = (preferred.length >= 2 ? preferred : aliveInRow).sort(() => Math.random() - 0.5);
    const goldCount = Math.min(candidates.length, Math.random() < 0.22 ? 3 : 2);

    for (const brick of candidates.slice(0, goldCount)) {
      brick.goldRageOwner = side;
      brick.goldEdge = true;
      brick.specialType = "gold";
      brick.flash = 1;
      spawnSparks(brick.x + brick.w / 2, brick.y + brick.h / 2, "#ffd85a", 24, 0.9, 0, side === "player" ? -1 : 1);
    }

    const orderedRepairPans = target.rowBricks
      .filter((brick) => brick.alive)
      .sort((a, b) => a.x - b.x)
      .map((brick) => audioPanAtX?.(brick.x + brick.w / 2) ?? 0);
    const repairPans = orderedRepairPans.length > 9
      ? Array.from({ length: 9 }, (_, index) => orderedRepairPans[Math.round(index * (orderedRepairPans.length - 1) / 8)])
      : orderedRepairPans;
    matrixRepairArpeggio?.(repairPans, side, restored, goldCount);

    state.screenShake = Math.max(state.screenShake, 18);
    state.flashAlpha = Math.max(state.flashAlpha, 0.12);
    spawnShockwave(W / 2, side === "player" ? BOTTOM_BRICK_Y : TOP_BRICK_Y + BRICK_WALL_H, color, 1.75);
    spawnShockwave(originX, originY, color, 1.25);
    spawnParticles(W / 2, side === "player" ? BOTTOM_BRICK_Y : TOP_BRICK_Y + BRICK_WALL_H, color, 70, 9);
    spawnFloatingText(W / 2, side === "player" ? BOTTOM_BRICK_Y - 52 : TOP_BRICK_Y + BRICK_WALL_H + 52, `REPAIR +${restored} / GOLD ${goldCount}`, color);
    showBanner(state, side === "player" ? "矩陣修復補血！" : "AI 矩陣修復！", 1200);
    ultimateSound?.("matrix", "impact", side);
    syncRageButton();
    return true;
  }

  function activateShadowCloneAttack(side, payload) {
    const color = payload?.color || getRageUltColor(side);
    const originX = puck.x;
    const originY = puck.y;
    const speedNow = Math.hypot(puck.vx, puck.vy);
    const baseSpeed = clamp(speedNow || 0, 12.5, 23);
    // v50: force the real puck and all shadow clones to scatter toward the opponent field.
    // Player casts upward into the AI wall; AI casts downward into the player wall.
    const baseAngle = side === "player" ? -Math.PI / 2 : Math.PI / 2;
    const spread = [-0.48, -0.24, 0, 0.24, 0.48].map((v) => v + randomBetween(-0.045, 0.045));
    const trueIndex = Math.floor(Math.random() * spread.length);
    const defenderSide = side === "player" ? "ai" : "player";
    const shieldBlocks = consumeUltimateShieldBlocks(defenderSide, originX, originY, side === "player" ? -1 : 1, color);
    let blocked = shieldBlocks;

    G.shadowClones.length = 0;

    for (let i = 0; i < spread.length; i++) {
      const angle = baseAngle + spread[i];
      const speed = baseSpeed * randomBetween(0.92, 1.08);
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      if (i === trueIndex) {
        puck.vx = vx;
        puck.vy = vy;
        continue;
      }

      if (blocked > 0) {
        blocked--;
        const sx = originX + Math.cos(angle) * 58;
        const sy = originY + Math.sin(angle) * 58;
        spawnSparks(sx, sy, color, 20, 0.85, -Math.cos(angle), -Math.sin(angle));
        continue;
      }

      G.shadowClones.push({
        side,
        x: originX,
        y: originY,
        vx,
        vy,
        color,
        soundIndex: i,
        life: 150,
        maxLife: 150,
        radius: puckRadius * 0.78,
      });
    }

    puckFx.chaosTimer = Math.max(puckFx.chaosTimer || 0, 40);
    state.screenShake = Math.max(state.screenShake, 24);
    state.flashAlpha = Math.max(state.flashAlpha, 0.16);
    spawnShockwave(originX, originY, color, 1.9);
    spawnSparks(originX, originY, color, 96, 1.65, 0, side === "player" ? -1 : 1);
    spawnParticles(originX, originY, color, 68, 10);
    spawnFloatingText(originX, originY + (side === "player" ? -70 : 70), "SHADOW CLONE", color);
    showBanner(state, side === "player" ? "影分身術攻擊！" : "AI 影分身術！", 1050);
    ultimateSound?.("clone", "impact", side);
    syncRageButton();
    return true;
  }


  function getOpponentWallSide(side) {
    return side === "player" ? "top" : "bottom";
  }

  function infectVirusBricks(side, defenderSide, count, color) {
    const wallSide = getWallSideByPlayerSide(defenderSide);
    const bricks = getBricks(wallSide);
    const alive = bricks.filter((brick) => brick.alive && !brick.virusOwner && !brick.goldRageOwner).sort(() => Math.random() - 0.5);
    const infected = alive.slice(0, Math.min(count, alive.length));

    for (const brick of infected) {
      brick.virusOwner = side;
      brick.virusTimer = 300;
      brick.specialType = "virus";
      brick.flash = 1;
      spawnSparks(brick.x + brick.w / 2, brick.y + brick.h / 2, color, 26, 0.85, 0, defenderSide === "player" ? -1 : 1);
    }

    return infected.length;
  }

  function triggerVirusBrickBreak(brick, hit = null) {
    if (!brick?.virusOwner) return 0;

    const owner = brick.virusOwner;
    const color = getCharacterColor?.(owner, "primary") || "#ff4db8";
    const x = hit?.x ?? brick.x + brick.w / 2;
    const y = hit?.y ?? brick.y + brick.h / 2;

    brick.virusOwner = null;
    brick.virusTimer = 0;
    if (brick.specialType === "virus") brick.specialType = null;

    const bricks = getBricks(brick.side);
    const candidates = bricks
      .filter((candidate) => candidate.alive && candidate !== brick)
      .map((candidate) => {
        const cx = candidate.x + candidate.w / 2;
        const cy = candidate.y + candidate.h / 2;
        const dist = Math.hypot(cx - x, cy - y);
        return { brick: candidate, cx, cy, dist };
      })
      .filter((item) => item.dist <= 88)
      .sort((a, b) => a.dist - b.dist);

    const target = candidates[0];
    if (!target) return 0;

    target.brick.alive = false;
    target.brick.flash = 1;
    virusChainSound?.(
      audioPanAtX?.(x) ?? 0,
      audioPanAtX?.(target.cx) ?? 0,
      1
    );
    if (target.brick.virusOwner) {
      target.brick.virusOwner = null;
      target.brick.virusTimer = 0;
      if (target.brick.specialType === "virus") target.brick.specialType = null;
    }

    spawnParticles(target.cx, target.cy, color, 20, 6.2);
    spawnSparks(target.cx, target.cy, color, 32, 1.1, (target.cx - x) / (target.dist || 1), (target.cy - y) / (target.dist || 1));
    spawnShockwave(target.cx, target.cy, color, 0.78);
    spawnFloatingText(target.cx, target.cy - 24, "VIRUS +1", color);
    if (target.brick.goldRageOwner) {
      chargeRageFromBrickLoss?.(target.brick, owner, { x: target.cx, y: target.cy }, { skipAttackRage: true, skipDefenderRage: true });
    }
    addRage(owner, RAGE_VIRUS_CHAIN_GAIN, target.cx, target.cy - 44, "VIRUS");

    if (getRemainingBricks(target.brick.side) === 0) {
      winRound(target.brick.side === "top" ? "player" : "ai");
    }

    return 1;
  }

  function stealOpponentRage(side, defenderSide, x, y, color) {
    const attackerMeter = G.rage?.[side];
    const defenderMeter = G.rage?.[defenderSide];
    if (!attackerMeter || !defenderMeter) return 0;

    const stealAmount = Math.floor((defenderMeter.value || 0) * 0.25);
    if (stealAmount <= 0) return 0;

    defenderMeter.value = clamp((defenderMeter.value || 0) - stealAmount, 0, RAGE_MAX);
    defenderMeter.ready = defenderMeter.value >= RAGE_POINT_COST;
    defenderMeter.readyJoltTimer = 0;
    defenderMeter.pulse = Math.max(defenderMeter.pulse || 0, 0.85);

    const attackerPaddle = getPaddleBySide(side);
    addRage(side, stealAmount, attackerPaddle.x, attackerPaddle.y + (side === "player" ? -56 : 56), `STEAL +${stealAmount}`);
    spawnFloatingText(x, y + (defenderSide === "player" ? -96 : 96), `RAGE DRAIN -${stealAmount}`, color);
    spawnShockwave(x, y, color, 0.78);
    syncRageButton();
    return stealAmount;
  }

  function telegraphNeuroHack(side, payload) {
    const attackerPaddle = getPaddleBySide(side);
    const defenderSide = getOpponentSide(side);
    const defenderPaddle = getPaddleBySide(defenderSide);
    const color = payload?.color || getRageUltColor(side);
    const coreColor = getCharacterColor?.(side, "primary") || color;
    const dir = side === "player" ? -1 : 1;
    if (!attackerPaddle) return activateNeuroHack(side, payload);

    spawnFloatingText(attackerPaddle.x, attackerPaddle.y + (side === "player" ? -66 : 66), "TOXIN LINK", coreColor);
    pulseRing(attackerPaddle.x, attackerPaddle.y, coreColor, { rStart: 14, rEnd: 132, width: 7.8, life: 28 });
    spawnShockwave(attackerPaddle.x, attackerPaddle.y, coreColor, 1.08);
    ultimateSound?.("virus", "telegraph", side);

    // v55：新增桃紅色「吸收光束」，從駭客自身球體直接連到對手球體，
    // 讓 0~0.76 秒前搖期間玩家能清楚看到「毒素鎖定對手」的連線，
    // 而不只是原地自轉光圈；顏色固定用角色 primary（桃紅），不跟著
    // getRageUltColor 走（那個是 secondary 綠色，容易跟其他特效混淆）。
    if (defenderPaddle) {
      pushRageBeam(side, attackerPaddle.x, attackerPaddle.y, defenderPaddle.x, defenderPaddle.y, true, coreColor);
      spawnSparks(defenderPaddle.x, defenderPaddle.y, coreColor, 10, 0.55, 0, dir);
    }

    queueRageAction(() => {
      pulseRing(attackerPaddle.x, attackerPaddle.y, coreColor, { rStart: 126, rEnd: 18, width: 8.8, life: 24 });
      spawnShockwave(attackerPaddle.x, attackerPaddle.y, coreColor, 0.82);
      ultimateSound?.("virus", "charge", side);
      // 前搖中段補一道光束維持連線，並讓粒子沿光束「往回流」到施放者身上，
      // 做出「正在把對手怒氣吸過來」的方向感，接著才是吸怒瞬間的大爆發。
      if (defenderPaddle) {
        pushRageBeam(side, attackerPaddle.x, attackerPaddle.y, defenderPaddle.x, defenderPaddle.y, true, coreColor);
        spawnSparks(attackerPaddle.x, attackerPaddle.y, coreColor, 14, 0.7, 0, -dir);
      }
    }, 360);

    queueRageAction(() => {
      activateNeuroHack(side, payload);
    }, VIRUS_LINK_MS);

    return true;
  }

  function activateNeuroHack(side, payload) {
    const defenderSide = getOpponentSide(side);
    const color = payload?.color || getRageUltColor(side);
    const defenderPaddle = getPaddleBySide(defenderSide);
    if (!defenderPaddle) return false;
    const shield = effects?.[defenderSide]?.shield;
    const shielded = Boolean(shield && shield.timer > 0 && shield.hits > 0);
    const duration = shielded ? 72 : 132; // 1.2s / 2.2s at 60fps timing.
    const virusCount = shielded ? 1 : 2;

    effects[defenderSide].neuroReverse = Math.max(effects[defenderSide].neuroReverse || 0, duration);
    effects[defenderSide].neuroMisdirect = shielded ? 0 : Math.max(effects[defenderSide].neuroMisdirect || 0, duration);

    if (shielded) {
      shield.flash = 1;
      shield.hits = Math.max(0, shield.hits - 1);
      if (shield.hits <= 0) shield.timer = 0;
    }

    const infected = infectVirusBricks(side, defenderSide, virusCount, color);
    const stolenRage = stealOpponentRage(side, defenderSide, defenderPaddle.x, defenderPaddle.y, color);
    state.screenShake = Math.max(state.screenShake, 20);
    state.flashAlpha = Math.max(state.flashAlpha, 0.16);
    spawnShockwave(defenderPaddle.x, defenderPaddle.y, color, 1.8);
    spawnSparks(defenderPaddle.x, defenderPaddle.y, color, 42, 1.0, 0, side === "player" ? -1 : 1);
    spawnParticles(defenderPaddle.x, defenderPaddle.y, color, 30, 7.2);
    spawnFloatingText(defenderPaddle.x, defenderPaddle.y + (defenderSide === "player" ? -68 : 68), shielded ? "TOXIN HALF" : "NEURO TOXIN", color);
    showBanner(state, side === "player" ? `駭客神經毒素！病毒磚 ${infected} / 吸怒 ${stolenRage}` : `AI 駭客毒素！病毒磚 ${infected} / 吸怒 ${stolenRage}`, 1200);
    ultimateSound?.("virus", "impact", side);
    syncRageButton();
    return true;
  }

  function pickWormholeTargets(side) {
    const targetSide = getOpponentWallSide(side);
    const alive = getBricks(targetSide).filter((brick) => brick.alive);
    if (!alive.length) return { brickSide: targetSide, bricks: [] };

    const scored = alive.map((brick) => {
      const x = brick.x + brick.w / 2;
      const y = brick.y + brick.h / 2;
      const score = alive.reduce((sum, other) => {
        const ox = other.x + other.w / 2;
        const oy = other.y + other.h / 2;
        const d = Math.hypot(ox - x, oy - y);
        return sum + (d <= 92 ? 3 : d <= 150 ? 1 : 0);
      }, 0);
      return { brick, x, y, score };
    }).sort((a, b) => b.score - a.score || Math.random() - 0.5);

    const anchor = scored[0];
    const count = Math.min(alive.length, 3 + Math.floor(Math.random() * 2));
    const bricks = scored
      .map((item) => ({ ...item, dist: Math.hypot(item.x - anchor.x, item.y - anchor.y) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, count)
      .map((item) => item.brick);

    return { brickSide: targetSide, bricks, anchorX: anchor.x, anchorY: anchor.y };
  }

  function telegraphWormholeStrike(side, payload) {
    const color = payload?.color || getRageUltColor(side);
    const aimColor = "#58b7ff";
    const originX = puck.x;
    const originY = puck.y;
    const dir = side === "player" ? -1 : 1;
    const targets = pickWormholeTargets(side);

    const exitX = targets.anchorX ?? W / 2;
    const exitY = targets.brickSide === "top"
      ? (targets.anchorY ?? TOP_BRICK_Y) + 62
      : (targets.anchorY ?? BOTTOM_BRICK_Y) - 62;

    state.screenShake = Math.max(state.screenShake, 8);
    showBanner(state, side === "player" ? "蟲洞轟炸：目標鎖定中..." : "AI 蟲洞轟炸：目標鎖定中...", 820);
    spawnFloatingText(exitX, exitY + dir * 54, "LOCK ON", aimColor);

    pulseCrosshair(exitX, exitY, aimColor, { radius: 50, life: msToFrames(WORMHOLE_AIM_MS) });
    pulseRing(exitX, exitY, aimColor, { rStart: 18, rEnd: 92, width: 4.8, life: 22 });
    spawnShockwave(exitX, exitY, aimColor, 1.08);
    ultimateSound?.("sniper", "telegraph", side);

    targets.bricks.forEach((brick, index) => {
      queueRageAction(() => {
        if (!brick.alive) return;
        const cx = brick.x + brick.w / 2;
        const cy = brick.y + brick.h / 2;
        pulseTargetBrick(brick, aimColor, 28);
        pushRageBeam(side, originX, originY, cx, cy, false);
        spawnSparks(cx, cy, aimColor, 14, 0.62, 0, -dir);
      }, index * 42);
    });

    queueRageAction(() => {
      pulseRing(exitX, exitY, aimColor, { rStart: 34, rEnd: 122, width: 5.6, life: 18 });
      spawnFloatingText(exitX, exitY + dir * 28, "TARGET", aimColor);
    }, 150);

    queueRageAction(() => {
      pulseRing(puck.x, puck.y, aimColor, {
        rStart: 88,
        rEnd: puckRadius + 8,
        width: 6.5,
        shrink: true,
        life: msToFrames(100),
      });
      spawnSparks(puck.x, puck.y, aimColor, 44, 0.95, 0, dir);
      spawnFloatingText(puck.x, puck.y + dir * 42, "CHARGE", aimColor);
      ultimateSound?.("sniper", "charge", side);
    }, WORMHOLE_PRE_FIRE_MS);

    queueRageAction(() => {
      activateWormholeStrike(side, {
        ...payload,
        __preselectedTargets: targets,
        __exitX: exitX,
        __exitY: exitY,
      });
    }, WORMHOLE_AIM_MS);

    return true;
  }

  function activateWormholeStrike(side, payload) {
    const color = payload?.color || getRageUltColor(side);
    const fxColor = getCharacterColor?.(side, "primary") || color;
    const originX = puck.x;
    const originY = puck.y;
    const dir = side === "player" ? -1 : 1;
    const targets = payload?.__preselectedTargets || pickWormholeTargets(side);
    const defenderSide = getOpponentSide(side);
    let blockedByShield = consumeUltimateShieldBlocks(defenderSide, originX, originY, dir, color, 1);

    const exitX = payload?.__exitX ?? (targets.anchorX ?? W / 2);
    const exitY = payload?.__exitY ?? (
      targets.brickSide === "top"
        ? (targets.anchorY ?? TOP_BRICK_Y) + 62
        : (targets.anchorY ?? BOTTOM_BRICK_Y) - 62
    );

    puck.x = clamp(exitX, rail + puckRadius, W - rail - puckRadius);
    puck.y = clamp(exitY, rail + puckRadius, H - rail - puckRadius);
    puck.vx = randomBetween(-5.5, 5.5);
    puck.vy = targets.brickSide === "top" ? randomBetween(12, 17) : -randomBetween(12, 17);
    puckFx.lastHitSide = side;
    puckFx.chaosTimer = Math.max(puckFx.chaosTimer || 0, 34);

    state.screenShake = Math.max(state.screenShake, 26);
    state.flashAlpha = Math.max(state.flashAlpha, 0.20);
    spawnShockwave(originX, originY, fxColor, 1.55);
    spawnShockwave(puck.x, puck.y, color, 2.25);
    spawnSparks(puck.x, puck.y, color, 110, 1.75, 0, dir);
    spawnParticles(puck.x, puck.y, color, 80, 11);
    spawnFloatingText(puck.x, puck.y + dir * 62, "WORMHOLE", color);
    showBanner(state, side === "player" ? "蟲洞零距轟炸！" : "AI 蟲洞轟炸！", 1200);
    ultimateSound?.("sniper", "impact", side);

    for (const brick of targets.bricks) {
      if (!brick.alive) continue;
      const cx = brick.x + brick.w / 2;
      const cy = brick.y + brick.h / 2;
      if (blockedByShield > 0) {
        blockedByShield--;
        pushRageBeam(side, puck.x, puck.y, cx, cy, false);
        spawnSparks(cx, cy, color, 20, 0.85, 0, -dir);
        continue;
      }

      brick.alive = false;
      brick.flash = 1;
      pushRageBeam(side, puck.x, puck.y, cx, cy, true);
      spawnParticles(cx, cy, color, 26, 7.2);
      spawnSparks(cx, cy, color, 36, 1.25, 0, -dir);
      spawnShockwave(cx, cy, color, 0.9);
      spawnPickupFromBrick(brick);
      triggerVirusBrickBreak?.(brick, { x: cx, y: cy });
      chargeRageFromBrickLoss(brick, side, { x: cx, y: cy });
    }

    if (getRemainingBricks(targets.brickSide) === 0) {
      winRound(side);
    }

    syncRageButton();
    return true;
  }

  function fireRageBlast(side, payload) {
    if (!payload) return false;
    if (payload.type === "swap") return telegraphSwapUltimate(side, payload);
    if (payload.type === "matrix") return telegraphMatrixRepair(side, payload);
    if (payload.type === "clone") return telegraphShadowCloneAttack(side, payload);
    if (payload.type === "virus") return telegraphNeuroHack(side, payload);
    if (payload.type === "sniper") return telegraphWormholeStrike(side, payload);
    return telegraphFireBeam(side, payload);
  }

  function telegraphFireBeam(side, payload) {
    const { originX, originY, dir, color } = payload;
    const coreColor = getCharacterColor?.(side, "primary") || color;

    // v56：熔岩光束原本是唯一「零前搖、瞬間爆發」的大絕，跟其他 5 個角色比起來
    // 少了蓄力的節奏感。這裡補一段輕量充能前搖（~260ms，遠低於 1250ms 的
    // hit-stop 凍結時間），只用既有的 pulseRing / spawnSparks / spawnShockwave
    // 這些純畫布粒子函式，不牽涉任何圖片載入或 DOM 操作，不會有卡頓風險。
    spawnFloatingText(originX, originY + dir * 68, "BEAM CHARGE", coreColor);
    pulseRing(originX, originY, coreColor, { rStart: 74, rEnd: 20, width: 6.2, life: 16, shrink: true });
    spawnSparks(originX, originY, coreColor, 26, 0.8, 0, -dir);
    spawnShockwave(originX, originY, coreColor, 0.7);
    ultimateSound?.("fire", "telegraph", side);

    queueRageAction(() => {
      pulseRing(originX, originY, coreColor, { rStart: 22, rEnd: 104, width: 8.4, life: 12 });
      spawnSparks(originX, originY, coreColor, 20, 0.9, 0, -dir);
      ultimateSound?.("fire", "charge", side);
    }, FIRE_CHARGE_MS * 0.55);

    queueRageAction(() => {
      activateFireBeam(side, payload);
    }, FIRE_CHARGE_MS);

    return true;
  }

  function activateFireBeam(side, payload) {
    const { originX, originY, dir, color, targets } = payload;

    state.screenShake = Math.max(state.screenShake, 30);
    state.flashAlpha = Math.max(state.flashAlpha, 0.18);
    spawnShockwave(originX, originY, color, 1.85);
    spawnSparks(originX, originY, color, 110, 1.75, 0, dir);
    spawnParticles(originX, originY, color, 64, 11);
    spawnFloatingText(originX, originY + dir * 68, "RAGE BEAM", color);
    if (side === "player") haptic?.("powerup", { force: true });
    showBanner(state, side === "player" ? "RAGE BEAM!" : "AI RAGE BEAM!", 1050);
    ultimateSound?.("fire", "impact", side);

    const defenderSide = side === "player" ? "ai" : "player";
    let blockedByShield = consumeUltimateShieldBlocks(defenderSide, originX, originY, dir, color);

    for (const brick of targets.bricks) {
      const cx = brick.x + brick.w / 2;
      const cy = brick.y + brick.h / 2;
      if (!brick.alive) continue;
      if (blockedByShield > 0) {
        blockedByShield--;
        pushRageBeam(side, originX, originY, cx, cy, false);
        spawnSparks(cx, cy, color, 18, 0.85, 0, -dir);
        continue;
      }
      brick.alive = false;
      brick.flash = 1;
      pushRageBeam(side, originX, originY, cx, cy, true);
      spawnParticles(cx, cy, color, 26, 7.2);
      spawnSparks(cx, cy, color, 36, 1.25, 0, -dir);
      spawnShockwave(cx, cy, color, 0.9);
      spawnPickupFromBrick(brick);
      chargeRageFromBrickLoss(brick, side, { x: cx, y: cy });
    }

    const missCount = Math.max(0, 6 - targets.bricks.length);
    for (let i = 0; i < missCount; i++) {
      const x2 = randomBetween(rail + 70, W - rail - 70);
      const y2 = side === "player"
        ? randomBetween(TOP_BRICK_Y - 36, TOP_BRICK_Y + BRICK_WALL_H + 36)
        : randomBetween(BOTTOM_BRICK_Y - 36, BOTTOM_BRICK_Y + BRICK_WALL_H + 36);
      pushRageBeam(side, originX, originY, x2, y2, false);
    }

    if (getRemainingBricks(targets.brickSide) === 0) {
      winRound(side);
    }

    syncRageButton();
    return true;
  }

  const ULTIMATE_RESOLVE_FRAMES = {
    fire: 28,
    swap: 34,
    matrix: 34,
    clone: 42,
    virus: 54,
    sniper: 38,
  };

  function resolveUltimateCharacter(side, source) {
    if (source === "support") return getSupportCharacter(side);
    return getCharacter?.(side);
  }

  function canUseSupportUltimate(side) {
    const support = resolveUltimateCharacter(side, "support");
    const used = window.AirHockeySupportSystem?.isUsed?.(side) ?? Boolean(G.supportState?.[side]?.used);
    return Boolean(support && !used);
  }

  function buildUltimatePayload(side, character) {
    const originX = W / 2;
    const originY = side === "player" ? H - rail : rail;
    const dir = side === "player" ? -1 : 1;
    const color = character?.secondary || character?.primary || getRageUltColor(side);
    const characterId = character?.id || "fire";
    const isSwap = characterId === "swap";
    const isMatrix = characterId === "matrix";
    const isClone = characterId === "clone";
    const isVirus = characterId === "virus";
    const isSniper = characterId === "sniper";
    const targets = isSwap || isMatrix || isClone || isVirus || isSniper ? null : pickRageTargets(side);
    return {
      characterId,
      originX,
      originY,
      dir,
      color,
      payload: isSwap
        ? { type: "swap", characterId, originX, originY, dir, color }
        : isMatrix
          ? { type: "matrix", characterId, originX, originY, dir, color }
          : isClone
            ? { type: "clone", characterId, originX: puck.x, originY: puck.y, dir, color }
            : isVirus
              ? { type: "virus", characterId, originX, originY, dir, color }
              : isSniper
                ? { type: "sniper", characterId, originX: puck.x, originY: puck.y, dir, color }
                : { type: "beam", characterId, originX, originY, dir, color, targets },
    };
  }

  function requestUltimateCast(side = "player", source = "main") {
    const meter = G.rage?.[side];
    const normalizedSource = source === "support" ? "support" : "main";
    if (!meter || state.gameState !== GAME_STATE.PLAYING) return false;
    const character = resolveUltimateCharacter(side, normalizedSource);
    if (!character) return false;
    if (normalizedSource === "support" && !canUseSupportUltimate(side)) {
      if (side === "player") spawnFloatingText(W / 2, H - rail - 62, "SUP USED", character.primary || getRageUiColor(side));
      syncUltimateHud();
      return false;
    }

    if (meter.casting) {
      if (meter.chainCount >= 2 || meter.value < RAGE_POINT_COST || meter.queuedCast) return false;
      meter.queuedCast = { source: normalizedSource, characterId: character.id };
      meter.queuedResolveTimer = 0;
      meter.chainCount = 2;
      if (side === "player") {
        showBanner(state, `NEXT｜${character.name}`, 650);
        tone?.(normalizedSource === "support" ? 820 : 710, 0.045, "triangle", 0.022);
      }
      syncUltimateHud();
      return true;
    }

    // A reserved second cast owns the 220 ms chain gap; do not allow a manual bypass or third cast.
    if (meter.queuedCast) return false;
    if (meter.value < RAGE_POINT_COST) {
      if (side === "player") {
        const need = Math.max(0, RAGE_POINT_COST - meter.value);
        spawnFloatingText(W / 2, H - rail - 62, `RAGE -${Math.ceil(need)}`, getRageUiColor(side));
        tone?.(180, 0.035, "square", 0.012);
      }
      syncUltimateHud();
      return false;
    }
    return beginUltimateCast(side, { source: normalizedSource, characterId: character.id });
  }

  function beginUltimateCast(side, cast, options = {}) {
    const meter = G.rage?.[side];
    const source = cast?.source === "support" ? "support" : "main";
    const characterId = cast?.characterId || resolveUltimateCharacter(side, source)?.id;
    const character = CHARACTER_DATA?.[characterId];
    if (!meter || !character || meter.casting || state.gameState !== GAME_STATE.PLAYING || meter.value < RAGE_POINT_COST) return false;
    if (source === "support" && !canUseSupportUltimate(side)) return false;

    const built = buildUltimatePayload(side, character);
    const { originX, originY, dir, characterId: resolvedCharacterId } = built;
    const uiColor = character.primary || getRageUiColor(side);
    const caster = getPaddleBySide?.(side);

    meter.value = clamp(meter.value - RAGE_POINT_COST, 0, RAGE_MAX);
    meter.ready = meter.value >= RAGE_POINT_COST;
    meter.casting = true;
    meter.blastStarted = false;
    meter.activeCast = { source, characterId: resolvedCharacterId };
    meter.pendingBlast = built.payload;
    meter.castTimer = RAGE_CAST_DELAY_FRAMES;
    meter.castResolveTimer = 0;
    meter.fireTimer = RAGE_FIRE_TIMER + RAGE_CAST_DELAY_FRAMES;
    meter.goalHitCooldown = RAGE_GOAL_HIT_COOLDOWN;
    meter.defenseSaveCooldown = RAGE_DEFENSE_SAVE_COOLDOWN;
    meter.aiReleaseTimer = 0;
    meter.aiWaitOverflow = 0;
    meter.readyJoltTimer = 0;
    meter.chainCount = options.chain ? 2 : 1;

    if (source === "support") window.AirHockeySupportSystem?.markUsed?.(side);

    const freezeMs = options.chain ? RAGE_CHAIN_FREEZE_MS : RAGE_CAST_FREEZE_MS;
    window.AirHockeyMusic?.duckForUltimate?.(ULTIMATE_DUCK_MS[resolvedCharacterId] || 2500, 0.34);
    state.hitStopTimer = Math.max(state.hitStopTimer || 0, freezeMs);
    state.screenShake = Math.max(state.screenShake, options.chain ? 11 : 16);
    state.flashAlpha = Math.max(state.flashAlpha, options.chain ? 0.22 : 0.34);
    state.freezeHudTimer = Math.max(state.freezeHudTimer || 0, freezeMs);
    extendPuckTrailForFreeze();
    if (resolvedCharacterId === "swap") {
      tintLiveFxForUltimate(uiColor, msToFrames(freezeMs) + RAGE_CAST_DELAY_FRAMES + msToFrames(SWAP_RITUAL_MS) + 36);
    }
    if (caster) {
      spawnShockwave(caster.x, caster.y, uiColor, 1.18);
      spawnSparks(caster.x, caster.y, uiColor, 18, 0.75, 0, dir);
      spawnParticles(caster.x, caster.y, uiColor, 12, 4.8);
    }
    spawnShockwave(originX, originY, uiColor, 1.35);
    spawnSparks(originX, originY, uiColor, 24, 0.9, 0, dir);
    spawnParticles(originX, originY, uiColor, 14, 5.8);
    showUltimateFreezeHud(side, character, { compact: Boolean(options.chain) });
    const castLabel = source === "support" ? `SUP｜${character.name}` : character.name;
    spawnFloatingText(originX, originY + dir * 62, castLabel, uiColor);
    ultimateSound?.(resolvedCharacterId, "cast", side);
    if (options.chain) showBanner(state, `ULTIMATE CHAIN ×2｜${character.name}`, 1000);

    syncRageButton();
    if (window.NeonOnlineGameBridge?.isHostAuthority?.()) {
      window.NeonOnlineBattleUI?.sendBattleEvent?.({
        type: "ultimate-cast",
        side,
        source,
        characterId: resolvedCharacterId,
      });
    }
    return true;
  }

  function resolveQueuedUltimate(side) {
    const meter = G.rage?.[side];
    if (!meter?.queuedCast) return false;
    // Frame-based delay pauses with the match. A DOM timeout would be lost if the player
    // opened the pause panel during this 220 ms chain window.
    meter.queuedResolveTimer = Math.max(meter.queuedResolveTimer || 0, msToFrames(220));
    syncUltimateHud();
    return true;
  }

  // Legacy API: old button and callers release the main character ultimate.
  function releaseRage(side = "player") {
    return requestUltimateCast(side, "main");
  }

  function getAiSupportUtility(characterId, ctx, opponentRage) {
    if (characterId === "matrix") return ctx.ownWallRemaining <= ctx.totalBricks * 0.45 ? 1.0 : 0.25;
    if (characterId === "swap") return ctx.ownWallRemaining + 4 <= ctx.opponentWallRemaining ? 1.0 : 0.45;
    if (characterId === "fire") return ctx.opponentWallRemaining <= 8 ? 1.0 : 0.65;
    if (characterId === "clone") return ctx.opponentWallRemaining > 3 && ctx.ownWallRemaining > 3 ? 0.72 : 0.3;
    if (characterId === "virus") return opponentRage >= 80 ? 1.0 : 0.35;
    if (characterId === "sniper") return ctx.opponentWallRemaining >= 4 ? 0.82 : 0.25;
    return 0.5;
  }

  function chooseAiUltimateSource() {
    const main = getCharacter?.("ai");
    const support = getSupportCharacter("ai");
    if (!support || !canUseSupportUltimate("ai")) return "main";
    const ctx = getAiBattleContext?.() || {};
    const opponentRage = G.rage?.player?.value || 0;
    const supportUtility = getAiSupportUtility(support.id, ctx, opponentRage);
    const mainUtility = getAiSupportUtility(main?.id, ctx, opponentRage) + 0.08;
    return supportUtility > mainUtility ? "support" : "main";
  }

  function updateRageSystems(dt) {
    for (const side of ["player", "ai"]) {
      const meter = G.rage?.[side];
      if (!meter) continue;
      meter.goalHitCooldown = Math.max(0, meter.goalHitCooldown - dt);
      meter.defenseSaveCooldown = Math.max(0, meter.defenseSaveCooldown - dt);
      meter.fireTimer = Math.max(0, meter.fireTimer - dt);
      if (state.hitStopTimer <= 0) {
        meter.castTimer = Math.max(0, (meter.castTimer || 0) - dt);
        if (meter.blastStarted) meter.castResolveTimer = Math.max(0, (meter.castResolveTimer || 0) - dt);
      }
      meter.pulse = Math.max(0, meter.pulse - dt / 18);
      meter.readyJoltTimer = Math.max(0, (meter.readyJoltTimer || 0) - dt);
      meter.ready = meter.value >= RAGE_POINT_COST;

      if (
        state.gameState === GAME_STATE.PLAYING &&
        !meter.casting &&
        meter.queuedCast &&
        (meter.queuedResolveTimer || 0) > 0
      ) {
        meter.queuedResolveTimer = Math.max(0, meter.queuedResolveTimer - dt);
        if (meter.queuedResolveTimer <= 0) {
          const next = meter.queuedCast;
          meter.queuedCast = null;
          if (!next || meter.value < RAGE_POINT_COST || !beginUltimateCast(side, next, { chain: true })) {
            meter.chainCount = 0;
            syncUltimateHud();
          }
        }
      }

      if (meter.casting && !meter.blastStarted && meter.castTimer <= 0) {
        const payload = meter.pendingBlast;
        meter.pendingBlast = null;
        meter.blastStarted = true;
        meter.castResolveTimer = ULTIMATE_RESOLVE_FRAMES[meter.activeCast?.characterId] || 34;
        fireRageBlast(side, payload);
      }

      if (meter.casting && meter.blastStarted && meter.castResolveTimer <= 0) {
        meter.casting = false;
        meter.blastStarted = false;
        meter.activeCast = null;
        meter.lastCastEndedAt = performance.now();
        const hasQueued = Boolean(meter.queuedCast);
        if (hasQueued && state.gameState === GAME_STATE.PLAYING) resolveQueuedUltimate(side);
        else meter.chainCount = 0;
      }

      const onlineHumanAi = side === "ai" && window.NeonOnlineGameBridge?.isHostAuthority?.();
      if (side === "ai" && !onlineHumanAi && meter.value >= RAGE_POINT_COST && !meter.casting && state.gameState === GAME_STATE.PLAYING && canUseCharacterUltimate?.("ai")) {
        const aiCharId = getCharacterId("ai");
        const battleCtx = getAiBattleContext?.() || {};
        const opportune = window.AirHockeyCharacterAI?.isOpportuneToRelease(aiCharId, {
          ...battleCtx,
          opponentRageRatio: clamp((G.rage?.player?.value || 0) / RAGE_MAX, 0, 1),
        }) ?? true;

        if (opportune || meter.value >= RAGE_MAX) {
          meter.aiWaitOverflow = 0;
          meter.aiReleaseTimer = Math.max(0, meter.aiReleaseTimer - dt);
          if (meter.aiReleaseTimer <= 0) {
            const firstSource = chooseAiUltimateSource();
            const casted = requestUltimateCast("ai", firstSource);
            if (casted && meter.value >= RAGE_POINT_COST) {
              const secondSource = firstSource === "support" ? "main" : (canUseSupportUltimate("ai") ? "support" : "main");
              requestUltimateCast("ai", secondSource);
            }
          }
        } else {
          meter.aiWaitOverflow = (meter.aiWaitOverflow || 0) + dt;
          if (meter.aiWaitOverflow > 240) requestUltimateCast("ai", chooseAiUltimateSource());
        }
      }
    }

    for (let i = G.rageBeams.length - 1; i >= 0; i--) {
      const beam = G.rageBeams[i];
      beam.life -= dt;
      if (beam.life <= 0) G.rageBeams.splice(i, 1);
    }

    syncRageButton();
  }

    Object.assign(G, {
      RAGE_POINT_COST,
      RAGE_MAX,
      TEST_SHORTCUTS_ENABLED,
      RAGE_COLOR,
      RAGE_GOLD_BRICK_GAIN,
      RAGE_VIRUS_CHAIN_GAIN,
      RAGE_CLONE_BRICK_BONUS,
      RAGE_PLAYER_UI_COLOR,
      RAGE_AI_UI_COLOR,
      getRageUiColor,
      createRageMeter,
      resetRageMeters,
      resetRoundTransientState,
      resetMatchResources,
      getRageRatio,
      getGoalRageSide,
      isRageReady,
      getSupportCharacter,
      getUltimateHudState,
      syncUltimateHud,
      syncRageButton,
      addRage,
      chargeRageFromGoalHit,
      chargeRageFromBrickLoss,
      chargeRageFromDefenseSave,
      getRageProfileValue,
      requestUltimateCast,
      beginUltimateCast,
      resolveQueuedUltimate,
      releaseRage,
      updateRageSystems,
      fireRageBlast,
      telegraphSwapUltimate,
      telegraphMatrixRepair,
      telegraphShadowCloneAttack,
      telegraphWormholeStrike,
      clearRageActionTimeouts,
      swapBrickWallStates,
      matrixRepairWall,
      activateShadowCloneAttack,
      telegraphNeuroHack,
      activateNeuroHack,
      activateWormholeStrike,
      infectVirusBricks,
      triggerVirusBrickBreak,
      pickWormholeTargets,
      consumeUltimateShieldBlocks,
    });
  }
})();


/* ===== physics.js ===== */
(() => {
  const G = window.AirHockeyGame;
  with (G) {
  function circleRectHit(circle, brick) {
    const nearestX = clamp(circle.x, brick.x, brick.x + brick.w);
    const nearestY = clamp(circle.y, brick.y, brick.y + brick.h);
    let dx = circle.x - nearestX;
    let dy = circle.y - nearestY;
    const distanceSq = dx * dx + dy * dy;

    if (distanceSq > puckRadius * puckRadius) return null;

    if (Math.abs(dx) < 0.0001 && Math.abs(dy) < 0.0001) {
      dx = circle.x - (brick.x + brick.w / 2);
      dy = circle.y - (brick.y + brick.h / 2);

      if (Math.abs(dx) > Math.abs(dy)) {
        dy = 0;
        dx = dx >= 0 ? 1 : -1;
      } else {
        dx = 0;
        dy = dy >= 0 ? 1 : -1;
      }
    }

    const dist = Math.hypot(dx, dy) || 1;
    return {
      x: nearestX,
      y: nearestY,
      nx: dx / dist,
      ny: dy / dist,
    };
  }

  function reflectPuckFromBrick(hit, brick) {
    const incoming = puck.vx * hit.nx + puck.vy * hit.ny;

    if (incoming < 0) {
      puck.vx -= 2 * incoming * hit.nx;
      puck.vy -= 2 * incoming * hit.ny;
    }

    if (brick.side === "top" && puck.vy < 0) puck.vy = Math.abs(puck.vy);
    if (brick.side === "bottom" && puck.vy > 0) puck.vy = -Math.abs(puck.vy);

    puck.x += hit.nx * 3.5;
    puck.y += hit.ny * 3.5;

    const speed = clamp(Math.hypot(puck.vx, puck.vy) * 1.035, 8.5, 23.5);
    const angle = Math.atan2(puck.vy, puck.vx);
    puck.vx = Math.cos(angle) * speed;
    puck.vy = Math.sin(angle) * speed;
  }

  function triggerBrickBreak(brick, hit, soundVariant = "normal") {
    const cx = brick.x + brick.w / 2;
    const cy = brick.y + brick.h / 2;
    const color = brick.color;
    const power = clamp(Math.hypot(puck.vx, puck.vy) / 14, 0.8, 1.7);

    state.screenShake = Math.max(state.screenShake, (ultraLowPowerMode ? 5 : 18) + power * (ultraLowPowerMode ? 4 : 12));
    state.hitStopTimer = Math.max(state.hitStopTimer, ultraLowPowerMode ? 0 : 48 + power * 18);
    state.flashAlpha = Math.max(state.flashAlpha, ultraLowPowerMode ? 0.025 : 0.08 + power * 0.06);

    spawnParticles(cx, cy, color, Math.round(22 + power * 20), 6 + power * 4);
    spawnSparks(hit.x, hit.y, color, Math.round(32 + power * 28), power, hit.nx, hit.ny);
    spawnShockwave(cx, cy, color, 0.9 + power * 0.45);
    brickBreakSound?.(power, soundVariant, audioPanAtX?.(cx) ?? 0);
  }


  function applyScatterShot(owner, originBrick, hit) {
    if (!owner || !effects[owner]?.scatterShot || effects[owner].scatterShot.timer <= 0 || effects[owner].scatterShot.hits <= 0) return [];

    const targetSide = owner === "player" ? "top" : "bottom";
    if (originBrick.side !== targetSide) return [];

    const effect = effects[owner].scatterShot;
    effect.hits--;
    if (effect.hits <= 0) effect.timer = 0;
    // v49 hotfix: owner is the valid side here. `side` is not defined in this scope.
    // The old line throws ReferenceError when Scatter Shot breaks a brick, freezing the game loop.
    puckFx.lastHitSide = owner;

    const ox = originBrick.x + originBrick.w / 2;
    const oy = originBrick.y + originBrick.h / 2;
    const bricks = getBricks(originBrick.side);
    const candidates = bricks
      .filter((brick) => brick.alive && brick !== originBrick)
      .map((brick) => {
        const cx = brick.x + brick.w / 2;
        const cy = brick.y + brick.h / 2;
        const dist = Math.hypot(cx - ox, cy - oy);
        return { brick, cx, cy, dist };
      })
      .filter((item) => item.dist <= 136)
      .sort((a, b) => a.dist - b.dist);

    const broken = [];
    for (const item of candidates) {
      if (broken.length >= 5) break;
      const near = item.dist <= 58;
      const mid = item.dist <= 94;
      const chance = near ? 0.86 : mid ? 0.58 : 0.34;
      if (Math.random() > chance) continue;

      const brick = item.brick;
      brick.alive = false;
      brick.flash = 1;
      broken.push(brick);
      chargeRageFromBrickLoss?.(brick, owner, { x: item.cx, y: item.cy });

      spawnParticles(item.cx, item.cy, POWER_META.scatterShot.color, 20, 6.2);
      spawnSparks(ox, oy, POWER_META.scatterShot.color, 22, 1.15, (item.cx - ox) / (item.dist || 1), (item.cy - oy) / (item.dist || 1));
      spawnShockwave(item.cx, item.cy, POWER_META.scatterShot.color, 0.74);
      spawnPickupFromBrick(brick);
      registerBrickCombo?.(owner, brick, { x: item.cx, y: item.cy, nx: (item.cx - ox) / (item.dist || 1), ny: (item.cy - oy) / (item.dist || 1) });
    }

    puckFx.scatterGlowTimer = Math.max(puckFx.scatterGlowTimer || 0, 46);
    spawnShockwave(ox, oy, POWER_META.scatterShot.color, 1.62);
    spawnSparks(hit?.x ?? ox, hit?.y ?? oy, POWER_META.scatterShot.color, 76, 1.95, hit?.nx ?? 0, hit?.ny ?? -1);
    spawnFloatingText(ox, oy - 54, broken.length ? `散彈 +${broken.length}` : "散彈衝擊", POWER_META.scatterShot.color);
    state.screenShake = Math.max(state.screenShake, 22 + broken.length * 3.5);
    state.hitStopTimer = Math.max(state.hitStopTimer, 44 + broken.length * 8);
    if (owner === "player") haptic?.("scatterShot", { force: broken.length >= 3 });
    tone(owner === "player" ? 860 : 520, 0.06, "sawtooth", 0.028);
    noiseBurst(0.05, 0.018, 3200, 0.012);
    return broken;
  }

  function checkBrickWallCollision() {
    const candidates = puck.vy < 0 ? topBricks.concat(bottomBricks) : bottomBricks.concat(topBricks);

    for (const brick of candidates) {
      if (!brick.alive) continue;
      const hit = circleRectHit(puck, brick);
      if (!hit) continue;

      const soundVariant = brick.goldRageOwner
        ? "gold"
        : brick.virusOwner
          ? "virus"
          : brick.powerType
            ? "power"
            : "normal";
      brick.alive = false;
      brick.flash = 1;
      const attackerSide = puckFx.lastHitSide || (brick.side === "top" ? "player" : "ai");
      chargeRageFromBrickLoss?.(brick, attackerSide, hit);
      triggerVirusBrickBreak?.(brick, hit);
      reflectPuckFromBrick(hit, brick);
      triggerBrickBreak(brick, hit, soundVariant);
      spawnPickupFromBrick(brick);
      const defenderSide = brick.side === "bottom" ? "player" : "ai";
      if (attackerSide && attackerSide !== defenderSide) {
        registerBrickCombo?.(attackerSide, brick, hit);
      } else {
        forceEndCombo?.("self-brick");
      }
      const scatterBroken = applyScatterShot(attackerSide, brick, hit);
      state.rally++;
      state.bestRally = Math.max(state.bestRally, state.rally);
      localStorage.setItem("airHockeyBestRally", String(state.bestRally));

      const remainingAfterHit = getRemainingBricks(brick.side);
      if (brick.side === "bottom" && remainingAfterHit > 0) {
        const ratio = remainingAfterHit / getTotalBricks();
        if (ratio <= CRITICAL_RATIO && !state.hapticCriticalTriggered) {
          state.hapticCriticalTriggered = true;
          criticalWarningSound?.("player");
          haptic?.("critical");
        }
      }

      if (remainingAfterHit === 0) {
        winRound(brick.side === "top" ? "player" : "ai");
      }

      return true;
    }

    return false;
  }

  function clampToTable(body, half) {
    const radius = getPaddleRadius(body);
    body.x = Math.max(rail + radius, Math.min(W - rail - radius, body.x));

    const yMin = half === "top" ? TOP_BRICK_Y + BRICK_WALL_H + radius + 12 : centerY + radius;
    const yMax = half === "top" ? centerY - radius : BOTTOM_BRICK_Y - radius - 12;

    body.y = Math.max(yMin, Math.min(yMax, body.y));
  }

  function movePlayer(dt) {
    player.px = player.x;
    player.py = player.y;

    const virtualControls = window.AirHockeyMobileControls;
    const virtualAxis = virtualControls?.isEnabled?.() ? virtualControls.getAxis?.() : null;

    if (virtualAxis?.active && state.gameState === GAME_STATE.PLAYING) {
      let axisX = Number(virtualAxis.x) || 0;
      let axisY = Number(virtualAxis.y) || 0;

      if ((effects.player.neuroReverse || 0) > 0) {
        axisX *= -1;
        axisY *= -1;
      }

      // v90: full tilt is deliberately close to the hard AI's intercept speed.
      // The analogue magnitude naturally provides slower precision movement near centre.
      const virtualMoveSpeed = 21;
      player.x += axisX * virtualMoveSpeed * dt;
      player.y += axisY * virtualMoveSpeed * dt;
    } else if (pointer.active) {
      let targetX = pointer.x;
      let targetY = pointer.y;

      if ((effects.player.neuroReverse || 0) > 0) {
        const halfCenterX = W / 2;
        const halfCenterY = (centerY + BOTTOM_BRICK_Y) / 2;
        targetX = clamp(halfCenterX * 2 - pointer.x, rail + getPaddleRadius(player), W - rail - getPaddleRadius(player));
        targetY = clamp(halfCenterY * 2 - pointer.y, centerY + getPaddleRadius(player), BOTTOM_BRICK_Y - getPaddleRadius(player) - 12);
      }

      player.x += (targetX - player.x) * Math.min(1, 0.28 * dt);
      player.y += (targetY - player.y) * Math.min(1, 0.28 * dt);
    }

    clampToTable(player, "bottom");

    player.vx = player.x - player.px;
    player.vy = player.y - player.py;
    spawnPaddleGhost(player);
  }

  function predictPuckX(frames) {
    let x = puck.x;
    let vx = puck.vx;

    for (let i = 0; i < frames; i++) {
      x += vx;

      if (x < rail + puckRadius) {
        x = rail + puckRadius;
        vx = Math.abs(vx);
      }

      if (x > W - rail - puckRadius) {
        x = W - rail - puckRadius;
        vx = -Math.abs(vx);
      }
    }

    return x;
  }

  // v84｜高手難度專用攔截預判
  // 舊版只預測固定幀數，球速不同時容易算過頭或算不夠。
  // 這裡改成推演球抵達指定 Y 防線時的 X，並計算左右牆反彈。
  function predictPuckXAtY(targetY, maxFrames = 180) {
    let x = puck.x;
    let y = puck.y;
    let vx = puck.vx;
    const vy = puck.vy;

    if (!Number.isFinite(vy) || Math.abs(vy) < 0.01) {
      return predictPuckX(Math.min(maxFrames, 36));
    }

    const movingTowardTarget = vy < 0 ? targetY < y : targetY > y;
    if (!movingTowardTarget) return predictPuckX(Math.min(maxFrames, 24));

    for (let i = 0; i < maxFrames; i++) {
      x += vx;
      y += vy;

      if (x < rail + puckRadius) {
        x = rail + puckRadius;
        vx = Math.abs(vx);
      } else if (x > W - rail - puckRadius) {
        x = W - rail - puckRadius;
        vx = -Math.abs(vx);
      }

      if ((vy < 0 && y <= targetY) || (vy > 0 && y >= targetY)) break;
    }

    return clamp(x, rail + getPaddleRadius(ai), W - rail - getPaddleRadius(ai));
  }

  function moveAI(dt) {
    // v93.6.1: physics.js and the online runtime live in separate IIFEs.
    // Calling the later local helpers directly caused a ReferenceError on the
    // first animation frame, freezing the table at the ONLINE BATTLE banner.
    const onlineBridge = window.NeonOnlineGameBridge;
    if (onlineBridge?.isHostAuthority?.()) {
      onlineBridge.moveRemotePaddle?.(dt);
      return;
    }
    if (onlineBridge?.isGuestReplica?.()) return;

    ai.px = ai.x;
    ai.py = ai.y;

    const baseDiff = difficulties[state.difficulty];
    // v75: 混入角色 AI 個性檔（character-ai-profiles.js），讓同一難度下
    // 六個角色的移動手感（速度/反應/誤差/預判/晃動頻率）符合各自故事人設。
    const battleCtx = getAiBattleContext?.() || {};
    const profileDiff = window.AirHockeyCharacterAI?.getMovementProfile(
      getCharacterId("ai"),
      baseDiff,
      battleCtx
    ) || baseDiff;
    const tactics = window.AirHockeyCharacterAI?.getTacticalProfile?.(getCharacterId("ai")) || {};
    const isHard = state.difficulty === "hard";

    // 高手難度設最低能力門檻，避免某些角色個性倍率把高手削回接近標準。
    // 角色差異仍保留，但所有角色在高手模式都必須具備可靠攔截能力。
    const diff = isHard
      ? {
          ...profileDiff,
          aiSpeed: Math.max(18.4, profileDiff.aiSpeed || 0),
          reaction: Math.max(0.19, profileDiff.reaction || 0),
          error: Math.min(4.2, profileDiff.error ?? 4.2),
          predict: Math.max(48, profileDiff.predict || 0),
        }
      : profileDiff;

    ai.wobble += 0.025 * dt * (diff.wobbleFreqMul ?? 1);

    const puckSpeed = Math.hypot(puck.vx, puck.vy);
    const stalledPuckInReach = puckSpeed < 4.2 && puck.y < centerY - puckRadius * 0.25;
    const attackRangeBonus = tactics.attackRangeBonus || 0;
    const movingTowardAi = puck.vy < -0.35;
    const puckInAiHalf = puck.y < centerY + puckRadius;
    const hardPressureWindow = isHard && puck.y < centerY + 150;
    const attacking = isHard
      ? (puckInAiHalf || hardPressureWindow || stalledPuckInReach)
      : ((puck.y < centerY + 90 + attackRangeBonus && puck.vy < 16) || stalledPuckInReach);

    const defendY = isHard
      ? Math.max(TOP_BRICK_Y + BRICK_WALL_H + getPaddleRadius(ai) + 26, H * 0.205)
      : H * (tactics.defendYRatio ?? 0.22);
    const minAttackY = TOP_BRICK_Y + BRICK_WALL_H + getPaddleRadius(ai) + 12;
    const maxAttackY = centerY - getPaddleRadius(ai) - 12;
    const strikeY = puck.y - getPaddleRadius(ai) - puckRadius + 5;
    const rawAttackY = clamp(strikeY, minAttackY, maxAttackY);
    const attackDepth = isHard ? 1 : clamp(tactics.attackDepth ?? 0.82, 0.55, 1);
    let attackY = defendY + (rawAttackY - defendY) * attackDepth;

    // 球從玩家半場回攻時，高手 AI 直接壓到中線預判攔截，不再等球進入己方深區。
    if (isHard && movingTowardAi && puck.y >= centerY - 40) {
      attackY = maxAttackY - 2;
    }

    let predictedX;
    if (isHard && movingTowardAi) {
      predictedX = predictPuckXAtY(attackY, 190);
    } else {
      predictedX = stalledPuckInReach ? puck.x : predictPuckX(diff.predict);
    }

    // 高手在真正防守時幾乎不製造人工誤差；進攻時仍保留極少角色手感。
    const threatRatio = isHard && movingTowardAi
      ? clamp((centerY + 120 - puck.y) / (centerY - minAttackY + 120), 0, 1)
      : 0;
    const effectiveError = isHard
      ? diff.error * (movingTowardAi ? (1 - threatRatio) * 0.28 : 0.65)
      : diff.error;
    const error =
      Math.sin(ai.wobble * 1.7) * effectiveError +
      Math.sin(ai.wobble * 0.47) * effectiveError * 0.35;

    const centerBias = isHard
      ? Math.min(0.08, clamp(tactics.centerBias || 0, 0, 0.75))
      : clamp(tactics.centerBias || 0, 0, 0.75);
    const feintScale = isHard && movingTowardAi ? 0.08 : 1;
    const feintX = (tactics.feintX || 0) * feintScale * Math.sin(ai.wobble * (tactics.feintSpeed || 1));
    const mirrorPlayerX = tactics.mirrorPlayerX
      ? (W - player.x - predictedX) * tactics.mirrorPlayerX
      : 0;

    // 進攻時瞄準玩家較難防守的一側；防守時則完全以攔截球路為優先。
    const playerWeakSide = player.x < W / 2 ? 1 : -1;
    const attackCutOffset = isHard && !movingTowardAi && puckInAiHalf ? -playerWeakSide * 18 : 0;
    const tacticalX = ((predictedX + error + feintX + mirrorPlayerX + attackCutOffset) * (1 - centerBias)) + (W / 2) * centerBias;

    const reaction = isHard && movingTowardAi
      ? Math.max(0.34, diff.reaction)
      : diff.reaction;
    const nextTargetX = attacking ? tacticalX : W / 2 + error * 0.35;
    const nextTargetY = attacking ? attackY : defendY;
    ai.targetX += (nextTargetX - ai.targetX) * Math.min(1, reaction * dt);
    ai.targetY += (nextTargetY - ai.targetY) * Math.min(1, reaction * dt);

    if ((effects.ai.neuroReverse || 0) > 0) {
      const halfCenterX = W / 2;
      const halfCenterY = (TOP_BRICK_Y + BRICK_WALL_H + centerY) / 2;
      ai.targetX = clamp(halfCenterX * 2 - ai.targetX, rail + getPaddleRadius(ai), W - rail - getPaddleRadius(ai));
      ai.targetY = clamp(halfCenterY * 2 - ai.targetY, TOP_BRICK_Y + BRICK_WALL_H + getPaddleRadius(ai) + 12, centerY - getPaddleRadius(ai));
    }

    const dx = ai.targetX - ai.x;
    const dy = ai.targetY - ai.y;
    const distance = Math.hypot(dx, dy);
    const emergencyBlock = isHard && movingTowardAi && puck.y < centerY + 100;
    const speedBoost = emergencyBlock ? 1.34 : (isHard && attacking ? 1.12 : 1);
    const maxStep = diff.aiSpeed * speedBoost * dt;

    const holdDeadzone = isHard ? 0 : Math.max(0, tactics.holdDeadzone || 0);
    if (distance > holdDeadzone) {
      const step = Math.min(distance, maxStep);
      ai.x += (dx / distance) * step;
      ai.y += (dy / distance) * step;
    }

    clampToTable(ai, "top");

    ai.vx = ai.x - ai.px;
    ai.vy = ai.y - ai.py;
    spawnPaddleGhost(ai);
  }

  function applyPuckPowerPhysics(dt) {

    if (effects.player.slowField > 0 && puck.y > centerY && puck.vy > 0) {
      puck.vx *= Math.pow(0.982, dt);
      puck.vy *= Math.pow(0.982, dt);
      puckFx.slowGlowTimer = Math.max(puckFx.slowGlowTimer, 10);
    }

    if (effects.ai.slowField > 0 && puck.y < centerY && puck.vy < 0) {
      puck.vx *= Math.pow(0.982, dt);
      puck.vy *= Math.pow(0.982, dt);
      puckFx.slowGlowTimer = Math.max(puckFx.slowGlowTimer, 10);
    }
  }

  function getShieldLineY(side) {
    return side === "player" ? BOTTOM_BRICK_Y - 30 : TOP_BRICK_Y + BRICK_WALL_H + 30;
  }

  function getReflectorLineY(side) {
    return side === "player" ? BOTTOM_BRICK_Y - 64 : TOP_BRICK_Y + BRICK_WALL_H + 64;
  }

  function checkBarrierCollision(side, y, effect, color, reflectedSpeedBoost = 1.04, barrierType = "shield") {
    if (effect.timer <= 0 || effect.hits <= 0) return false;
    const movingToward = side === "player" ? puck.vy > 0 : puck.vy < 0;
    if (!movingToward) return false;
    if (puck.x < rail + 30 || puck.x > W - rail - 30) return false;

    const crossed = side === "player"
      ? puck.y + puckRadius >= y && puck.y - puckRadius <= y
      : puck.y - puckRadius <= y && puck.y + puckRadius >= y;

    if (!crossed) return false;

    puck.y = side === "player" ? y - puckRadius - 3 : y + puckRadius + 3;
    puck.vy = side === "player" ? -Math.abs(puck.vy) : Math.abs(puck.vy);

    const speed = clamp(Math.hypot(puck.vx, puck.vy) * reflectedSpeedBoost, 9.5, 25.5);
    const angle = Math.atan2(puck.vy, puck.vx);
    puck.vx = Math.cos(angle) * speed;
    puck.vy = Math.sin(angle) * speed;

    effect.hits--;
    if (effect.hits <= 0) effect.timer = 0;
    puckFx.lastHitSide = side;

    state.screenShake = Math.max(state.screenShake, 16);
    state.hitStopTimer = Math.max(state.hitStopTimer, 34);
    spawnParticles(puck.x, y, color, 28, 7);
    spawnSparks(puck.x, y, color, 42, 1.25, 0, side === "player" ? -1 : 1);
    spawnShockwave(puck.x, y, color, 1.45);
    effect.flash = 1;
    spawnFloatingText(puck.x, y + (side === "player" ? -28 : 28), "BLOCK", color);
    if (side === "player") haptic?.("shieldBlock");
    shieldBlockSound?.(side, audioPanAtX?.(puck.x) ?? 0);
    return true;
  }

  function checkShieldCollision() {
    return checkBarrierCollision("player", getShieldLineY("player"), effects.player.shield, player.color, 1.02, "shield")
      || checkBarrierCollision("ai", getShieldLineY("ai"), effects.ai.shield, ai.color, 1.02, "shield");
  }

  function checkReflectorCollision() {
    return false;
  }

  function applyHitPower(side, isAI, hitX, hitY, normalX, normalY) {
    let speedMultiplier = 1;
    const color = getColorBySide(side);

    if (effects[side].speedBoost.timer > 0 && effects[side].speedBoost.hits > 0) {
      effects[side].speedBoost.hits--;
      speedMultiplier *= 1.24;
      puckFx.speedGlowTimer = 32;
      spawnFloatingText(hitX, hitY - 64, "SPEED", POWER_META.speedBall.color);
      if (effects[side].speedBoost.hits <= 0) effects[side].speedBoost.timer = 0;
    }


    if (effects[side].saw > 0) {
      const chaos = (Math.random() - 0.5) * 0.78;
      const speed = Math.hypot(puck.vx, puck.vy) * 1.08;
      const angle = Math.atan2(puck.vy, puck.vx) + chaos;
      puck.vx = Math.cos(angle) * speed;
      puck.vy = Math.sin(angle) * speed;
      puckFx.chaosTimer = 34;
      spawnSparks(hitX, hitY, POWER_META.saw.color, 76, 1.75, normalX, normalY);
      spawnFloatingText(hitX, hitY - 78, "CHAOS", POWER_META.saw.color);
    }


    if (speedMultiplier !== 1) {
      const speed = clamp(Math.hypot(puck.vx, puck.vy) * speedMultiplier, 9, 28);
      const angle = Math.atan2(puck.vy, puck.vx);
      puck.vx = Math.cos(angle) * speed;
      puck.vy = Math.sin(angle) * speed;
      spawnSparks(hitX, hitY, POWER_META.speedBall.color, 42, 1.35, normalX, normalY);
      tone(isAI ? 420 : 760, 0.05, "square", 0.034);
    }

  }

  function collidePaddle(paddle, isAI) {
    const radius = getPaddleRadius(paddle);
    const onlineBridge = window.NeonOnlineGameBridge;
    const remoteGrace = isAI && onlineBridge?.isHostAuthority?.()
      ? Math.max(0, Number(onlineBridge.getRemoteCollisionGrace?.()) || 0)
      : 0;
    const baseMinDist = radius + puckRadius;
    const minDist = baseMinDist + remoteGrace;
    const startX = Number.isFinite(paddle.px) ? paddle.px : paddle.x;
    const startY = Number.isFinite(paddle.py) ? paddle.py : paddle.y;
    const segmentX = paddle.x - startX;
    const segmentY = paddle.y - startY;
    const segmentLengthSq = segmentX * segmentX + segmentY * segmentY;
    const t = segmentLengthSq > 0.001
      ? clamp(((puck.x - startX) * segmentX + (puck.y - startY) * segmentY) / segmentLengthSq, 0, 1)
      : 1;
    const contactX = startX + segmentX * t;
    const contactY = startY + segmentY * t;
    let dx = puck.x - contactX;
    let dy = puck.y - contactY;
    let dist = Math.hypot(dx, dy);

    if (dist >= minDist) return;
    if (dist < 0.001) {
      const fallbackLength = Math.hypot(puck.vx, puck.vy) || 1;
      dx = -puck.vx / fallbackLength;
      dy = -puck.vy / fallbackLength;
      dist = 1;
    }

    const nx = dx / dist;
    const ny = dy / dist;

    puck.x = contactX + nx * baseMinDist;
    puck.y = contactY + ny * baseMinDist;

    const incoming = puck.vx * nx + puck.vy * ny;

    if (incoming < 0) {
      puck.vx -= 2 * incoming * nx;
      puck.vy -= 2 * incoming * ny;
    }

    let boost = isAI
      ? (window.AirHockeyCharacterAI?.getStrikeMultiplier(
          getCharacterId("ai"),
          difficulties[state.difficulty].strike,
          { losing: getAiBattleContext?.().losing }
        ) ?? difficulties[state.difficulty].strike)
      : 1.16;

    // v84: 高手角色即使個性偏保守，擊球輸出仍維持高壓難度的最低門檻。
    if (isAI && state.difficulty === "hard") boost = Math.max(1.3, boost);

    puck.vx += paddle.vx * 0.42 * boost;
    puck.vy += paddle.vy * 0.42 * boost;

    const speed = Math.min(22.5, Math.max(9, Math.hypot(puck.vx, puck.vy) * 1.04));
    const angle = Math.atan2(puck.vy, puck.vx);

    puck.vx = Math.cos(angle) * speed;
    puck.vy = Math.sin(angle) * speed;

    const hitSide = isAI ? "ai" : "player";
    puckFx.lastHitSide = hitSide;
    applyHitPower(hitSide, isAI, puck.x, puck.y, nx, ny);

    if ((effects[hitSide].neuroMisdirect || 0) > 0) {
      const offset = (Math.random() < 0.5 ? -1 : 1) * randomBetween(0.21, 0.35);
      const speedNow = Math.hypot(puck.vx, puck.vy);
      const angleNow = Math.atan2(puck.vy, puck.vx) + offset;
      puck.vx = Math.cos(angleNow) * speedNow;
      puck.vy = Math.sin(angleNow) * speedNow;
      puckFx.chaosTimer = Math.max(puckFx.chaosTimer || 0, 28);
      spawnSparks(puck.x, puck.y, "#7cff3a", 44, 1.15, nx, ny);
      spawnFloatingText(puck.x, puck.y + (isAI ? 58 : -58), "MISINPUT", "#7cff3a");
    }

    if (isAI) forceEndCombo?.("ai-paddle");

    state.rally++;
    state.bestRally = Math.max(state.bestRally, state.rally);
    localStorage.setItem("airHockeyBestRally", String(state.bestRally));

    triggerImpact(
      puck.x,
      puck.y,
      paddle.color,
      Math.min(1.55, speed / 15),
      nx,
      ny,
      "paddle"
    );
    chargeRageFromDefenseSave?.(isAI ? "ai" : "player", puck.x, puck.y);
  }

  function circleRectHitForClone(clone, brick) {
    const nearestX = clamp(clone.x, brick.x, brick.x + brick.w);
    const nearestY = clamp(clone.y, brick.y, brick.y + brick.h);
    let dx = clone.x - nearestX;
    let dy = clone.y - nearestY;
    const radius = clone.radius || puckRadius * 0.78;
    const distanceSq = dx * dx + dy * dy;

    if (distanceSq > radius * radius) return null;

    if (Math.abs(dx) < 0.0001 && Math.abs(dy) < 0.0001) {
      dx = clone.x - (brick.x + brick.w / 2);
      dy = clone.y - (brick.y + brick.h / 2);
      if (Math.abs(dx) > Math.abs(dy)) {
        dy = 0;
        dx = dx >= 0 ? 1 : -1;
      } else {
        dx = 0;
        dy = dy >= 0 ? 1 : -1;
      }
    }

    const dist = Math.hypot(dx, dy) || 1;
    return {
      x: nearestX,
      y: nearestY,
      nx: dx / dist,
      ny: dy / dist,
    };
  }

  function breakBrickByShadowClone(clone, brick, hit) {
    const cx = brick.x + brick.w / 2;
    const cy = brick.y + brick.h / 2;
    const color = clone.color || getCharacterColor?.(clone.side, "secondary") || "#9ffcff";

    brick.alive = false;
    brick.flash = 1;

    // Role 4 rule: clones do not trigger pickups or normal rage chains.
    // v49: clone gets a fixed +2 only when it breaks an enemy brick.
    // Matrix gold still pays only if the opponent breaks it; virus chains keep their own fixed bonus.
    const defenderSide = brick.side === "bottom" ? "player" : "ai";
    if (brick.goldRageOwner) chargeRageFromBrickLoss?.(brick, clone.side, { x: cx, y: cy }, { skipAttackRage: true, skipDefenderRage: true });
    if (brick.virusOwner) triggerVirusBrickBreak?.(brick, { x: cx, y: cy });
    if (clone.side && clone.side !== defenderSide) {
      addRage?.(clone.side, RAGE_CLONE_BRICK_BONUS || 2, cx, cy - 42, "CLONE");
    }

    spawnParticles(cx, cy, color, 22, 6.4);
    spawnSparks(hit?.x ?? cx, hit?.y ?? cy, color, 34, 1.15, hit?.nx ?? 0, hit?.ny ?? (clone.vy > 0 ? 1 : -1));
    spawnShockwave(cx, cy, color, 0.82);
    spawnFloatingText(cx, cy - 24, "CLONE", color);
    cloneHitSound?.(
      clone.soundIndex ?? 0,
      audioPanAtX?.(cx) ?? 0,
      clamp(Math.hypot(clone.vx || 0, clone.vy || 0) / 15, 0.8, 1.35)
    );
    state.screenShake = Math.max(state.screenShake, 12);

    const remainingAfterHit = getRemainingBricks(brick.side);
    if (remainingAfterHit === 0) {
      winRound(brick.side === "top" ? "player" : "ai");
    }
  }

  function updateShadowClones(dt) {
    if (!shadowClones || !shadowClones.length) return;

    for (let i = shadowClones.length - 1; i >= 0; i--) {
      const clone = shadowClones[i];
      clone.life -= dt;
      clone.x += clone.vx * dt;
      clone.y += clone.vy * dt;
      clone.vx *= Math.pow(0.999, dt);
      clone.vy *= Math.pow(0.999, dt);

      const r = clone.radius || puckRadius * 0.78;
      if (clone.x < rail + r) {
        clone.x = rail + r;
        clone.vx = Math.abs(clone.vx);
        spawnSparks(clone.x, clone.y, clone.color, 10, 0.55, 1, 0);
      }
      if (clone.x > W - rail - r) {
        clone.x = W - rail - r;
        clone.vx = -Math.abs(clone.vx);
        spawnSparks(clone.x, clone.y, clone.color, 10, 0.55, -1, 0);
      }

      const candidates = clone.vy < 0 ? topBricks.concat(bottomBricks) : bottomBricks.concat(topBricks);
      let consumed = false;
      for (const brick of candidates) {
        if (!brick.alive) continue;
        const hit = circleRectHitForClone(clone, brick);
        if (!hit) continue;
        breakBrickByShadowClone(clone, brick, hit);
        shadowClones.splice(i, 1);
        consumed = true;
        break;
      }
      if (consumed) continue;

      if (clone.life <= 0 || clone.y < rail - 80 || clone.y > H - rail + 80) {
        spawnParticles(clone.x, clone.y, clone.color, 12, 4);
        shadowClones.splice(i, 1);
      }
    }
  }

  function updatePuck(dt) {
    const puckSpeed = Math.hypot(puck.vx, puck.vy);

    applyPuckPowerPhysics(dt);

    trail.push({
      x: puck.x,
      y: puck.y,
      speed: puckSpeed,
      life: 24 + Math.min(18, puckSpeed * 0.9),
      maxLife: 24 + Math.min(18, puckSpeed * 0.9),
    });

    const maxTrail = (lowPowerMode ? 18 : 34) + Math.round(Math.min(lowPowerMode ? 8 : 18, puckSpeed));
    while (trail.length > maxTrail) trail.shift();

    puck.x += puck.vx * dt;
    puck.y += puck.vy * dt;

    puck.vx *= 0.9985;
    puck.vy *= 0.9985;

    const blockedByBarrier = checkShieldCollision() || checkReflectorCollision();
    if (!blockedByBarrier) checkBrickWallCollision();

    if (puck.x < rail + puckRadius) {
      puck.x = rail + puckRadius;
      puck.vx = Math.abs(puck.vx);
      triggerImpact(puck.x, puck.y, "#ffffff", Math.min(1.2, Math.hypot(puck.vx, puck.vy) / 15), 1, 0, "rail");
    }

    if (puck.x > W - rail - puckRadius) {
      puck.x = W - rail - puckRadius;
      puck.vx = -Math.abs(puck.vx);
      triggerImpact(puck.x, puck.y, "#ffffff", Math.min(1.2, Math.hypot(puck.vx, puck.vy) / 15), -1, 0, "rail");
    }

    if (puck.y < rail + puckRadius) {
      puck.y = rail + puckRadius;
      puck.vy = Math.abs(puck.vy);
      chargeRageFromGoalHit?.("ai", puck.x, puck.y);
      const topKind = Math.abs(puck.x - W / 2) <= goalWidth / 2 + puckRadius ? "gate" : "rail";
      triggerImpact(puck.x, puck.y, "#ff476a", Math.min(1.25, Math.hypot(puck.vx, puck.vy) / 15), 0, 1, topKind);
    }

    if (puck.y > H - rail - puckRadius) {
      puck.y = H - rail - puckRadius;
      puck.vy = -Math.abs(puck.vy);
      chargeRageFromGoalHit?.("player", puck.x, puck.y);
      const bottomKind = Math.abs(puck.x - W / 2) <= goalWidth / 2 + puckRadius ? "gate" : "rail";
      triggerImpact(puck.x, puck.y, "#38e8ff", Math.min(1.25, Math.hypot(puck.vx, puck.vy) / 15), 0, -1, bottomKind);
    }

    if (puck.y < -puckRadius) winRound("player");
    if (puck.y > H + puckRadius) winRound("ai");

    collidePaddle(player, false);
    collidePaddle(ai, true);
    updateShadowClones(dt);
  }

  function winRound(side) {
    if (state.gameState === GAME_STATE.GAME_OVER) return;

    state.scores[side]++;

    const isPlayer = side === "player";
    const isMatchWin = state.scores[side] >= getTargetScore();
    state.goalText = isMatchWin
      ? (isPlayer ? "玩家贏得 BO3！" : "AI 贏得 BO3！")
      : (isPlayer ? "玩家取得 1 勝！" : "AI 取得 1 勝！");
    state.goalTimer = isMatchWin ? 125 : 95;
    forceEndCombo?.("goal");
    triggerGoalEffect(isPlayer, isMatchWin);
    haptic?.("goal", { force: true });

    if (isMatchWin) {
      // Preserve value/support.used for the result screen, but cancel active/queued casts.
      resetRoundTransientState?.();
      const challengeHandled = G.handleChallengeMatchWin?.(side) === true;
      if (!challengeHandled) {
        state.matchWinnerSide = side;
        setGameState(state, GAME_STATE.GAME_OVER);
        window.AirHockeyMusic?.endMatch?.();
        showBanner(state, isPlayer ? "玩家贏得 BO3！" : "AI 贏得 BO3！", 2600);
      }
    } else {
      setGameState(state, GAME_STATE.READY);
      showBanner(state, isPlayer ? "玩家取得 1 勝，下一局" : "AI 取得 1 勝，下一局", 1600);
      resetHapticRoundFlags?.();
      resetCombo?.("new-round");
      resetCharacterRoundFlags?.();
      applyCharacterColors?.();
      resetBrickWalls();
      pickups.length = 0;
      powerBursts.length = 0;
      floatingTexts.length = 0;
      if (shadowClones) shadowClones.length = 0;
      resetRageMeters?.(true);
      effects = { player: createSideEffects(), ai: createSideEffects() };
      puckFx.cloakTimer = 0;
      puckFx.cloakOwner = null;
      puckFx.scatterGlowTimer = 0;
      puckFx.lastHitSide = null;
      resetPuck(isPlayer ? 1 : -1);
      window.NeonOnlineGameBridge?.scheduleRoundRestart?.(side);
    }

    updateUI(state, puck);
  }

    Object.assign(G, {
      circleRectHit,
      reflectPuckFromBrick,
      triggerBrickBreak,
      checkBrickWallCollision,
      applyScatterShot,
      clampToTable,
      movePlayer,
      predictPuckX,
      moveAI,
      applyPuckPowerPhysics,
      getShieldLineY,
      getReflectorLineY,
      checkBarrierCollision,
      checkShieldCollision,
      checkReflectorCollision,
      applyHitPower,
      collidePaddle,
      circleRectHitForClone,
      breakBrickByShadowClone,
      updateShadowClones,
      updatePuck,
      winRound
    });
  }
})();


/* ===== main.js ===== */
(() => {
  const G = window.AirHockeyGame;
  with (G) {
  let activeCharacterPickSide = "player";
  let activeCharacterPickTarget = "main";
  const stageFocusState = { player: "main", ai: "main" };
  const playerSupportPickSlot = document.getElementById("playerSupportPickSlot");
  const aiSupportPickSlot = document.getElementById("aiSupportPickSlot");
  const playerSupportOrb = document.getElementById("playerSupportOrb");
  const aiSupportOrb = document.getElementById("aiSupportOrb");
  const playerSupportName = document.getElementById("playerSupportName");
  const aiSupportName = document.getElementById("aiSupportName");
  const playerSupportRole = document.getElementById("playerSupportRole");
  const aiSupportRole = document.getElementById("aiSupportRole");
  const mobilePlayerSupportPickButton = document.getElementById("mobilePlayerSupportPickButton");
  const mobileAiSupportPickButton = document.getElementById("mobileAiSupportPickButton");
  const mobilePlayerSupportOrb = document.getElementById("mobilePlayerSupportOrb");
  const mobileAiSupportOrb = document.getElementById("mobileAiSupportOrb");
  const mobilePlayerSupportName = document.getElementById("mobilePlayerSupportName");
  const mobileAiSupportName = document.getElementById("mobileAiSupportName");
  const mobilePlayerSupportRole = document.getElementById("mobilePlayerSupportRole");
  const mobileAiSupportRole = document.getElementById("mobileAiSupportRole");
  const playerDepthStage = document.getElementById("playerDepthStage");
  const aiDepthStage = document.getElementById("aiDepthStage");
  const mobilePlayerDepthStage = document.getElementById("mobilePlayerDepthStage");
  const mobileAiDepthStage = document.getElementById("mobileAiDepthStage");
  const desktopCharacterSelectTitle = document.getElementById("desktopCharacterSelectTitle");
  const desktopCharacterSelectSubtitle = document.getElementById("desktopCharacterSelectSubtitle");
  const mobileCharacterSelectTitle = document.getElementById("mobileCharacterSelectTitle");
  const mobileCharacterSelectSubtitle = document.getElementById("mobileCharacterSelectSubtitle");
  const onlineCharacterStatusPanels = [...document.querySelectorAll("[data-online-character-status]")];

  const ONLINE_SELECTOR_COPY = Object.freeze({
    desktopTitle: "選擇玩家與 AI 對手",
    desktopSubtitle: "先點前景或右下後景卡切換目前指定槽位；MAIN 與 SUP 以前景／後景的對角層次呈現，AI SUP 僅能重抽，不能手動選人。",
    mobileTitle: "選擇玩家與 AI 對手",
    mobileSubtitle: "先點前景或右下後景卡切換目前指定槽位；MAIN 與 SUP 會以左上／右下對角卡片交換前後位置。",
  });

  const onlineLobbyMode = {
    active: false,
    role: null,
    roomCode: null,
    localReady: false,
    remoteReady: false,
    hostConnected: false,
    guestConnected: false,
    musicTrack: "fire",
    suppressPublish: false,
  };

  // v93.6.3: motion snapshots and PLAYER 2 input run at ~45 Hz.
  // Brick walls remain ~15 Hz because they change less often and carry a larger payload.
  const ONLINE_SNAPSHOT_INTERVAL_MS = 22;
  const ONLINE_BRICK_SNAPSHOT_INTERVAL_MS = 66;
  const ONLINE_INPUT_INTERVAL_MS = 22;
  const ONLINE_ROUND_RESTART_DELAY_MS = 1500;
  const ONLINE_SNAPSHOT_STALE_MS = 1800;
  const ONLINE_REMOTE_INPUT_STALE_MS = 1400;
  const onlineBattleMode = {
    active: false,
    role: null,
    matchId: null,
    status: "idle",
    musicTrack: "fire",
    startDeadline: 0,
    started: false,
    localStartedAt: 0,
    remoteInput: { x: W / 2, y: H * 0.78, vx: 0, vy: 0, active: false, contact: false, seq: 0, sentAt: 0, receivedAt: 0, lagMs: 0, contactUntil: 0 },
    snapshotTarget: null,
    lastSnapshotSeq: 0,
    lastSnapshotAt: 0,
    lastSnapshotSentAt: 0,
    lastBrickSnapshotSentAt: 0,
    lastInputSentAt: 0,
    inputSeq: 0,
    lastInputSample: { x: W / 2, y: H * 0.78, at: 0 },
    snapshotSeq: 0,
    roundRestartAt: 0,
    roundWinnerSide: null,
    finishSent: false,
    pausedByNetwork: false,
    peerConnected: true,
    latencyMs: 0,
  };

  const onlineRuntimeStatus = document.getElementById("onlineBattleRuntimeStatus");
  const onlineRuntimeStatusText = document.getElementById("onlineBattleRuntimeStatusText");
  const playerScoreLabel = document.querySelector(".score-pill.player > span");
  const aiScoreLabel = document.querySelector(".score-pill.ai > span");

  function isOnlineBattleActive() {
    return Boolean(onlineBattleMode.active);
  }

  function isOnlineHostAuthority() {
    return Boolean(onlineBattleMode.active && onlineBattleMode.role === "host");
  }

  function isOnlineGuestReplica() {
    return Boolean(onlineBattleMode.active && onlineBattleMode.role === "guest");
  }

  function oppositeSide(side) {
    return side === "player" ? "ai" : side === "ai" ? "player" : side;
  }

  function oppositeRole(role) {
    return role === "host" ? "guest" : "host";
  }

  function safeClone(value, fallback = null) {
    try { return JSON.parse(JSON.stringify(value)); } catch (_) { return fallback; }
  }

  function setOnlineRuntimeStatus(message, stateName = "connected") {
    if (!onlineRuntimeStatus) return;
    onlineRuntimeStatus.hidden = !isOnlineBattleActive();
    onlineRuntimeStatus.dataset.state = stateName;
    if (onlineRuntimeStatusText) onlineRuntimeStatusText.textContent = String(message || "ONLINE");
  }

  function syncOnlineScoreLabels(active = isOnlineBattleActive()) {
    if (playerScoreLabel) playerScoreLabel.textContent = active ? "你" : "玩家";
    if (aiScoreLabel) aiScoreLabel.textContent = active ? "對手" : "AI";
  }

  function syncOnlineMusicPolicy() {
    if (!isOnlineLobbyActive()) {
      window.AirHockeyMusic?.setOnlineSelectionLock?.(false, "");
      return;
    }
    const isGuest = onlineLobbyMode.role === "guest";
    const locked = isGuest || onlineLobbyMode.localReady || isOnlineBattleActive();
    const title = window.AirHockeyMusic?.TRACKS?.[onlineLobbyMode.musicTrack]?.title || "房主歌曲";
    const message = isGuest
      ? `房主選曲：${title}`
      : (isOnlineBattleActive() ? `對戰歌曲：${title}` : "取消準備後才能更換歌曲");
    window.AirHockeyMusic?.setOnlineSelectionLock?.(locked, message);
  }

  function normalizeOnlineTrack(trackId, fallback = "fire") {
    return window.AirHockeyMusic?.TRACKS?.[trackId] ? trackId : fallback;
  }

  function applyOnlineMusicTrack(trackId) {
    const normalized = normalizeOnlineTrack(trackId, getCharacterId?.("player") || "fire");
    onlineLobbyMode.musicTrack = normalized;
    onlineBattleMode.musicTrack = normalized;
    window.AirHockeyMusic?.applyOnlineTrack?.(normalized);
    syncOnlineMusicPolicy();
    return normalized;
  }

  function onlineBrickState(brick) {
    return {
      row: brick.row,
      col: brick.col,
      alive: Boolean(brick.alive),
      powerType: brick.powerType || null,
      specialType: brick.specialType || null,
      virusOwner: brick.virusOwner || null,
      virusTimer: Number(brick.virusTimer) || 0,
      goldRageOwner: brick.goldRageOwner || null,
      goldEdge: Boolean(brick.goldEdge),
      flash: Number(brick.flash) || 0,
      restoreFlash: Number(brick.restoreFlash) || 0,
    };
  }

  function onlineRageState(meter) {
    return {
      value: Number(meter?.value) || 0,
      ready: Boolean(meter?.ready),
      goalHitCooldown: Number(meter?.goalHitCooldown) || 0,
      defenseSaveCooldown: Number(meter?.defenseSaveCooldown) || 0,
      fireTimer: Number(meter?.fireTimer) || 0,
      castTimer: Number(meter?.castTimer) || 0,
      castResolveTimer: Number(meter?.castResolveTimer) || 0,
      pulse: Number(meter?.pulse) || 0,
      readyJoltTimer: Number(meter?.readyJoltTimer) || 0,
      casting: Boolean(meter?.casting),
      blastStarted: Boolean(meter?.blastStarted),
      activeCast: meter?.activeCast ? { ...meter.activeCast } : null,
      queuedCast: meter?.queuedCast ? { ...meter.queuedCast } : null,
      queuedResolveTimer: Number(meter?.queuedResolveTimer) || 0,
      chainCount: Number(meter?.chainCount) || 0,
    };
  }

  function buildOnlineSnapshot({ includeBricks = true } = {}) {
    const snapshot = {
      version: 2,
      kind: includeBricks ? "full" : "motion",
      seq: ++onlineBattleMode.snapshotSeq,
      sentAt: Date.now(),
      state: {
        gameState: state.gameState,
        scores: { ...state.scores },
        rally: state.rally,
        bestRally: state.bestRally,
        goalText: state.goalText || "",
        goalTimer: Number(state.goalTimer) || 0,
        matchWinnerSide: state.matchWinnerSide || null,
        hitStopTimer: Number(state.hitStopTimer) || 0,
        screenShake: Number(state.screenShake) || 0,
        flashAlpha: Number(state.flashAlpha) || 0,
      },
      player: { x: player.x, y: player.y, vx: player.vx, vy: player.vy },
      ai: { x: ai.x, y: ai.y, vx: ai.vx, vy: ai.vy },
      puck: { x: puck.x, y: puck.y, vx: puck.vx, vy: puck.vy },
      effects: safeClone(effects, { player: createSideEffects(), ai: createSideEffects() }),
      puckFx: safeClone(puckFx, {}),
      rage: {
        player: onlineRageState(G.rage?.player),
        ai: onlineRageState(G.rage?.ai),
      },
      supportUsed: {
        player: Boolean(window.AirHockeySupportSystem?.isUsed?.("player")),
        ai: Boolean(window.AirHockeySupportSystem?.isUsed?.("ai")),
      },
      pickups: safeClone(pickups, []),
      powerBursts: safeClone(powerBursts, []),
      floatingTexts: safeClone(floatingTexts, []),
      rageBeams: safeClone(G.rageBeams, []),
      shadowClones: safeClone(shadowClones, []),
      ultTelegraphs: safeClone(G.ultTelegraphs, []),
      ultimateFreezeState: safeClone(G.ultimateFreezeState, null),
    };

    if (includeBricks) {
      snapshot.bricks = {
        top: topBricks.map(onlineBrickState),
        bottom: bottomBricks.map(onlineBrickState),
      };
    }

    return snapshot;
  }

  function mirrorOnlinePoint(item) {
    if (!item || typeof item !== "object") return item;
    const next = { ...item };
    const xKeys = ["x", "x1", "x2", "originX", "targetX"];
    const yKeys = ["y", "y1", "y2", "originY", "targetY", "baseY"];
    for (const key of xKeys) if (Number.isFinite(next[key])) next[key] = W - next[key];
    for (const key of yKeys) if (Number.isFinite(next[key])) next[key] = H - next[key];
    for (const key of ["vx", "normalX"]) if (Number.isFinite(next[key])) next[key] *= -1;
    for (const key of ["vy", "normalY", "dir"]) if (Number.isFinite(next[key])) next[key] *= -1;
    if (next.side) next.side = oppositeSide(next.side);
    if (next.owner) next.owner = oppositeSide(next.owner);
    if (next.cloakOwner) next.cloakOwner = oppositeSide(next.cloakOwner);
    if (next.lastHitSide) next.lastHitSide = oppositeSide(next.lastHitSide);
    if (next.virusOwner) next.virusOwner = oppositeSide(next.virusOwner);
    if (next.goldRageOwner) next.goldRageOwner = oppositeSide(next.goldRageOwner);
    if (next.brickSide === "top") next.brickSide = "bottom";
    else if (next.brickSide === "bottom") next.brickSide = "top";
    return next;
  }

  function mirrorOnlineBrickList(list) {
    return (Array.isArray(list) ? list : []).map((item) => ({
      ...item,
      col: Math.max(0, BRICK_COLS - 1 - (Number(item.col) || 0)),
      virusOwner: oppositeSide(item.virusOwner),
      goldRageOwner: oppositeSide(item.goldRageOwner),
    }));
  }

  function translateOnlineGoalText(text) {
    return String(text || "")
      .replaceAll("玩家", "__HOST_PLAYER__")
      .replaceAll("AI", "玩家")
      .replaceAll("__HOST_PLAYER__", "對手");
  }

  function toGuestLocalSnapshot(snapshot) {
    const source = snapshot || {};
    return {
      ...source,
      state: {
        ...(source.state || {}),
        scores: {
          player: Number(source.state?.scores?.ai) || 0,
          ai: Number(source.state?.scores?.player) || 0,
        },
        matchWinnerSide: oppositeSide(source.state?.matchWinnerSide),
        goalText: translateOnlineGoalText(source.state?.goalText),
      },
      player: mirrorOnlinePoint(source.ai),
      ai: mirrorOnlinePoint(source.player),
      puck: mirrorOnlinePoint(source.puck),
      bricks: {
        top: mirrorOnlineBrickList(source.bricks?.bottom),
        bottom: mirrorOnlineBrickList(source.bricks?.top),
      },
      effects: {
        player: safeClone(source.effects?.ai, createSideEffects()),
        ai: safeClone(source.effects?.player, createSideEffects()),
      },
      puckFx: mirrorOnlinePoint(source.puckFx || {}),
      rage: {
        player: safeClone(source.rage?.ai, onlineRageState(null)),
        ai: safeClone(source.rage?.player, onlineRageState(null)),
      },
      supportUsed: {
        player: Boolean(source.supportUsed?.ai),
        ai: Boolean(source.supportUsed?.player),
      },
      pickups: (source.pickups || []).map(mirrorOnlinePoint),
      powerBursts: (source.powerBursts || []).map(mirrorOnlinePoint),
      floatingTexts: (source.floatingTexts || []).map(mirrorOnlinePoint),
      rageBeams: (source.rageBeams || []).map(mirrorOnlinePoint),
      shadowClones: (source.shadowClones || []).map(mirrorOnlinePoint),
      ultTelegraphs: (source.ultTelegraphs || []).map(mirrorOnlinePoint),
      ultimateFreezeState: mirrorOnlinePoint(source.ultimateFreezeState || {}),
    };
  }

  function replaceOnlineArray(target, values) {
    if (!Array.isArray(target)) return;
    target.length = 0;
    if (Array.isArray(values)) target.push(...values.map((item) => ({ ...item })));
  }

  function applyOnlineBrickState(targetList, sourceList, playFx = false) {
    const byKey = new Map((sourceList || []).map((item) => [`${item.row}:${item.col}`, item]));
    let effectBudget = 3;
    for (const brick of targetList) {
      const source = byKey.get(`${brick.row}:${brick.col}`);
      if (!source) continue;
      const wasAlive = Boolean(brick.alive);
      Object.assign(brick, source);
      if (playFx && wasAlive && !brick.alive && effectBudget > 0) {
        effectBudget -= 1;
        const cx = brick.x + brick.w / 2;
        const cy = brick.y + brick.h / 2;
        spawnParticles?.(cx, cy, brick.color || "#ffffff", 12, 4.6);
        spawnSparks?.(cx, cy, brick.color || "#ffffff", 16, 0.78, 0, brick.side === "top" ? 1 : -1);
        brickBreakSound?.(0.9, brick.powerType ? "power" : "normal", audioPanAtX?.(cx) ?? 0);
      }
    }
  }

  function applyOnlineSnapshot(snapshot) {
    if (!isOnlineGuestReplica() || !snapshot || snapshot.seq <= onlineBattleMode.lastSnapshotSeq) return false;
    const local = toGuestLocalSnapshot(snapshot);
    const first = !onlineBattleMode.snapshotTarget;
    onlineBattleMode.lastSnapshotSeq = Number(local.seq) || onlineBattleMode.lastSnapshotSeq + 1;
    onlineBattleMode.lastSnapshotAt = performance.now();
    onlineBattleMode.snapshotTarget = {
      player: { ...local.player },
      ai: { ...local.ai },
      puck: { ...local.puck },
      receivedAt: performance.now(),
    };

    if (first) {
      Object.assign(player, local.player || {});
      Object.assign(ai, local.ai || {});
      Object.assign(puck, local.puck || {});
    }

    const previousScores = { ...state.scores };
    const nextState = local.state || {};
    state.scores = { ...nextState.scores };
    state.rally = Number(nextState.rally) || 0;
    state.bestRally = Math.max(state.bestRally || 0, Number(nextState.bestRally) || 0);
    state.goalText = nextState.goalText || "";
    state.goalTimer = Number(nextState.goalTimer) || 0;
    state.matchWinnerSide = nextState.matchWinnerSide || null;
    state.hitStopTimer = Math.max(state.hitStopTimer || 0, Number(nextState.hitStopTimer) || 0);
    state.screenShake = Math.max(state.screenShake || 0, Number(nextState.screenShake) || 0);
    state.flashAlpha = Math.max(state.flashAlpha || 0, Number(nextState.flashAlpha) || 0);

    const nextGameState = nextState.gameState || GAME_STATE.READY;
    if (state.gameState !== nextGameState) {
      setGameState(state, nextGameState);
      if (nextGameState === GAME_STATE.GAME_OVER) window.AirHockeyMusic?.endMatch?.();
    }

    const playerScored = state.scores.player > previousScores.player;
    const opponentScored = state.scores.ai > previousScores.ai;
    if (playerScored || opponentScored) {
      triggerGoalEffect?.(playerScored, nextGameState === GAME_STATE.GAME_OVER);
      showBanner(state, playerScored ? "你取得 1 勝！" : "對手取得 1 勝！", 1250);
    }

    applyOnlineBrickState(topBricks, local.bricks?.top, !first);
    applyOnlineBrickState(bottomBricks, local.bricks?.bottom, !first);
    G.effects = safeClone(local.effects, { player: createSideEffects(), ai: createSideEffects() });
    Object.assign(puckFx, local.puckFx || {});
    Object.assign(G.rage.player, local.rage?.player || {});
    Object.assign(G.rage.ai, local.rage?.ai || {});
    if (window.AirHockeySupportSystem?.state) {
      window.AirHockeySupportSystem.state.player.used = Boolean(local.supportUsed?.player);
      window.AirHockeySupportSystem.state.ai.used = Boolean(local.supportUsed?.ai);
    }
    replaceOnlineArray(pickups, local.pickups);
    replaceOnlineArray(powerBursts, local.powerBursts);
    replaceOnlineArray(floatingTexts, local.floatingTexts);
    replaceOnlineArray(G.rageBeams, local.rageBeams);
    replaceOnlineArray(shadowClones, local.shadowClones);
    replaceOnlineArray(G.ultTelegraphs, local.ultTelegraphs);
    G.ultimateFreezeState = { ...(local.ultimateFreezeState || {}) };
    syncRageButton?.();
    updateUI(state, puck);
    const latencySuffix = onlineBattleMode.latencyMs > 0 ? `｜${onlineBattleMode.latencyMs} ms` : "";
    setOnlineRuntimeStatus(`PLAYER 2｜SYNC ${Math.round(1000 / ONLINE_SNAPSHOT_INTERVAL_MS)} Hz${latencySuffix}`, "connected");
    return true;
  }

  function updateOnlineGuestInterpolation(dt) {
    const target = onlineBattleMode.snapshotTarget;
    if (!target) return;
    const age = Math.max(0, performance.now() - target.receivedAt);
    // v93.6.3: 45 Hz stream uses a shorter lead and faster visual convergence.
    const frameLead = Math.min(2.2, age / 16.67);
    const puckTargetX = (target.puck?.x || W / 2) + (target.puck?.vx || 0) * frameLead;
    const puckTargetY = (target.puck?.y || centerY) + (target.puck?.vy || 0) * frameLead;
    const remoteEase = Math.min(1, 0.56 * dt);
    const puckEase = Math.min(1, 0.72 * dt);
    const correctionEase = Math.min(0.42, 0.14 * dt);

    if (target.ai) {
      ai.x += (target.ai.x - ai.x) * remoteEase;
      ai.y += (target.ai.y - ai.y) * remoteEase;
      ai.vx = target.ai.vx || 0;
      ai.vy = target.ai.vy || 0;
    }
    if (target.player) {
      const distance = Math.hypot(target.player.x - player.x, target.player.y - player.y);
      const localControlActive = Boolean(pointer.active || window.AirHockeyMobileControls?.getAxis?.()?.active);
      // PLAYER 2 keeps immediate local control. The delayed host echo only performs
      // gentle reconciliation, unless the two positions have clearly diverged.
      const ease = localControlActive
        ? (distance > 190 ? Math.min(0.22, 0.07 * dt) : Math.min(0.035, 0.012 * dt))
        : (distance > 110 ? Math.min(0.42, 0.16 * dt) : correctionEase);
      player.x += (target.player.x - player.x) * ease;
      player.y += (target.player.y - player.y) * ease;
    }
    puck.x += (puckTargetX - puck.x) * puckEase;
    puck.y += (puckTargetY - puck.y) * puckEase;
    puck.vx = target.puck?.vx || 0;
    puck.vy = target.puck?.vy || 0;
    clampToTable(player, "bottom");
    clampToTable(ai, "top");
  }

  function getOnlineRemoteCollisionGrace() {
    if (!isOnlineHostAuthority()) return 0;
    const input = onlineBattleMode.remoteInput || {};
    const lag = Math.max(0, Math.min(220, Number(input.lagMs) || onlineBattleMode.latencyMs * 0.5 || 0));
    const speed = Math.min(36, Math.hypot(Number(input.vx) || 0, Number(input.vy) || 0));
    const contactBoost = performance.now() < (input.contactUntil || 0) ? 10 : 0;
    return clamp(7 + lag * 0.055 + speed * 0.22 + contactBoost, 7, 28);
  }

  function moveOnlineRemotePaddle(dt) {
    ai.px = ai.x;
    ai.py = ai.y;
    const input = onlineBattleMode.remoteInput;
    const now = performance.now();
    const stale = now - (input.receivedAt || 0) > ONLINE_REMOTE_INPUT_STALE_MS;
    const transitMs = Math.max(0, Math.min(150, Number(input.lagMs) || 0));
    const localAgeMs = Math.max(0, Math.min(80, now - (input.receivedAt || now)));
    const leadFrames = Math.min(7.5, (transitMs * 0.72 + localAgeMs + ONLINE_INPUT_INTERVAL_MS) / 16.67);
    const predictedGuestX = stale ? (W - ai.x) : input.x + (Number(input.vx) || 0) * leadFrames;
    const predictedGuestY = stale ? (H - ai.y) : input.y + (Number(input.vy) || 0) * leadFrames;
    const guestX = clamp(predictedGuestX, rail + paddleRadius, W - rail - paddleRadius);
    const guestY = clamp(predictedGuestY, centerY + paddleRadius, BOTTOM_BRICK_Y - paddleRadius - 12);
    const targetX = W - guestX;
    const targetY = H - guestY;
    const dx = targetX - ai.x;
    const dy = targetY - ai.y;
    const distance = Math.hypot(dx, dy);
    const maxStep = (input.contact ? 38 : 31) * dt;
    if (distance > 0.01) {
      const step = Math.min(distance, maxStep);
      ai.x += (dx / distance) * step;
      ai.y += (dy / distance) * step;
    }
    clampToTable(ai, "top");
    ai.vx = ai.x - ai.px;
    ai.vy = ai.y - ai.py;
    spawnPaddleGhost(ai);
  }

  function consumeOnlineCadence(field, now, interval) {
    const last = Number(onlineBattleMode[field]) || 0;
    if (!last) {
      onlineBattleMode[field] = now;
      return true;
    }
    const elapsed = now - last;
    if (elapsed < interval) return false;
    onlineBattleMode[field] = last + interval * Math.max(1, Math.floor(elapsed / interval));
    return true;
  }

  function sendOnlineGuestInput(now) {
    if (!isOnlineGuestReplica() || !onlineBattleMode.started) return;
    if (!consumeOnlineCadence("lastInputSentAt", now, ONLINE_INPUT_INTERVAL_MS)) return;
    const sample = onlineBattleMode.lastInputSample || { x: player.x, y: player.y, at: now };
    const sampleElapsedFrames = Math.max(0.45, (now - (sample.at || now - 16.67)) / 16.67);
    const sampledVx = (player.x - sample.x) / sampleElapsedFrames;
    const sampledVy = (player.y - sample.y) / sampleElapsedFrames;
    const vx = clamp((Number(player.vx) || 0) * 0.72 + sampledVx * 0.28, -42, 42);
    const vy = clamp((Number(player.vy) || 0) * 0.72 + sampledVy * 0.28, -42, 42);
    const contactDistance = getPaddleRadius(player) + puckRadius + 22;
    const contact = state.gameState === GAME_STATE.PLAYING && puck.y >= centerY - 40 && Math.hypot(puck.x - player.x, puck.y - player.y) <= contactDistance;
    onlineBattleMode.lastInputSample = { x: player.x, y: player.y, at: now };
    window.NeonOnlineBattleUI?.sendInput?.({
      x: player.x,
      y: player.y,
      vx,
      vy,
      contact,
      active: Boolean(pointer.active || window.AirHockeyMobileControls?.getAxis?.()?.active),
      seq: ++onlineBattleMode.inputSeq,
      sentAt: Date.now(),
    });
  }

  function scheduleOnlineRoundRestart(winnerSide = "player") {
    if (!isOnlineHostAuthority() || !onlineBattleMode.started) return false;
    onlineBattleMode.roundWinnerSide = winnerSide === "ai" ? "ai" : "player";
    onlineBattleMode.roundRestartAt = performance.now() + ONLINE_ROUND_RESTART_DELAY_MS;
    onlineBattleMode.status = "round-break";
    onlineBattleMode.lastSnapshotSentAt = 0;
    setOnlineRuntimeStatus("下一局準備中", "countdown");
    return true;
  }

  function updateOnlineBattleNetwork(now) {
    if (!isOnlineBattleActive()) return;
    if (isOnlineHostAuthority()) {
      // Online mode blocks the local Start button. Resume a normal BO3 round
      // from the host authority after the score transition instead of staying READY.
      if (
        onlineBattleMode.started &&
        onlineBattleMode.roundRestartAt > 0 &&
        state.gameState === GAME_STATE.READY
      ) {
        if (!onlineBattleMode.peerConnected) {
          onlineBattleMode.roundRestartAt = now + 250;
        } else if (now >= onlineBattleMode.roundRestartAt) {
          onlineBattleMode.roundRestartAt = 0;
          onlineBattleMode.roundWinnerSide = null;
          onlineBattleMode.status = "playing";
          state.goalText = "";
          state.goalTimer = 0;
          state.last = now;
          setGameState(state, GAME_STATE.PLAYING);
          showBanner(state, "下一局開始！", 700);
          setOnlineRuntimeStatus(`PLAYER 1｜HOST${onlineBattleMode.latencyMs ? `｜${onlineBattleMode.latencyMs} ms` : ""}`, "connected");
          onlineBattleMode.lastSnapshotSentAt = 0;
          onlineBattleMode.lastBrickSnapshotSentAt = 0;
        }
      }

      if (onlineBattleMode.started && consumeOnlineCadence("lastSnapshotSentAt", now, ONLINE_SNAPSHOT_INTERVAL_MS)) {
        const includeBricks = consumeOnlineCadence("lastBrickSnapshotSentAt", now, ONLINE_BRICK_SNAPSHOT_INTERVAL_MS);
        window.NeonOnlineBattleUI?.sendSnapshot?.(buildOnlineSnapshot({ includeBricks }));
      }
      if (
        onlineBattleMode.started &&
        state.gameState === GAME_STATE.GAME_OVER &&
        !onlineBattleMode.finishSent
      ) {
        onlineBattleMode.finishSent = true;
        const winnerRole = state.matchWinnerSide === "ai" ? "guest" : "host";
        window.NeonOnlineBattleUI?.finishBattle?.(winnerRole);
      }
    } else {
      sendOnlineGuestInput(now);
      if (onlineBattleMode.started && performance.now() - onlineBattleMode.lastSnapshotAt > ONLINE_SNAPSHOT_STALE_MS) {
        setOnlineRuntimeStatus("同步中斷｜等待房主狀態", "error");
      }
    }
  }

  function startOnlineBattleSimulation() {
    if (!isOnlineBattleActive() || onlineBattleMode.started) return;
    onlineBattleMode.started = true;
    onlineBattleMode.status = "playing";
    onlineBattleMode.localStartedAt = performance.now();
    state.last = performance.now();
    setGameState(state, GAME_STATE.PLAYING);
    showBanner(state, "ONLINE BATTLE！", 900);
    setOnlineRuntimeStatus(`${onlineBattleMode.role === "host" ? "PLAYER 1｜HOST" : "PLAYER 2｜SYNC"}`, "connected");
    if (isOnlineHostAuthority()) {
      window.NeonOnlineBattleUI?.sendSnapshot?.(buildOnlineSnapshot());
    }
  }

  function beginOnlineBattle(payload = {}) {
    const role = payload.role === "guest" ? "guest" : "host";
    const room = payload.room || {};
    const match = payload.match || room.match || {};
    onlineBattleMode.active = true;
    onlineBattleMode.role = role;
    onlineBattleMode.matchId = match.id || null;
    onlineBattleMode.status = "countdown";
    onlineBattleMode.musicTrack = applyOnlineMusicTrack(match.musicTrack || room.lobby?.host?.musicTrack || "fire");
    onlineBattleMode.startDeadline = performance.now() + Math.max(0, Number(payload.delayMs) || 0);
    onlineBattleMode.started = false;
    onlineBattleMode.snapshotTarget = null;
    onlineBattleMode.lastSnapshotSeq = 0;
    onlineBattleMode.lastSnapshotAt = performance.now();
    onlineBattleMode.lastSnapshotSentAt = 0;
    onlineBattleMode.lastBrickSnapshotSentAt = 0;
    onlineBattleMode.lastInputSentAt = 0;
    onlineBattleMode.inputSeq = 0;
    onlineBattleMode.lastInputSample = { x: player.x, y: player.y, at: performance.now() };
    onlineBattleMode.snapshotSeq = 0;
    onlineBattleMode.roundRestartAt = 0;
    onlineBattleMode.roundWinnerSide = null;
    onlineBattleMode.finishSent = false;
    onlineBattleMode.pausedByNetwork = false;
    onlineBattleMode.peerConnected = true;

    if (room.lobby?.[role]?.selection) applyOnlineSelectionToSide("player", room.lobby[role].selection);
    const remoteRole = oppositeRole(role);
    if (room.lobby?.[remoteRole]?.selection) applyOnlineSelectionToSide("ai", room.lobby[remoteRole].selection);

    state.characterLocked = true;
    document.body.classList.remove("character-select-open", "online-character-lobby");
    characterSelectOverlay?.classList.remove("show");
    closePauseOverlay?.();
    resetMatch();
    syncOnlineScoreLabels(true);
    syncOnlineMusicPolicy();
    window.AirHockeyMusic?.startBattleMusic?.(onlineBattleMode.musicTrack);
    setOnlineRuntimeStatus(`${role === "host" ? "PLAYER 1｜HOST" : "PLAYER 2｜SYNC"}｜準備進場`, "countdown");

    const finishCountdown = () => {
      const remaining = onlineBattleMode.startDeadline - performance.now();
      if (remaining > 10) window.setTimeout(startOnlineBattleSimulation, remaining);
      else startOnlineBattleSimulation();
    };
    playVsTransition(finishCountdown);
  }

  function setOnlinePeerConnected(connected) {
    onlineBattleMode.peerConnected = Boolean(connected);
    if (!isOnlineBattleActive() || !onlineBattleMode.started) return;
    if (!connected && state.gameState === GAME_STATE.PLAYING) {
      onlineBattleMode.pausedByNetwork = true;
      setGameState(state, GAME_STATE.PAUSED);
      showBanner(state, "對手斷線｜等待重連", 1600);
      setOnlineRuntimeStatus("對手斷線｜房間保留", "error");
    } else if (connected && onlineBattleMode.pausedByNetwork) {
      onlineBattleMode.pausedByNetwork = false;
      setGameState(state, GAME_STATE.PLAYING);
      showBanner(state, "對手已重連", 900);
      setOnlineRuntimeStatus("連線已恢復", "connected");
    }
  }

  function handleOnlineRemoteInput(input = {}) {
    if (!isOnlineHostAuthority()) return;
    const seq = Number(input.seq) || 0;
    if (seq && seq <= (onlineBattleMode.remoteInput.seq || 0)) return;
    const receivedAt = performance.now();
    const lagMs = input.sentAt ? clamp(Date.now() - Number(input.sentAt), 0, 300) : onlineBattleMode.latencyMs * 0.5;
    onlineBattleMode.remoteInput = {
      x: clamp(Number(input.x) || W / 2, rail + paddleRadius, W - rail - paddleRadius),
      y: clamp(Number(input.y) || H * 0.78, centerY + paddleRadius, BOTTOM_BRICK_Y - paddleRadius - 12),
      vx: clamp(Number(input.vx) || 0, -42, 42),
      vy: clamp(Number(input.vy) || 0, -42, 42),
      active: Boolean(input.active),
      contact: Boolean(input.contact),
      seq,
      sentAt: Number(input.sentAt) || 0,
      receivedAt,
      lagMs,
      contactUntil: Boolean(input.contact) ? receivedAt + 125 : (onlineBattleMode.remoteInput.contactUntil || 0),
    };
  }

  function handleOnlineRemoteSkill(source = "main") {
    if (!isOnlineHostAuthority() || state.gameState !== GAME_STATE.PLAYING) return false;
    return requestUltimateCast?.("ai", source === "support" ? "support" : "main");
  }

  function handleOnlineBattleEvent(event = {}) {
    if (!isOnlineGuestReplica() || event.type !== "ultimate-cast") return;
    const side = oppositeSide(event.side);
    const source = event.source === "support" ? "support" : "main";
    const characterId = event.characterId;
    const meter = G.rage?.[side];
    if (meter && meter.value < RAGE_POINT_COST) meter.value = RAGE_POINT_COST;
    beginUltimateCast?.(side, { source, characterId }, { onlineReplica: true });
  }

  function handleOnlineBattleEnded(payload = {}) {
    if (!isOnlineBattleActive()) return;
    onlineBattleMode.status = "ended";
    onlineBattleMode.roundRestartAt = 0;
    onlineBattleMode.roundWinnerSide = null;
    onlineBattleMode.finishSent = true;
    const winnerRole = payload.match?.winnerRole;
    const localWon = winnerRole === onlineBattleMode.role;
    state.matchWinnerSide = localWon ? "player" : "ai";
    setGameState(state, GAME_STATE.GAME_OVER);
    window.AirHockeyMusic?.endMatch?.();
    showBanner(state, localWon ? "你贏得網路 BO3！" : "對手贏得網路 BO3！", 2400);
    if (gameOverPlayAgainButton) gameOverPlayAgainButton.textContent = "返回選角";
    setOnlineRuntimeStatus(localWon ? "MATCH WIN" : "MATCH LOSS", localWon ? "connected" : "error");
  }

  function returnToOnlineLobby(room = null) {
    onlineBattleMode.active = false;
    onlineBattleMode.status = "idle";
    onlineBattleMode.started = false;
    onlineBattleMode.matchId = null;
    onlineBattleMode.snapshotTarget = null;
    onlineBattleMode.roundRestartAt = 0;
    onlineBattleMode.roundWinnerSide = null;
    onlineBattleMode.finishSent = false;
    syncOnlineScoreLabels(false);
    if (onlineRuntimeStatus) onlineRuntimeStatus.hidden = true;
    if (gameOverPlayAgainButton) gameOverPlayAgainButton.textContent = "再戰一場";
    resetMatch();
    state.characterLocked = false;
    document.body.classList.add("character-select-open");
    characterSelectOverlay?.classList.add("show");
    if (room) applyOnlineRoomState(room);
    onlineLobbyMode.localReady = false;
    onlineLobbyMode.remoteReady = false;
    updateOnlineCharacterLobbyUI();
    window.AirHockeyMusic?.enterCharacterSelect?.();
    syncOnlineMusicPolicy();
    window.NeonResponsiveLayout?.requestFit?.();
  }

  function isOnlineLobbyActive() {
    return Boolean(onlineLobbyMode.active);
  }

  function onlineLocalPlayerNumber() {
    return onlineLobbyMode.role === "guest" ? "PLAYER 2" : "PLAYER 1";
  }

  function onlineRemotePlayerNumber() {
    return onlineLobbyMode.role === "guest" ? "PLAYER 1" : "PLAYER 2";
  }

  function onlineBothConnected() {
    return Boolean(onlineLobbyMode.hostConnected && onlineLobbyMode.guestConnected);
  }

  function getOnlineLocalSelection() {
    const main = getCharacterId?.("player") || "fire";
    const support = window.AirHockeySupportSystem?.ensureChoice?.("player", main)
      || window.AirHockeySupportSystem?.getChoice?.("player")
      || null;
    return { main, support };
  }

  function applyOnlineSelectionToSide(side, selection) {
    if (!selection || typeof selection !== "object") return false;
    const main = typeof selection.main === "string" && CHARACTER_DATA?.[selection.main]
      ? selection.main
      : null;
    if (!main) return false;
    const support = typeof selection.support === "string" && CHARACTER_DATA?.[selection.support]
      ? selection.support
      : null;

    onlineLobbyMode.suppressPublish = true;
    try {
      setCharacter?.(side, main);
      if (support && support !== main) {
        window.AirHockeySupportSystem?.setChoice?.(side, support, main, {
          persist: side === "player",
          resetUsed: true,
        });
      } else {
        window.AirHockeySupportSystem?.ensureChoice?.(side, main);
      }
      applyCharacterColors?.();
      resetMatchResources?.();
      return true;
    } finally {
      onlineLobbyMode.suppressPublish = false;
    }
  }

  function updateOnlineCharacterLobbyUI() {
    const active = isOnlineLobbyActive();
    characterSelectOverlay?.classList.toggle("online-lobby-mode", active);
    characterSelectOverlay?.classList.toggle("online-local-ready", active && onlineLobbyMode.localReady);
    document.body.classList.toggle("online-character-lobby", active);

    onlineCharacterStatusPanels.forEach((panel) => { panel.hidden = !active; });
    if (!active) {
      if (desktopCharacterSelectTitle) desktopCharacterSelectTitle.textContent = ONLINE_SELECTOR_COPY.desktopTitle;
      if (desktopCharacterSelectSubtitle) desktopCharacterSelectSubtitle.textContent = ONLINE_SELECTOR_COPY.desktopSubtitle;
      if (mobileCharacterSelectTitle) mobileCharacterSelectTitle.textContent = ONLINE_SELECTOR_COPY.mobileTitle;
      if (mobileCharacterSelectSubtitle) mobileCharacterSelectSubtitle.textContent = ONLINE_SELECTOR_COPY.mobileSubtitle;
      document.querySelectorAll('[data-online-side-label="local-main"]').forEach((el) => { el.textContent = "玩家 MAIN"; });
      document.querySelectorAll('[data-online-side-label="local-support"]').forEach((el) => { el.textContent = "玩家 SUP"; });
      document.querySelectorAll('[data-online-side-label="remote-main"]').forEach((el) => { el.textContent = "AI MAIN"; });
      document.querySelectorAll('[data-online-side-label="remote-support"]').forEach((el) => { el.textContent = "AI SUP・AUTO"; });
      [aiPickSlot, aiSupportPickSlot, mobileAiPickButton, mobileAiSupportPickButton].forEach((button) => {
        if (button) button.disabled = false;
      });
      [challengeModeButton, mobileChallengeModeButton].forEach((button) => {
        if (button) button.disabled = false;
      });
      syncOnlineMusicPolicy();
      return;
    }

    const localNumber = onlineLocalPlayerNumber();
    const remoteNumber = onlineRemotePlayerNumber();
    const roleTitle = onlineLobbyMode.role === "guest" ? "你是 PLAYER 2" : "你是 PLAYER 1";
    if (desktopCharacterSelectTitle) desktopCharacterSelectTitle.textContent = `網路對戰選角｜${roleTitle}`;
    if (mobileCharacterSelectTitle) mobileCharacterSelectTitle.textContent = `網路對戰選角｜${roleTitle}`;
    if (desktopCharacterSelectSubtitle) desktopCharacterSelectSubtitle.textContent = "你只能調整左側自己的 MAIN 與 SUP；右側角色由對手裝置即時同步。選好後按「準備完成」。";
    if (mobileCharacterSelectSubtitle) mobileCharacterSelectSubtitle.textContent = "只能調整自己的 MAIN 與 SUP；對手角色會即時同步。選好後按「準備完成」。";

    document.querySelectorAll('[data-online-side-label="local-main"]').forEach((el) => { el.textContent = `你 ${localNumber} MAIN`; });
    document.querySelectorAll('[data-online-side-label="local-support"]').forEach((el) => { el.textContent = `你 ${localNumber} SUP`; });
    document.querySelectorAll('[data-online-side-label="remote-main"]').forEach((el) => { el.textContent = `對手 ${remoteNumber} MAIN`; });
    document.querySelectorAll('[data-online-side-label="remote-support"]').forEach((el) => { el.textContent = `對手 ${remoteNumber} SUP`; });

    document.querySelectorAll("[data-online-room-code]").forEach((el) => { el.textContent = onlineLobbyMode.roomCode || "ONLINE"; });
    document.querySelectorAll("[data-online-local-label]").forEach((el) => { el.textContent = `你 ${localNumber}`; });
    document.querySelectorAll("[data-online-remote-label]").forEach((el) => { el.textContent = `對手 ${remoteNumber}`; });
    document.querySelectorAll("[data-online-local-ready]").forEach((el) => { el.textContent = onlineLobbyMode.localReady ? "READY" : "選角中"; });
    document.querySelectorAll("[data-online-remote-ready]").forEach((el) => {
      el.textContent = !onlineBothConnected() ? "未連線" : (onlineLobbyMode.remoteReady ? "READY" : "選角中");
    });
    document.querySelectorAll(".online-character-player.local").forEach((el) => {
      el.classList.toggle("is-ready", onlineLobbyMode.localReady);
      el.classList.toggle("is-offline", false);
    });
    document.querySelectorAll(".online-character-player.remote").forEach((el) => {
      el.classList.toggle("is-ready", onlineLobbyMode.remoteReady);
      el.classList.toggle("is-offline", !onlineBothConnected());
    });

    let message = "等待雙方完成選角。";
    if (!onlineBothConnected()) message = "對手連線中斷；房間仍保留，等待重新連線。";
    else if (onlineLobbyMode.localReady && onlineLobbyMode.remoteReady) message = "雙方準備完成｜房主正在啟動即時對戰。";
    else if (onlineLobbyMode.localReady) message = "你已準備｜等待對手完成選角。再次點擊可取消準備。";
    else if (onlineLobbyMode.remoteReady) message = "對手已準備｜完成你的選角後按下準備。";
    document.querySelectorAll("[data-online-character-message]").forEach((el) => { el.textContent = message; });

    [aiPickSlot, aiSupportPickSlot, mobileAiPickButton, mobileAiSupportPickButton].forEach((button) => {
      if (button) button.disabled = true;
    });
    [challengeModeButton, mobileChallengeModeButton].forEach((button) => {
      if (button) button.disabled = true;
    });

    syncOnlineMusicPolicy();

    const startText = !onlineBothConnected()
      ? "等待對手"
      : (onlineLobbyMode.localReady && onlineLobbyMode.remoteReady)
        ? "雙方已準備"
        : onlineLobbyMode.localReady
          ? "取消準備"
          : "準備完成";
    [characterStartButton, mobileCharacterStartButton].forEach((button) => {
      if (!button) return;
      button.textContent = startText;
      button.disabled = !onlineBothConnected() || (onlineLobbyMode.localReady && onlineLobbyMode.remoteReady);
      button.classList.toggle("is-ready", onlineLobbyMode.localReady && !onlineLobbyMode.remoteReady);
      button.classList.toggle("is-both-ready", onlineLobbyMode.localReady && onlineLobbyMode.remoteReady);
    });

    if (activeSideIndicator) activeSideIndicator.textContent = `目前指定：你 ${localNumber} ${activeCharacterPickTarget === "support" ? "SUP" : "MAIN"}`;
    if (mobileActiveSideLabel) mobileActiveSideLabel.textContent = `目前調整：你 ${localNumber} ${activeCharacterPickTarget === "support" ? "SUP" : "MAIN"}`;
  }

  function notifyOnlineSelectionChanged() {
    if (!isOnlineLobbyActive() || onlineLobbyMode.suppressPublish) return;
    if (onlineLobbyMode.localReady) onlineLobbyMode.localReady = false;
    updateOnlineCharacterLobbyUI();
    window.NeonOnlineBattleUI?.publishLobbySelection?.(getOnlineLocalSelection(), false);
  }

  function enterOnlineCharacterLobby(payload = {}) {
    const role = payload.role === "guest" ? "guest" : "host";
    const room = payload.room || {};
    onlineLobbyMode.active = true;
    onlineLobbyMode.role = role;
    onlineLobbyMode.roomCode = payload.code || room.code || onlineLobbyMode.roomCode;
    onlineLobbyMode.hostConnected = Boolean(room.hostConnected);
    onlineLobbyMode.guestConnected = Boolean(room.guestConnected);
    const localKey = role;
    const remoteKey = role === "host" ? "guest" : "host";
    const localLobby = room.lobby?.[localKey] || {};
    const remoteLobby = room.lobby?.[remoteKey] || {};
    onlineLobbyMode.localReady = Boolean(localLobby.ready);
    onlineLobbyMode.remoteReady = Boolean(remoteLobby.ready);
    applyOnlineMusicTrack(room.lobby?.host?.musicTrack || localLobby.musicTrack || "fire");

    state.challengeMode = false;
    if (state.challenge?.active) clearChallengeRun({ preserveMode: false });
    if (localLobby.selection) applyOnlineSelectionToSide("player", localLobby.selection);
    if (remoteLobby.selection) applyOnlineSelectionToSide("ai", remoteLobby.selection);

    state.characterLocked = false;
    document.body.classList.add("character-select-open");
    characterSelectOverlay?.classList.add("show");
    activeCharacterPickSide = "player";
    if (activeCharacterPickTarget !== "support") activeCharacterPickTarget = "main";
    stageFocusState.player = activeCharacterPickTarget;
    syncCharacterSelectionUI();
    updateOnlineCharacterLobbyUI();
    window.AirHockeyMusic?.enterCharacterSelect?.();
    window.NeonResponsiveLayout?.requestFit?.();
  }

  function applyOnlineRoomState(room = {}) {
    if (!isOnlineLobbyActive()) return;
    onlineLobbyMode.roomCode = room.code || onlineLobbyMode.roomCode;
    onlineLobbyMode.hostConnected = Boolean(room.hostConnected);
    onlineLobbyMode.guestConnected = Boolean(room.guestConnected);
    const localKey = onlineLobbyMode.role;
    const remoteKey = localKey === "host" ? "guest" : "host";
    const localLobby = room.lobby?.[localKey] || {};
    const remoteLobby = room.lobby?.[remoteKey] || {};
    onlineLobbyMode.localReady = Boolean(localLobby.ready);
    onlineLobbyMode.remoteReady = Boolean(remoteLobby.ready);
    applyOnlineMusicTrack(room.lobby?.host?.musicTrack || onlineLobbyMode.musicTrack || "fire");
    setOnlinePeerConnected(Boolean(room.hostConnected && room.guestConnected));
    if (localLobby.selection) applyOnlineSelectionToSide("player", localLobby.selection);
    if (remoteLobby.selection) applyOnlineSelectionToSide("ai", remoteLobby.selection);
    syncCharacterSelectionUI();
    updateOnlineCharacterLobbyUI();
  }

  function exitOnlineCharacterLobby() {
    onlineLobbyMode.active = false;
    onlineLobbyMode.role = null;
    onlineLobbyMode.roomCode = null;
    onlineLobbyMode.localReady = false;
    onlineLobbyMode.remoteReady = false;
    onlineLobbyMode.hostConnected = false;
    onlineLobbyMode.guestConnected = false;
    characterSelectOverlay?.classList.remove("online-lobby-mode", "online-local-ready");
    document.body.classList.remove("online-character-lobby");
    syncChallengeModeUI();
    syncCharacterSelectionUI();
    updateOnlineCharacterLobbyUI();
    syncOnlineMusicPolicy();
    window.NeonResponsiveLayout?.requestFit?.();
  }

  function resetMatch() {
    state.debugBrickClearPending = false;
    setGameState(state, GAME_STATE.READY);
    state.matchWinnerSide = null;
    state.scores = { player: 0, ai: 0 };
    state.rally = 0;
    particles.length = 0;
    sparks.length = 0;
    shockwaves.length = 0;
    paddleGhosts.length = 0;
    pickups.length = 0;
    powerBursts.length = 0;
    floatingTexts.length = 0;
    trail.length = 0;
    if (shadowClones) shadowClones.length = 0;
    effects = { player: createSideEffects(), ai: createSideEffects() };
    puckFx.cloakTimer = 0;
    puckFx.cloakOwner = null;
    puckFx.scatterGlowTimer = 0;
    puckFx.lastHitSide = null;
    puckFx.speedGlowTimer = 0;
    puckFx.slowGlowTimer = 0;
    puckFx.chaosTimer = 0;
    state.goalTimer = 0;
    state.flashAlpha = 0;
    state.hitStopTimer = 0;
    state.pauseFrameDrawn = false;
    resetHapticRoundFlags?.();
    resetCombo?.("match-reset");
    resetCharacterRoundFlags?.();
    applyCharacterColors?.();
    resetRageMeters?.();
    resetBrickWalls();

    player.x = W / 2;
    player.y = H * 0.78;
    ai.x = W / 2;
    ai.y = H * 0.22;
    pointer.x = player.x;
    pointer.y = player.y;
    pointer.active = false;
    window.AirHockeyMobileControls?.reset?.();

    getTargetScore();
    resetPuck();
    updateUI(state, puck);
    showBanner(state, "擊潰對方霓虹磚牆", 1500);
  }

  function getFallbackCharacterList() {
    return window.AirHockeyCharacterSelect?.list?.(CHARACTER_IDS, CHARACTER_DATA) || [];
  }

  function getRandomCharacterId() {
    return window.AirHockeyCharacterSelect?.random?.(CHARACTER_IDS) || "fire";
  }

  function shuffleCharacterIds(ids) {
    return window.AirHockeyCharacterSelect?.shuffle?.(ids) || [...ids];
  }

  function syncChallengeModeUI() {
    const online = isOnlineLobbyActive();
    const enabled = !online && Boolean(state.challengeMode);
    [challengeModeButton, mobileChallengeModeButton].forEach((button) => {
      if (!button) return;
      button.classList.toggle("is-challenge", enabled);
      button.setAttribute("aria-pressed", String(enabled));
      button.disabled = online;
      const label = button.querySelector(".mode-switch-name");
      const detail = button.querySelector(".mode-switch-hint");
      if (online) {
        if (label) label.textContent = "網路對戰";
        if (detail) detail.textContent = `${onlineLocalPlayerNumber()}｜私人房間`;
        button.setAttribute("aria-label", "網路對戰期間無法切換 AI 模式");
        button.title = "網路對戰期間模式已鎖定";
      } else {
        if (label) label.textContent = enabled ? "挑戰全員" : "對戰模式";
        if (detail) detail.textContent = enabled ? "點擊切換｜連戰 5 位 AI" : "點擊切換｜單場 BO3";
        const modeName = enabled ? "挑戰全員" : "對戰模式";
        button.setAttribute("aria-label", `目前為${modeName}，點擊切換模式`);
        button.title = `目前：${modeName}｜點擊切換`;
      }
    });

    [characterStartButton, mobileCharacterStartButton].forEach((button) => {
      if (!button || online) return;
      button.classList.toggle("is-challenge", enabled);
      button.textContent = enabled ? "開始挑戰" : "開始戰鬥";
      button.disabled = false;
      button.classList.remove("is-ready", "is-both-ready");
    });
    characterSelectOverlay?.classList.toggle("challenge-mode-selected", enabled);
    if (online) updateOnlineCharacterLobbyUI();
  }

  function setChallengeMode(enabled) {
    state.challengeMode = Boolean(enabled);
    syncChallengeModeUI();
  }

  function toggleChallengeMode(evt) {
    stopSelectorButton(evt);
    if (isOnlineLobbyActive()) return;
    setChallengeMode(!state.challengeMode);
  }

  function clearChallengeTimers() {
    if (state.challengeAdvanceTimer) clearTimeout(state.challengeAdvanceTimer);
    if (state.challengeOverlayTimer) clearTimeout(state.challengeOverlayTimer);
    state.challengeAdvanceTimer = null;
    state.challengeOverlayTimer = null;
    state.challengeTransitionPlaying = false;
    challengeTransitionOverlay?.classList.remove("show");
    challengeTransitionOverlay?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("challenge-transition-open");
  }

  function clearChallengeRun({ preserveMode = true } = {}) {
    clearChallengeTimers();
    const selectedMode = preserveMode ? Boolean(state.challengeMode) : false;
    state.challengeMode = selectedMode;
    state.challenge = {
      active: false,
      outcome: null,
      playerId: null,
      initialAiId: null,
      currentAiId: null,
      current: 1,
      total: 5,
      defeatedIds: [],
      remainingIds: [],
    };
    syncChallengeModeUI();
    updateUI(state, puck);
  }

  function prepareChallengeRun(preferredInitialAiId = null) {
    clearChallengeTimers();
    const playerId = getCharacterId?.("player") || "fire";
    const opponents = getFallbackCharacterList().filter((id) => id !== playerId);
    let initialAiId = preferredInitialAiId || getCharacterId?.("ai") || opponents[0];
    if (!opponents.includes(initialAiId)) {
      initialAiId = opponents[Math.floor(Math.random() * opponents.length)] || opponents[0] || "swap";
    }
    setCharacter?.("ai", initialAiId);
    const remainingIds = shuffleCharacterIds(opponents.filter((id) => id !== initialAiId));
    state.challenge = {
      active: true,
      outcome: null,
      playerId,
      initialAiId,
      currentAiId: initialAiId,
      current: 1,
      total: opponents.length,
      defeatedIds: [],
      remainingIds,
    };
    syncCharacterSelectionUI();
    updateUI(state, puck);
  }

  function attachChallengePortrait(imgEl, id) {
    if (!imgEl) return;
    const primarySrc = `js/media/vs/${id}.jpg`;
    const fallbackSrc = getCharacterPortraitSrc(id) || `js/media/${id}.jpg`;
    imgEl.style.visibility = "";
    imgEl.onerror = () => {
      imgEl.onerror = () => { imgEl.style.visibility = "hidden"; };
      imgEl.src = fallbackSrc;
    };
    imgEl.src = primarySrc;
  }

  function showNextChallengerTransition(nextId, defeatedNumber) {
    const challenge = state.challenge;
    const character = CHARACTER_DATA?.[nextId] || {};
    state.challengeTransitionPlaying = true;
    document.body.classList.add("challenge-transition-open");

    if (challengeTransitionEyebrow) challengeTransitionEyebrow.textContent = `CHALLENGER ${defeatedNumber} DEFEATED`;
    if (challengeTransitionTitle) challengeTransitionTitle.textContent = "下一位挑戰者";
    if (challengeTransitionName) challengeTransitionName.textContent = `${character.codename || character.name || "AI"}｜${character.name || "未知角色"}`;
    if (challengeTransitionProgress) challengeTransitionProgress.textContent = `挑戰全員 ${challenge.current} / ${challenge.total}`;
    attachChallengePortrait(challengeTransitionPortrait, nextId);

    challengeTransitionOverlay?.classList.remove("show");
    void challengeTransitionOverlay?.offsetWidth;
    challengeTransitionOverlay?.classList.add("show");
    challengeTransitionOverlay?.setAttribute("aria-hidden", "false");
    tone?.(430, 0.08, "triangle", 0.04);
    tone?.(650, 0.10, "square", 0.03, 0.08);

    state.challengeOverlayTimer = setTimeout(() => {
      state.challengeOverlayTimer = null;
      challengeTransitionOverlay?.classList.remove("show");
      challengeTransitionOverlay?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("challenge-transition-open");
      state.challengeTransitionPlaying = false;
      playVsTransition(() => startGame());
    }, 2200);
  }

  function advanceChallengeOpponent() {
    state.challengeAdvanceTimer = null;
    const challenge = state.challenge;
    if (!challenge?.active || challenge.outcome) return;
    const nextId = challenge.remainingIds.shift();
    if (!nextId) return;
    const defeatedNumber = challenge.current;
    challenge.current += 1;
    challenge.currentAiId = nextId;
    setCharacter?.("ai", nextId);
    warmupCharacterPortraits([challenge.playerId, nextId]);
    resetMatch();
    updateCharacterSelectionUI();
    showNextChallengerTransition(nextId, defeatedNumber);
  }

  function handleChallengeMatchWin(side) {
    const challenge = state.challenge;
    if (!challenge?.active || challenge.outcome) return false;

    if (side === "ai") {
      challenge.outcome = "failed";
      state.matchWinnerSide = "ai";
      setGameState(state, GAME_STATE.GAME_OVER);
      window.AirHockeyMusic?.endMatch?.();
      showBanner(state, `挑戰止步於 ${challenge.current} / ${challenge.total}`, 2600);
      return true;
    }

    if (!challenge.defeatedIds.includes(challenge.currentAiId)) {
      challenge.defeatedIds.push(challenge.currentAiId);
    }

    if (challenge.current >= challenge.total || challenge.remainingIds.length === 0) {
      challenge.outcome = "completed";
      state.matchWinnerSide = "player";
      setGameState(state, GAME_STATE.GAME_OVER);
      // v83：全員制霸畫面播放玩家角色的專屬歌曲，而不是套用一般結算淡出。
      window.AirHockeyMusic?.playVictoryMusic?.(challenge.playerId || getCharacterId?.("player") || "fire");
      tone?.(523, 0.12, "triangle", 0.05);
      tone?.(659, 0.15, "triangle", 0.05, 0.10);
      tone?.(784, 0.22, "square", 0.04, 0.22);
      showBanner(state, "ALL CHALLENGERS DEFEATED｜全員制霸", 3000);
      return true;
    }

    setGameState(state, GAME_STATE.READY);
    showBanner(state, `第 ${challenge.current} 位對手擊破`, 1250);
    state.challengeAdvanceTimer = setTimeout(advanceChallengeOpponent, 850);
    return true;
  }

  function restartChallengeRun() {
    const initialAiId = state.challenge?.initialAiId || getCharacterId?.("ai") || "swap";
    prepareChallengeRun(initialAiId);
    state.characterLocked = true;
    document.body.classList.remove("character-select-open");
    resetMatch();
    window.AirHockeyMusic?.startBattleMusic?.(getCharacterId?.("player") || "fire");
    playVsTransition(() => startGame());
  }

  G.handleChallengeMatchWin = handleChallengeMatchWin;

  function getCharacterIdByStep(currentId, step) {
    return window.AirHockeyCharacterSelect?.step?.(CHARACTER_IDS, currentId, step) || "fire";
  }

  function isMobileCharacterSelectMode() {
    return window.AirHockeyCharacterSelect?.isMobileLayout?.() ?? (window.innerWidth <= 680);
  }

  function updateCharacterSelectMode() {
    const mobile = isMobileCharacterSelectMode();
    characterSelectOverlay?.classList.toggle("mobile-select-mode", mobile);
    characterSelectOverlay?.classList.toggle("desktop-select-mode", !mobile);
    mobileCharacterPanel?.setAttribute("aria-hidden", mobile ? "false" : "true");
  }

  function getActiveSelectionCharacterId() {
    if (activeCharacterPickTarget === "support") {
      return window.AirHockeySupportSystem?.getChoice?.(activeCharacterPickSide) || "fire";
    }
    return getCharacterId?.(activeCharacterPickSide) || "fire";
  }

  function getActiveSelectionCharacter() {
    const id = getActiveSelectionCharacterId();
    return CHARACTER_DATA?.[id] || CHARACTER_DATA?.fire;
  }

  function isAiSupportFocus() {
    return activeCharacterPickSide === "ai" && activeCharacterPickTarget === "support";
  }

  function rerollAiSupport() {
    const mainId = getCharacterId?.("ai");
    window.AirHockeySupportSystem?.autoSelectAi?.(mainId);
    applyCharacterColors?.();
    resetMatchResources?.();
    syncCharacterSelectionUI();
    drawTable?.();
  }

  function updatePickerActionState() {
    const aiSupportFocus = isAiSupportFocus();
    const onlineLocked = isOnlineLobbyActive() && onlineLobbyMode.localReady;
    const stripLocked = aiSupportFocus || onlineLocked;
    sharedCharacterStrip?.classList.toggle("selection-locked", stripLocked);
    mobileCharacterGrid?.classList.toggle("selection-locked", stripLocked);
    if (playerPrevCharacter) playerPrevCharacter.disabled = stripLocked;
    if (playerNextCharacter) playerNextCharacter.disabled = stripLocked;
    if (desktopRandomButton) {
      desktopRandomButton.disabled = onlineLocked;
      desktopRandomButton.textContent = aiSupportFocus ? "↻ 重抽 AI 支援" : "? 隨機";
      desktopRandomButton.classList.toggle("ai-support-reroll", aiSupportFocus);
      desktopRandomButton.setAttribute("aria-label", aiSupportFocus ? "重新抽選 AI 支援角色" : "替目前指定槽位隨機選擇角色");
    }
    if (mobileRandomButton) {
      mobileRandomButton.disabled = onlineLocked;
      mobileRandomButton.textContent = aiSupportFocus ? "↻ 重抽 AI 支援" : "? 隨機";
      mobileRandomButton.classList.toggle("ai-support-reroll", aiSupportFocus);
      mobileRandomButton.setAttribute("aria-label", aiSupportFocus ? "重新抽選 AI 支援角色" : "替目前指定槽位隨機選擇角色");
    }
  }

  function selectCharacterPickSide(side, target = "main") {
    if (isOnlineLobbyActive() && (side === "ai" || onlineLobbyMode.localReady)) {
      updateOnlineCharacterLobbyUI();
      return;
    }
    activeCharacterPickSide = side === "ai" ? "ai" : "player";
    activeCharacterPickTarget = target === "support" ? "support" : "main";
    stageFocusState[activeCharacterPickSide] = activeCharacterPickTarget;

    const playerMainActive = activeCharacterPickSide === "player" && activeCharacterPickTarget === "main";
    const playerSupportActive = activeCharacterPickSide === "player" && activeCharacterPickTarget === "support";
    const aiMainActive = activeCharacterPickSide === "ai" && activeCharacterPickTarget === "main";
    const aiSupportActive = activeCharacterPickSide === "ai" && activeCharacterPickTarget === "support";
    playerPickSlot?.classList.toggle("active", playerMainActive);
    aiPickSlot?.classList.toggle("active", aiMainActive);
    playerSupportPickSlot?.classList.toggle("active", playerSupportActive);
    aiSupportPickSlot?.classList.toggle("active", aiSupportActive);
    mobilePlayerPickButton?.classList.toggle("active", playerMainActive);
    mobileAiPickButton?.classList.toggle("active", aiMainActive);
    mobilePlayerSupportPickButton?.classList.toggle("active", playerSupportActive);
    mobileAiSupportPickButton?.classList.toggle("active", aiSupportActive);

    const toggleStage = (el, stageTarget) => {
      const supportFront = stageTarget === "support";
      el?.classList.toggle("focus-support", supportFront);
      el?.classList.toggle("focus-main", !supportFront);
    };
    toggleStage(playerDepthStage, stageFocusState.player);
    toggleStage(aiDepthStage, stageFocusState.ai);
    toggleStage(mobilePlayerDepthStage, stageFocusState.player);
    toggleStage(mobileAiDepthStage, stageFocusState.ai);
  }

  function ensureCharacterCardsExist() {
    // v38: carousel selector uses current-character frames instead of a 6-card grid.
    return true;
  }

  function getReadableCharacterAccent(character) {
    const accents = {
      fire: "#ffd0a3",
      swap: "#d9d0ff",
      matrix: "#fff0ad",
      clone: "#dffeff",
      virus: "#ffb8e7",
      sniper: "#9fc8ff",
      random: "#ffffff",
    };
    return accents[character?.id] || character?.secondary || "#ffc94d";
  }


  function getCharacterPortraitSrc(id) {
    if (!id || id === "random") return "";
    const portraits = window.AirHockeyCharacterPortraits;
    if (typeof portraits?.get === "function") return portraits.get(id) || "";
    return portraits?.PORTRAITS?.[id]?.src || "";
  }

  function warmupCharacterPortraits(ids = null) {
    const portraits = window.AirHockeyCharacterPortraits;
    if (!portraits) return;
    try {
      if (Array.isArray(ids) && typeof portraits.warmup === "function") portraits.warmup(ids);
      else if (typeof portraits.warmupAll === "function") portraits.warmupAll();
    } catch (err) {
      console.warn("Character portrait warmup skipped:", err);
    }
  }

  function isCharacterPortraitReady(id) {
    const portraits = window.AirHockeyCharacterPortraits;
    if (!id || id === "random") return false;
    if (typeof portraits?.isLoaded === "function") return portraits.isLoaded(id);
    // 舊版 character-portraits.js 沒有載入狀態時，維持相容：視為可用。
    return Boolean(getCharacterPortraitSrc(id));
  }

  function applyCharacterPortrait(el, id, options = {}) {
    if (!el) return false;
    const avatarRenderer = window.AirHockeyAvatarRenderer;
    if (typeof avatarRenderer?.apply === "function") {
      return avatarRenderer.apply(el, id, options);
    }

    // Fallback for older builds: CSS background-image mode.
    const src = getCharacterPortraitSrc(id);
    const requireLoaded = Boolean(options.requireLoaded);
    const ready = !requireLoaded || isCharacterPortraitReady(id);
    const usePortrait = Boolean(src && ready);

    el.classList.toggle("has-character-portrait", usePortrait);
    if (usePortrait) {
      el.style.setProperty("--char-portrait", `url("${src}")`);
      el.setAttribute("aria-label", window.AirHockeyCharacterPortraits?.getAlt?.(id) || "角色頭像");
      el.textContent = "";
      return true;
    }

    el.style.removeProperty("--char-portrait");
    el.removeAttribute("aria-label");
    return false;
  }

  function updateCharacterFrame(side) {
    const character = getCharacter?.(side);
    if (!character) return;

    const isPlayer = side === "player";
    const frame = (isPlayer ? playerPickSlot : aiPickSlot)?.querySelector?.(".current-character-frame");
    const preview = isPlayer ? selectedPlayerPreview : selectedAiPreview;
    const roleEl = isPlayer ? playerCharacterRole : aiCharacterRole;
    const descEl = isPlayer ? playerCharacterDesc : aiCharacterDesc;
    const orbEl = isPlayer ? playerCharacterOrb : aiCharacterOrb;

    if (frame) {
      frame.style.setProperty("--char-main", character.primary);
      frame.style.setProperty("--char-sub", character.secondary);
    }
    const sideCard = isPlayer ? playerPickSlot : aiPickSlot;
    if (sideCard) {
      sideCard.style.setProperty("--char-main", character.primary);
      sideCard.style.setProperty("--char-sub", character.secondary);
      sideCard.setAttribute("aria-label", `${isPlayer ? "玩家" : "AI 對手"}角色：${character.codename || character.name}，${character.role}`);
    }
    if (preview) {
      preview.textContent = character.name;
      preview.style.color = "#ffffff";
    }
    if (roleEl) {
      roleEl.textContent = `${character.role}｜${character.ultName}`;
      roleEl.style.color = getReadableCharacterAccent(character);
    }
    if (descEl) {
      descEl.innerHTML = `
        <div class="duel-desc-heading">
          <b>${character.codename || character.name}｜${character.name}</b>
          <span class="duel-role-line">${character.role}｜${character.ultName}</span>
        </div>
        <span class="duel-short-line">${character.short}</span>
        <small>${character.desc}</small>
      `;
      descEl.style.setProperty("--char-main", character.primary);
      descEl.style.setProperty("--char-sub", character.secondary);
      descEl.style.setProperty("--char-text-accent", getReadableCharacterAccent(character));
    }
    if (orbEl) {
      orbEl.style.setProperty("--char-main", character.primary);
      orbEl.style.setProperty("--char-sub", character.secondary);
      applyCharacterPortrait(orbEl, character.id);
    }
  }

  function renderSharedCharacterStrip() {
    if (!sharedCharacterStrip) return;
    const ids = getFallbackCharacterList();
    const current = getActiveSelectionCharacterId() || ids[0] || "fire";
    const aiSupportFocus = isAiSupportFocus();
    sharedCharacterStrip.innerHTML = "";
    for (const id of ids) {
      const ch = window.AirHockeyCharacters?.CHARACTER_DATA?.[id];
      if (!ch) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.characterId = id;
      const illegalSupport = activeCharacterPickTarget === "support" && id === getCharacterId?.(activeCharacterPickSide);
      button.className = `duel-character-chip ${id === current ? "current" : ""}`;
      button.disabled = illegalSupport || aiSupportFocus || (isOnlineLobbyActive() && onlineLobbyMode.localReady);
      button.classList.toggle("support-illegal", illegalSupport);
      button.classList.toggle("selection-locked", aiSupportFocus);
      button.style.setProperty("--char-main", ch.primary);
      button.style.setProperty("--char-sub", ch.secondary);
      button.style.setProperty("--char-text-accent", getReadableCharacterAccent(ch));
      button.innerHTML = `
        <span class="mini-character-orb"></span>
        <strong>${ch.name}</strong>
        <small>${ch.ultName}</small>
      `;
      applyCharacterPortrait(button.querySelector(".mini-character-orb"), id);
      button.addEventListener("click", (evt) => {
        stopSelectorButton(evt);
        chooseCharacter(activeCharacterPickSide, id, { autoAdvance: false });
      });
      sharedCharacterStrip.appendChild(button);
    }
  }

  function setMobilePreview(side) {
    const character = getCharacter?.(side);
    if (!character) return;
    const isPlayer = side === "player";
    const orb = isPlayer ? mobilePlayerOrb : mobileAiOrb;
    const name = isPlayer ? mobilePlayerName : mobileAiName;
    const role = isPlayer ? mobilePlayerRole : mobileAiRole;
    const pickButton = isPlayer ? mobilePlayerPickButton : mobileAiPickButton;
    if (orb) {
      orb.style.setProperty("--char-main", character.primary);
      orb.style.setProperty("--char-sub", character.secondary);
      applyCharacterPortrait(orb, character.id);
    }
    if (pickButton) {
      pickButton.style.setProperty("--char-main", character.primary);
      pickButton.style.setProperty("--char-sub", character.secondary);
      pickButton.style.setProperty("--char-text-accent", getReadableCharacterAccent(character));
    }
    if (name) name.textContent = character.name;
    if (role) role.textContent = character.role;
  }

  function renderMobileCharacterGrid() {
    if (!mobileCharacterGrid) return;
    const ids = getFallbackCharacterList();
    const menuIds = ids;
    const current = getActiveSelectionCharacterId() || ids[0] || "fire";
    const aiSupportFocus = isAiSupportFocus();
    mobileCharacterGrid.innerHTML = "";
    for (const id of menuIds) {
      const isRandom = id === "random";
      const ch = isRandom ? {
        id: "random",
        name: "?",
        role: "隨機",
        ultName: "Random",
        primary: "#9ffcff",
        secondary: "#ffffff",
      } : window.AirHockeyCharacters?.CHARACTER_DATA?.[id];
      if (!ch) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.characterId = id;
      const illegalSupport = activeCharacterPickTarget === "support" && !isRandom && id === getCharacterId?.(activeCharacterPickSide);
      button.className = `mobile-character-card ${id === current ? "current" : ""} ${isRandom ? "random-card" : ""}`;
      button.disabled = illegalSupport || aiSupportFocus || (isOnlineLobbyActive() && onlineLobbyMode.localReady);
      button.classList.toggle("support-illegal", illegalSupport);
      button.classList.toggle("selection-locked", aiSupportFocus);
      button.style.setProperty("--char-main", ch.primary);
      button.style.setProperty("--char-sub", ch.secondary);
      button.style.setProperty("--char-text-accent", getReadableCharacterAccent(ch));
      button.innerHTML = `
        <span class="mobile-card-orb">${isRandom ? "?" : ""}</span>
        <strong>${ch.name}</strong>
        <small>${isRandom ? "目前指定方" : ch.role}</small>
      `;
      if (!isRandom) applyCharacterPortrait(button.querySelector(".mobile-card-orb"), id);
      button.addEventListener("click", (evt) => {
        stopSelectorButton(evt);
        chooseCharacter(activeCharacterPickSide, isRandom ? "random" : id, { autoAdvance: false });
      });
      mobileCharacterGrid.appendChild(button);
    }
  }

  function buildCharacterDetailMarkup(character) {
    const sideLabel = activeCharacterPickSide === "ai" ? "AI" : "玩家";
    const slotLabel = activeCharacterPickTarget === "support" ? "SUP 支援" : "MAIN 主戰";
    return `
      <div class="duel-desc-heading">
        <b>${sideLabel} ${slotLabel}｜${character.codename || character.name}｜${character.name}</b>
        <span class="duel-role-line">${character.role}｜${character.ultName}</span>
      </div>
      <span class="duel-short-line">${character.short}</span>
      <small>${character.desc}</small>
    `;
  }

  function applyCharacterDetail(detailEl) {
    const character = getActiveSelectionCharacter();
    if (!character || !detailEl) return;
    detailEl.style.setProperty("--char-main", character.primary);
    detailEl.style.setProperty("--char-sub", character.secondary);
    detailEl.style.setProperty("--char-text-accent", getReadableCharacterAccent(character));
    detailEl.innerHTML = buildCharacterDetailMarkup(character);
  }

  function updateMobileCharacterDetail() {
    applyCharacterDetail(mobileCharacterDetail);
  }

  function updateDesktopCharacterDetail() {
    applyCharacterDetail(desktopCharacterDetail);
  }

  function updateSupportSelectionUI() {
    const supportSystem = window.AirHockeySupportSystem;
    supportSystem?.ensureChoice?.("player", getCharacterId?.("player"));
    supportSystem?.ensureChoice?.("ai", getCharacterId?.("ai"));
    const playerSupport = CHARACTER_DATA?.[supportSystem?.getChoice?.("player")];
    const aiSupport = CHARACTER_DATA?.[supportSystem?.getChoice?.("ai")];

    const syncOne = (character, slot, orb, name, role) => {
      if (!character) return;
      slot?.style.setProperty("--char-main", character.primary);
      slot?.style.setProperty("--char-sub", character.secondary);
      slot?.style.setProperty("--char-text-accent", getReadableCharacterAccent(character));
      orb?.style.setProperty("--char-main", character.primary);
      orb?.style.setProperty("--char-sub", character.secondary);
      applyCharacterPortrait(orb, character.id);
      if (name) name.textContent = character.name;
      if (role) {
        role.textContent = character.role;
        role.style.color = getReadableCharacterAccent(character);
      }
    };

    syncOne(playerSupport, playerSupportPickSlot, playerSupportOrb, playerSupportName, playerSupportRole);
    syncOne(aiSupport, aiSupportPickSlot, aiSupportOrb, aiSupportName, aiSupportRole);
    syncOne(playerSupport, mobilePlayerSupportPickButton, mobilePlayerSupportOrb, mobilePlayerSupportName, mobilePlayerSupportRole);
    syncOne(aiSupport, mobileAiSupportPickButton, mobileAiSupportOrb, mobileAiSupportName, mobileAiSupportRole);
  }

  function syncMobileCharacterSelectionUI() {
    setMobilePreview("player");
    setMobilePreview("ai");
    updateSupportSelectionUI();
    renderMobileCharacterGrid();
    updateMobileCharacterDetail();
    if (mobileActiveSideLabel) {
      mobileActiveSideLabel.textContent = `目前調整：${activeCharacterPickSide === "ai" ? "AI" : "玩家"} ${activeCharacterPickTarget === "support" ? "SUP" : "MAIN"}`;
    }
    const playerCharacter = getCharacter?.("player");
    const aiCharacter = getCharacter?.("ai");
    window.AirHockeyMusic?.syncCharacterDefault?.(playerCharacter?.id || getCharacterId?.("player") || "fire");
    if (mobileCharacterPreview && playerCharacter && aiCharacter) {
      mobileCharacterPreview.textContent = `玩家：${playerCharacter.name}｜AI：${aiCharacter.name}`;
    }
  }

  function syncCharacterSelectionUI() {
    updateCharacterSelectMode();
    syncChallengeModeUI();
    selectCharacterPickSide(activeCharacterPickSide, activeCharacterPickTarget);
    updateCharacterFrame("player");
    updateCharacterFrame("ai");
    renderSharedCharacterStrip();
    updateDesktopCharacterDetail();
    syncMobileCharacterSelectionUI();
    updatePickerActionState();

    if (activeSideIndicator) {
      activeSideIndicator.textContent = `目前指定：${activeCharacterPickSide === "ai" ? "AI" : "玩家"} ${activeCharacterPickTarget === "support" ? "SUP" : "MAIN"}`;
    }

    const playerCharacter = getCharacter?.("player");
    const aiCharacter = getCharacter?.("ai");
    if (aiCharacterPreview && playerCharacter && aiCharacter) {
      aiCharacterPreview.textContent = `${playerCharacter.codename || playerCharacter.name}｜${playerCharacter.name}　VS　${aiCharacter.codename || aiCharacter.name}｜${aiCharacter.name}`;
      aiCharacterPreview.style.color = "#7cffc7";
    }
    updateOnlineCharacterLobbyUI();
  }

  function chooseCharacter(side, nextId, options = {}) {
    if (isOnlineLobbyActive() && (side !== "player" || onlineLobbyMode.localReady)) return;
    const ids = getFallbackCharacterList();
    const mainId = getCharacterId?.(side);
    let resolvedId = nextId;

    if (side === "ai" && activeCharacterPickTarget === "support") {
      if (nextId === "random") rerollAiSupport();
      return;
    }

    if (nextId === "random") {
      const pool = activeCharacterPickTarget === "support" ? ids.filter((id) => id !== mainId) : ids;
      resolvedId = pool[Math.floor(Math.random() * pool.length)] || pool[0];
    }
    if (!resolvedId) return;

    if (activeCharacterPickTarget === "support") {
      if (!window.AirHockeySupportSystem?.validate?.(mainId, resolvedId)) return;
      window.AirHockeySupportSystem?.setChoice?.(side, resolvedId, mainId);
    } else if (!setCharacter?.(side, resolvedId)) {
      return;
    }

    applyCharacterColors?.();
    resetMatchResources?.();
    syncCharacterSelectionUI();
    drawTable?.();
    notifyOnlineSelectionChanged();
  }

  function stepCharacter(side, step, target = activeCharacterPickTarget) {
    if (isOnlineLobbyActive() && (side !== "player" || onlineLobbyMode.localReady)) return;
    if (side === "ai" && target === "support") return;
    const current = target === "support"
      ? (window.AirHockeySupportSystem?.getChoice?.(side) || "fire")
      : (getCharacterId?.(side) || (side === "player" ? "fire" : "swap"));
    const ids = getFallbackCharacterList();
    let next = getCharacterIdByStep(current, step);
    if (target === "support" && next === getCharacterId?.(side)) next = getCharacterIdByStep(next, step);
    activeCharacterPickTarget = target;
    chooseCharacter(side, next, { autoAdvance: false });
    selectCharacterPickSide(side, target);
  }

  function updateCharacterSelectionUI() {
    syncCharacterSelectionUI();
  }

  function stopSelectorButton(evt) {
    evt.preventDefault();
    evt.stopPropagation();
  }

  playerPickSlot?.addEventListener("click", () => {
    selectCharacterPickSide("player", "main");
    syncCharacterSelectionUI();
  });

  aiPickSlot?.addEventListener("click", () => {
    selectCharacterPickSide("ai", "main");
    syncCharacterSelectionUI();
  });

  mobilePlayerPickButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    selectCharacterPickSide("player", "main");
    syncCharacterSelectionUI();
  });

  mobileAiPickButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    selectCharacterPickSide("ai", "main");
    syncCharacterSelectionUI();
  });

  playerSupportPickSlot?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    selectCharacterPickSide("player", "support");
    syncCharacterSelectionUI();
  });

  mobilePlayerSupportPickButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    selectCharacterPickSide("player", "support");
    syncCharacterSelectionUI();
  });

  aiSupportPickSlot?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    selectCharacterPickSide("ai", "support");
    syncCharacterSelectionUI();
  });

  mobileAiSupportPickButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    selectCharacterPickSide("ai", "support");
    syncCharacterSelectionUI();
  });

  mobileRandomButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    if (isAiSupportFocus()) rerollAiSupport();
    else chooseCharacter(activeCharacterPickSide, "random", { autoAdvance: false });
  });
  desktopRandomButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    if (isAiSupportFocus()) rerollAiSupport();
    else chooseCharacter(activeCharacterPickSide, "random", { autoAdvance: false });
  });

  mobileCharacterStartButton?.addEventListener("click", (evt) => {
    stopSelectorButton(evt);
    lockCharacterSelectionAndStart();
  });

  window.addEventListener("resize", () => {
    updateCharacterSelectMode();
    syncCharacterSelectionUI();
  }, { passive: true });

  playerPrevCharacter?.addEventListener("click", (evt) => { stopSelectorButton(evt); stepCharacter(activeCharacterPickSide, -1, activeCharacterPickTarget); });
  playerNextCharacter?.addEventListener("click", (evt) => { stopSelectorButton(evt); stepCharacter(activeCharacterPickSide, 1, activeCharacterPickTarget); });
  aiPrevCharacter?.addEventListener("click", (evt) => { stopSelectorButton(evt); selectCharacterPickSide("ai", "main"); stepCharacter("ai", -1, "main"); });
  aiNextCharacter?.addEventListener("click", (evt) => { stopSelectorButton(evt); selectCharacterPickSide("ai", "main"); stepCharacter("ai", 1, "main"); });
  playerRandomCharacter?.addEventListener("click", (evt) => { stopSelectorButton(evt); chooseCharacter(activeCharacterPickSide, "random", { autoAdvance: false }); });
  aiRandomCharacter?.addEventListener("click", (evt) => { stopSelectorButton(evt); selectCharacterPickSide("ai", "main"); chooseCharacter("ai", "random", { autoAdvance: false }); });

  function showCharacterSelection() {
    state.characterLocked = false;
    if (state.challenge?.active) clearChallengeRun({ preserveMode: true });
    document.body.classList.add("character-select-open");
    warmupCharacterPortraits();
    characterSelectOverlay?.classList.add("show");
    updateCharacterSelectionUI();
    updateOnlineCharacterLobbyUI();
    window.AirHockeyMusic?.enterCharacterSelect?.();
  }

  // v61: 選完角色按「開始戰鬥」時，先播一段格鬥遊戲式的 VS 對決過場，
  // 播完（或萬一動畫沒能正常觸發）才真正呼叫 startGame()。
  // 全程用 try/catch 包起來，任何一步失敗都會直接跳過動畫、正常開始遊戲，不會卡住玩家。
  //
  // 時間軸（跟 style.css 裡 .vs-transition-overlay.show/.impact/.reveal 的動畫時長對齊，
  // 兩邊要一起改，否則畫面節奏會對不上）：
  //   0ms     加上 show   → 兩張海報從上／下滑入衝向中線相撞
  //   560ms   加上 impact → 相撞瞬間：閃光 + 整個舞台震動
  //   1000ms  加上 reveal → 海報已彈開分居上下，VS 字樣蹦出、光環擴散
  //   2500ms  拿掉 show   → 觸發淡出（overlay 本身有 opacity transition）
  //   2780ms  收尾        → 清空所有 class，呼叫 startGame()
  const VS_TIMING = { IMPACT: 560, REVEAL: 1000, FADE: 2500, END: 2780, SAFETY: 3400 };

  function playVsTransition(onDone) {
    const timers = [];
    const clearAllTimers = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
    };

    const finish = () => {
      clearAllTimers();
      state.vsTransitionPlaying = false;
      vsTransitionOverlay?.classList.remove("show", "impact", "reveal");
      if (typeof onDone === "function") onDone();
    };

    try {
      if (state.vsTransitionPlaying) return; // 防止快速連點重複觸發
      if (!vsTransitionOverlay || !vsPlayerPortrait || !vsAiPortrait) {
        finish();
        return;
      }

      const playerId = getCharacterId?.("player") || "fire";
      const aiId = getCharacterId?.("ai") || "swap";
      const playerChar = CHARACTER_DATA?.[playerId] || {};
      const aiChar = CHARACTER_DATA?.[aiId] || {};
      const portraitLib = window.AirHockeyCharacterPortraits;
      // VS 過場用的直式海報圖放在 js/media/vs/ 底下（例如 js/media/vs/fire.jpg），
      // 跟角色選單頭像用的 js/media/fire.jpg 是不同的一組圖，路徑不能共用。
      const VS_POSTER_PATH = "js/media/vs/";
      const playerVsSrc = `${VS_POSTER_PATH}${playerId}.jpg`;
      const aiVsSrc = `${VS_POSTER_PATH}${aiId}.jpg`;
      // 保險：萬一 vs 海報圖還沒放上去或路徑對不上，退回角色選單本來就有的頭像圖，
      // 圖片仍會出現、動畫不會因此開天窗。
      const playerFallbackSrc = portraitLib?.PORTRAITS?.[playerId]?.fullSrc || portraitLib?.get?.(playerId) || "";
      const aiFallbackSrc = portraitLib?.PORTRAITS?.[aiId]?.fullSrc || portraitLib?.get?.(aiId) || "";

      state.vsTransitionPlaying = true;

      // 載入順序：先試 js/media/vs/ 底下的海報圖，失敗（例如檔案還沒放上去）就退回
      // 角色選單本來就有的頭像圖，兩個都失敗才隱藏該張圖；不會讓過場動畫因為圖片
      // 問題而卡住或整段消失。
      const attachImageWithFallback = (imgEl, primarySrc, fallbackSrc) => {
        imgEl.style.visibility = "";
        imgEl.onerror = null;
        if (!primarySrc && !fallbackSrc) {
          imgEl.style.visibility = "hidden";
          return;
        }
        if (primarySrc) {
          imgEl.onerror = () => {
            if (fallbackSrc && imgEl.src.indexOf(fallbackSrc) === -1) {
              imgEl.onerror = () => { imgEl.style.visibility = "hidden"; };
              imgEl.src = fallbackSrc;
            } else {
              imgEl.style.visibility = "hidden";
            }
          };
          imgEl.src = primarySrc;
        } else {
          imgEl.onerror = () => { imgEl.style.visibility = "hidden"; };
          imgEl.src = fallbackSrc;
        }
      };
      attachImageWithFallback(vsPlayerPortrait, playerVsSrc, playerFallbackSrc);
      attachImageWithFallback(vsAiPortrait, aiVsSrc, aiFallbackSrc);
      vsPlayerPortrait.alt = playerChar.codename ? `${playerChar.codename}｜${playerChar.name || ""}` : "玩家角色";
      vsAiPortrait.alt = aiChar.codename ? `${aiChar.codename}｜${aiChar.name || ""}` : "AI 角色";

      if (vsPlayerCodename) vsPlayerCodename.textContent = playerChar.codename || "玩家";
      if (vsAiCodename) vsAiCodename.textContent = aiChar.codename || "AI";

      vsTransitionOverlay.style.setProperty("--vs-player-main", playerChar.primary || "#ff5a2f");
      vsTransitionOverlay.style.setProperty("--vs-player-sub", playerChar.secondary || "#ffc94d");
      vsTransitionOverlay.style.setProperty("--vs-ai-main", aiChar.primary || "#7b61ff");
      vsTransitionOverlay.style.setProperty("--vs-ai-sub", aiChar.secondary || "#d9d0ff");

      // 保底：萬一動畫事件沒觸發（例如分頁切到背景導致動畫被瀏覽器凍結），
      // 這個計時器會強制收尾並開始遊戲，絕不讓玩家卡在過場畫面出不去。
      state.vsTransitionSafetyTimer = setTimeout(finish, VS_TIMING.SAFETY);
      timers.push(state.vsTransitionSafetyTimer);

      vsTransitionOverlay.classList.remove("show", "impact", "reveal");
      void vsTransitionOverlay.offsetWidth; // 強制 reflow，確保連續觸發時動畫能重新播放
      vsTransitionOverlay.classList.add("show");
      tone?.(210, 0.05, "square", 0.03);

      // 階段二：相撞瞬間（閃光 + 舞台震動）。
      timers.push(setTimeout(() => {
        if (!state.vsTransitionPlaying) return;
        vsTransitionOverlay.classList.add("impact");
        vsClashSound?.();
      }, VS_TIMING.IMPACT));

      // 階段三：海報彈開分居上下之後，VS 字樣蹦出、光環擴散。
      timers.push(setTimeout(() => {
        if (!state.vsTransitionPlaying) return;
        vsTransitionOverlay.classList.add("reveal");
        tone?.(660, 0.09, "triangle", 0.045);
        tone?.(990, 0.06, "square", 0.03, 0.05);
      }, VS_TIMING.REVEAL));

      // 階段四：停留讓玩家看清楚對戰組合，再拿掉 show 觸發淡出。
      timers.push(setTimeout(() => {
        if (!state.vsTransitionPlaying) return;
        vsTransitionOverlay.classList.remove("show");
      }, VS_TIMING.FADE));

      timers.push(setTimeout(finish, VS_TIMING.END));
    } catch (err) {
      finish();
    }
  }

  function lockCharacterSelectionAndStart() {
    if (isOnlineLobbyActive()) {
      window.NeonOnlineBattleUI?.toggleReady?.();
      return;
    }
    if (state.vsTransitionPlaying || state.challengeTransitionPlaying) return;
    ensureAudio();
    if (state.challengeMode) prepareChallengeRun();
    else clearChallengeRun({ preserveMode: true });
    window.AirHockeySupportSystem?.ensureChoice?.("player", getCharacterId?.("player"));
    window.AirHockeySupportSystem?.ensureChoice?.("ai", getCharacterId?.("ai"));
    warmupCharacterPortraits([
      getCharacterId?.("player") || "fire",
      getCharacterId?.("ai") || "swap",
      window.AirHockeySupportSystem?.getChoice?.("player"),
      window.AirHockeySupportSystem?.getChoice?.("ai"),
    ].filter(Boolean));
    state.characterLocked = true;
    document.body.classList.remove("character-select-open");
    characterSelectOverlay?.classList.remove("show");
    resetMatch();
    window.AirHockeyMusic?.startBattleMusic?.(getCharacterId?.("player") || "fire");
    playVsTransition(() => {
      startGame();
    });
  }

  function startGame() {
    if (isOnlineBattleActive()) {
      if (!onlineBattleMode.started) showBanner(state, "等待網路對戰倒數", 900);
      return;
    }
    if (!state.characterLocked) {
      showCharacterSelection();
      return;
    }

    window.AirHockeySupportSystem?.ensureChoice?.("player", getCharacterId?.("player"));
    window.AirHockeySupportSystem?.ensureChoice?.("ai", getCharacterId?.("ai"));
    warmupCharacterPortraits([
      getCharacterId?.("player") || "fire",
      getCharacterId?.("ai") || "swap",
      window.AirHockeySupportSystem?.getChoice?.("player"),
      window.AirHockeySupportSystem?.getChoice?.("ai"),
    ].filter(Boolean));
    ensureAudio();

    if (state.gameState === GAME_STATE.GAME_OVER) {
      resetMatch();
    }

    if (state.gameState === GAME_STATE.PLAYING) {
      setGameState(state, GAME_STATE.PAUSED);
      showBanner(state, "已暫停", 650);
      pauseSound();
      return;
    }

    window.AirHockeyMusic?.ensureBattleMusic?.(getCharacterId?.("player") || "fire");
    setGameState(state, GAME_STATE.PLAYING);
    showBanner(state, "開始！", 650);
    tone(660, 0.07, "square", 0.04);
    tone(990, 0.05, "triangle", 0.025, 0.03);
  }

  function tick(now) {
    const elapsed = now - state.last;
    if (DRAW_INTERVAL && elapsed < DRAW_INTERVAL) {
      requestAnimationFrame(tick);
      return;
    }
    const dt = Math.min(2.4, elapsed / 16.67);
    state.last = now;

    state.fpsFrames++;
    state.fpsTimer += elapsed;

    if (state.fpsTimer >= 500) {
      state.fps = Math.round((state.fpsFrames * 1000) / state.fpsTimer);
      state.fpsFrames = 0;
      state.fpsTimer = 0;

      window.AirHockeyGame?.renderQualityManager?.observeFps?.(state.fps, {
        now,
        isPlaying: state.gameState === GAME_STATE.PLAYING,
        intense: Boolean(window.AirHockeyGame?.ultimateFreezeState?.active || state.freezeHudTimer > 0),
      });
    }

    window.AirHockeyGame?.renderQualityManager?.commitPendingResize?.({
      isPlaying: state.gameState === GAME_STATE.PLAYING,
      goalTransition: state.goalTimer > 0,
      hitStop: state.hitStopTimer > 0,
      ultimateFreeze: Boolean(window.AirHockeyGame?.ultimateFreezeState?.active),
    });

    if (state.bannerTimer > 0) {
      state.bannerTimer -= elapsed;
      if (state.bannerTimer <= 0) window.AirHockeyDOM.bannerEl.classList.remove("show");
    }

    const pauseFrozen = document.body.classList.contains("pause-open") && state.gameState === GAME_STATE.PAUSED;
    if (pauseFrozen) {
      if (!state.pauseFrameDrawn) {
        updateUI(state, puck);
        drawTable();
        state.pauseFrameDrawn = true;
      }
      requestAnimationFrame(tick);
      return;
    }

    const frozen = state.hitStopTimer > 0;
    if (frozen) {
      state.hitStopTimer = Math.max(0, state.hitStopTimer - elapsed);
    }

    if (isOnlineGuestReplica()) {
      if (onlineBattleMode.started) {
        movePlayer(dt);
        updateOnlineGuestInterpolation(dt);
      }
      updateParticles(dt, { visualOnly: true });
    } else if (state.gameState === GAME_STATE.PLAYING && !frozen) {
      movePlayer(dt);
      moveAI(dt);
      updatePuck(dt);
      updateParticles(dt);
    } else if (state.gameState === GAME_STATE.PLAYING && frozen) {
      updateParticles(dt * 0.12);
    } else {
      movePlayer(dt);
      moveAI(dt * 0.45);
      updateParticles(dt);
    }

    updateOnlineBattleNetwork(now);
    updateComboState?.(elapsed);
    updateUI(state, puck);
    drawTable();

    requestAnimationFrame(tick);
  }

  function canvasPointer(evt) {
    const surface = window.AirHockeyDOM.rinkWrap;
    const rect = surface.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);

    return {
      x: clamp(((evt.clientX - rect.left) / width) * W, rail + getPaddleRadius(player), W - rail - getPaddleRadius(player)),
      y: clamp(((evt.clientY - rect.top) / height) * H, centerY + getPaddleRadius(player), BOTTOM_BRICK_Y - getPaddleRadius(player) - 12),
    };
  }

  function handleStartClick() {
    if (isOnlineBattleActive()) {
      if (state.gameState === GAME_STATE.GAME_OVER || onlineBattleMode.status === "ended") {
        window.NeonOnlineBattleUI?.returnToLobby?.();
      } else {
        showBanner(state, "網路對戰由房主同步，不能單機暫停", 1100);
      }
      return;
    }
    if (state.gameState === GAME_STATE.GAME_OVER && state.challenge?.active && state.challenge?.outcome) {
      restartChallengeRun();
      closePauseOverlay?.();
      return;
    }

    // v30: if the character overlay is open, the global Start buttons act as confirm/start too.
    // This avoids the opening selector feeling like it conflicts with the bottom Start button.
    if (!state.characterLocked && characterSelectOverlay?.classList.contains("show")) {
      lockCharacterSelectionAndStart();
      closePauseOverlay?.();
      return;
    }

    startGame();

    if (state.gameState === GAME_STATE.PLAYING) {
      closePauseOverlay();
    }
  }

  function resetFromButton() {
    if (isOnlineBattleActive()) {
      showBanner(state, "網路對戰中不能單機重設", 1050);
      return;
    }
    ensureAudio();
    resetMatch();
  }

  function returnToCharacterSelection() {
    if (isOnlineBattleActive()) {
      showBanner(state, "對戰結束後才能返回選角", 1050);
      return;
    }
    ensureAudio();
    clearChallengeRun({ preserveMode: true });
    resetMatch();
    state.characterLocked = false;
    document.body.classList.add("character-select-open");
    updateCharacterSelectionUI();
    updateOnlineCharacterLobbyUI();
    characterSelectOverlay?.classList.add("show");
    window.AirHockeyMusic?.enterCharacterSelect?.();
    closePauseOverlay?.();
    showBanner(state, "重新選角色", 650);
  }

  function tryReleasePlayerRage(evt) {
    evt?.preventDefault?.();
    ensureAudio();
    if (isOnlineGuestReplica()) {
      window.NeonOnlineBattleUI?.sendSkill?.("main");
      return;
    }
    requestUltimateCast?.("player", "main");
  }

  function tryReleasePlayerSupport(evt) {
    evt?.preventDefault?.();
    ensureAudio();
    if (isOnlineGuestReplica()) {
      window.NeonOnlineBattleUI?.sendSkill?.("support");
      return;
    }
    requestUltimateCast?.("player", "support");
  }

  function debugAddPlayerRage(evt) {
    evt?.preventDefault?.();
    if (!TEST_SHORTCUTS_ENABLED || state.gameState !== GAME_STATE.PLAYING) return;
    addRage?.("player", 45, player?.x ?? W / 2, (player?.y ?? H - rail) - 58, "TEST");
  }


  const inputSurface = window.AirHockeyDOM.rinkWrap;

  function isUiPointerTarget(evt) {
    return Boolean(evt.target?.closest?.(
      ".character-select-overlay, .pause-overlay, .overlay-backdrop, .mobile-virtual-controls, button, input, select, textarea, label"
    ));
  }

  function isVirtualTouchInput(evt) {
    return Boolean(
      evt.pointerType !== "mouse" &&
      window.AirHockeyMobileControls?.isEnabled?.()
    );
  }

  // v30: prevent rink drag/start logic from swallowing character card / Start Battle clicks.
  // The selector lives inside rinkWrap, so pointer events must not bubble into canvas controls.
  ["pointerdown", "pointermove", "pointerup", "pointercancel", "click"].forEach((type) => {
    characterSelectOverlay?.addEventListener(type, (evt) => evt.stopPropagation());
  });

  inputSurface.addEventListener("pointerdown", (evt) => {
    if (isUiPointerTarget(evt) || isVirtualTouchInput(evt)) return;
    evt.preventDefault();
    inputSurface.setPointerCapture?.(evt.pointerId);
    pointer.active = true;

    const pos = canvasPointer(evt);
    pointer.x = pos.x;
    pointer.y = pos.y;

    if (!isOnlineBattleActive() && (state.gameState === GAME_STATE.READY || state.gameState === GAME_STATE.PAUSED)) startGame();
  });

  inputSurface.addEventListener("pointermove", (evt) => {
    if (isUiPointerTarget(evt) || isVirtualTouchInput(evt)) return;
    evt.preventDefault();
    if (!pointer.active) return;

    const pos = canvasPointer(evt);
    pointer.x = pos.x;
    pointer.y = pos.y;
  });

  inputSurface.addEventListener("pointerup", (evt) => {
    if (isVirtualTouchInput(evt)) return;
    if (!isUiPointerTarget(evt)) evt.preventDefault();
    pointer.active = false;
  });

  inputSurface.addEventListener("pointercancel", (evt) => {
    if (isVirtualTouchInput(evt)) return;
    if (!isUiPointerTarget(evt)) evt.preventDefault();
    pointer.active = false;
  });

  window.addEventListener("neon-online-latency", (event) => {
    const latency = Math.max(0, Math.min(9999, Math.round(Number(event.detail?.latency) || 0)));
    onlineBattleMode.latencyMs = latency;
    if (!isOnlineBattleActive() || !onlineBattleMode.started) return;
    const label = isOnlineHostAuthority() ? "PLAYER 1｜HOST" : `PLAYER 2｜SYNC ${Math.round(1000 / ONLINE_SNAPSHOT_INTERVAL_MS)} Hz`;
    setOnlineRuntimeStatus(`${label}${latency ? `｜${latency} ms` : ""}`, latency > 420 ? "error" : "connected");
  });

  window.NeonOnlineCharacterLobby = Object.freeze({
    enter: enterOnlineCharacterLobby,
    applyRoomState: applyOnlineRoomState,
    exit: exitOnlineCharacterLobby,
    getSelection: () => ({ ...getOnlineLocalSelection() }),
    getState: () => ({ ...onlineLobbyMode }),
    setReady(ready) {
      onlineLobbyMode.localReady = Boolean(ready);
      updatePickerActionState();
      updateOnlineCharacterLobbyUI();
    },
  });
  window.dispatchEvent(new CustomEvent("neon-online-character-adapter-ready"));
  window.NeonOnlineGameBridge = Object.freeze({
    beginBattle: beginOnlineBattle,
    applySnapshot: applyOnlineSnapshot,
    applyRemoteInput: handleOnlineRemoteInput,
    applyRemoteSkill: handleOnlineRemoteSkill,
    applyBattleEvent: handleOnlineBattleEvent,
    handleBattleEnded: handleOnlineBattleEnded,
    returnToLobby: returnToOnlineLobby,
    setPeerConnected: setOnlinePeerConnected,
    isActive: isOnlineBattleActive,
    isHostAuthority: isOnlineHostAuthority,
    isGuestReplica: isOnlineGuestReplica,
    moveRemotePaddle: moveOnlineRemotePaddle,
    getRemoteCollisionGrace: getOnlineRemoteCollisionGrace,
    scheduleRoundRestart: scheduleOnlineRoundRestart,
    getState: () => ({ ...onlineBattleMode }),
  });
  window.dispatchEvent(new CustomEvent("neon-online-game-adapter-ready"));

  startButton?.addEventListener("click", handleStartClick);
  quickStartButton?.addEventListener("click", handleStartClick);
  window.AirHockeyDOM.gameOverPlayAgainButton?.addEventListener("click", handleStartClick);

  resetButton?.addEventListener("click", resetFromButton);
  quickResetButton?.addEventListener("click", resetFromButton);
  characterSelectMenuButton?.addEventListener("click", returnToCharacterSelection);
  quickCharacterSelectButton?.addEventListener("click", returnToCharacterSelection);
  rageButton?.addEventListener("click", tryReleasePlayerRage);
  window.AirHockeyUltimateHUD?.bind?.({
    onMain: tryReleasePlayerRage,
    onSupport: tryReleasePlayerSupport,
    onTestRage: debugAddPlayerRage,
  });
  challengeModeButton?.addEventListener("click", toggleChallengeMode);
  mobileChallengeModeButton?.addEventListener("click", toggleChallengeMode);
  characterStartButton?.addEventListener("click", lockCharacterSelectionAndStart);

  syncChallengeModeUI();

  pauseMenuButton?.addEventListener("click", openPauseOverlay);
  overlayBackdrop?.addEventListener("click", closePauseOverlay);
  overlayCloseButton?.addEventListener("click", closePauseOverlay);

  // v81 測試快捷鍵：按 O 直接清空 AI（上方）磚牆。
  // 用於快速驗證 BO3、挑戰全員換人過場，以及最終全員制霸排版。
  function debugDestroyOpponentBricks() {
    if (isOnlineBattleActive()) return;
    if (state.debugBrickClearPending) return;
    if (document.body.classList.contains("character-select-open")) return;
    if (state.gameState === GAME_STATE.GAME_OVER) return;
    if (state.vsTransitionPlaying || state.challengeTransitionPlaying) return;
    if (state.challengeAdvanceTimer) return;

    const opponentBricks = getBricks?.("top") || [];
    const aliveBricks = opponentBricks.filter((brick) => brick.alive);
    if (!aliveBricks.length) return;

    state.debugBrickClearPending = true;
    aliveBricks.forEach((brick, index) => {
      brick.alive = false;
      brick.flash = 1;
      brick.virusOwner = null;
      brick.virusTimer = 0;
      brick.goldRageOwner = null;
      if (index % 3 === 0) {
        const cx = brick.x + brick.w / 2;
        const cy = brick.y + brick.h / 2;
        spawnParticles?.(cx, cy, brick.color || "#ff9b2f", 7, 4.8);
        spawnSparks?.(cx, cy, brick.color || "#ff9b2f", 9, 0.75, 0, 1);
      }
    });

    state.screenShake = Math.max(state.screenShake || 0, 16);
    state.flashAlpha = Math.max(state.flashAlpha || 0, 0.55);
    showBanner(state, "TEST O｜AI 磚牆全滅", 650);
    updateUI(state, puck);

    // 留一小段空牆畫面後，再走正式 winRound 流程。
    setTimeout(() => {
      state.debugBrickClearPending = false;
      if (state.gameState !== GAME_STATE.GAME_OVER) winRound?.("player");
    }, 140);
  }

  window.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape") closePauseOverlay();
    if (evt.repeat || document.body.classList.contains("pause-open")) return;

    const tag = evt.target?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

    const key = evt.key.toLowerCase();

    if (key === "o") {
      evt.preventDefault();
      debugDestroyOpponentBricks();
      return;
    }

  });

  function syncSystemToggleVisual(input) {
    if (!input) return;
    const control = input.closest(".system-toggle");
    if (!control) return;
    const active = Boolean(input.checked) && !input.disabled;
    control.classList.toggle("is-active", active);
    control.setAttribute("aria-pressed", String(active));
  }

  function syncFullscreenButton() {
    if (!fullscreenButton) return;
    const active = Boolean(document.fullscreenElement);
    fullscreenButton.classList.toggle("is-active", active);
    fullscreenButton.setAttribute("aria-pressed", String(active));
    const stateLabel = fullscreenButton.querySelector(".fullscreen-state");
    if (stateLabel) stateLabel.textContent = active ? "ON" : "OFF";
  }

  fullscreenButton?.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showBanner(state, "此瀏覽器不支援全螢幕", 1200);
    } finally {
      syncFullscreenButton();
    }
  });

  document.addEventListener("fullscreenchange", syncFullscreenButton);
  document.addEventListener("webkitfullscreenchange", syncFullscreenButton);

  soundToggle?.addEventListener("change", () => {
    syncSystemToggleVisual(soundToggle);
    showBanner(state, soundToggle.checked ? "音效：開" : "音效：關", 850);
  });

  difficultySelect.addEventListener("change", () => {
    setDifficulty(state, difficultySelect.value);
  });

  difficultyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setDifficulty(state, button.dataset.difficulty);
    });
  });

  targetScoreInput?.addEventListener("change", () => {
    getTargetScore();
  });

  targetScoreInput?.addEventListener("input", () => {
    if (targetScoreInput.value !== "") getTargetScore();
  });

  targetScoreInput?.addEventListener("blur", getTargetScore);

  hapticToggle?.addEventListener("change", () => {
    const enabled = setHapticsEnabled?.(hapticToggle.checked);
    syncSystemToggleVisual(hapticToggle);
    showBanner(state, enabled ? "震動：開" : "震動：關", 850);
    if (enabled) haptic?.("toggle", { force: true });
  });

  initHaptics?.();
  syncFullscreenButton();
  syncSystemToggleVisual(soundToggle);
  syncSystemToggleVisual(hapticToggle);
  setCharacter?.("player", "fire");
  setCharacter?.("ai", "swap");
  selectCharacterPickSide?.("player");
  updateCharacterSelectionUI();

  window.addEventListener("resize", resizeGameRenderer);
  window.addEventListener("orientationchange", resizeGameRenderer);

  resizeGameRenderer();
  setDifficulty(state, "normal");
  resetMatch();
  requestAnimationFrame(tick);

  }
})();
