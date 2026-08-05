// 角色 AI 操作個性檔（獨立檔案，不動原本 main.js 的核心邏輯）
// ------------------------------------------------------------------
// 目的：讓 AI 對手的「移動手感」「出手力道」「大絕招時機」跟角色故事設定
//       （character-stories.js 的 personality / stats）呈現一致的操作風格。
//
// 設計原則：
// - 這支檔案只「提供係數與判斷函式」，實際套用在 main.js 的三個既有掛鉤點：
//     1) moveAI()      -> 移動手感（速度/反應/誤差/預判/晃動頻率）
//     2) collidePaddle() -> 擊球力道（strike）
//     3) addRage() + rage 更新迴圈 -> 大絕招施放時機（快攻 / 蓄勢 / 等待戰機）
// - 找不到對應角色或這支檔案沒載入時，main.js 會自動 fallback 回原本的
//   難度預設值，所以就算刪掉這支檔案，遊戲仍然可以正常運作（不會炸掉）。
// - 所有倍率都是「乘在難度基礎值上」，難度（easy/normal/hard）仍然決定
//   AI 的整體強弱，這支檔案只決定「同樣強度下，AI 怎麼表現個性」。

(() => {
  // ai.wobble 的頻率倍率：數字越大，AI 手感越「不穩/飄」；越小越「穩重機械」。
  // errorMul：晃動誤差倍率，越大越容易手滑，但也代表更有攻擊性地搶進。
  // reactionMul：跟上球的反應速度倍率。
  // predictMul：預判幾格外的球路，數字越大代表算得越遠、越精準。
  // strikeMul：擊球出力倍率。
  const PROFILES = {
    // 1｜弗雷姆・熔岩光束｜暴烈、直率、好勝
    // 不試探、不退縮，永遠壓在最前面，越輸越衝，出手力道也是六人中最重的。
    fire: {
      wobbleFreqMul: 1.55,
      speedMul: 1.08,
      reactionMul: 1.15,
      errorMul: 1.05,
      predictMul: 0.9,
      strikeMul: 1.12,
      tactics: { defendYRatio: 0.255, attackRangeBonus: 145, attackDepth: 1.0, centerBias: 0.02, feintX: 0, holdDeadzone: 0 },
      // 落後時：手更急、误差變大（求快不求穩），但反應更衝
      losing: { errorMul: 1.35, reactionMul: 1.2, strikeMul: 1.18 },
      // 大絕招：滿怒幾乎立刻打出去，他厭惡等待
      ultDelay: { base: [12, 30], losing: [4, 12] },
      opportune: () => true, // 從不等待戰機，滿了就用
    },

    // 2｜席夫特・量子換位｜冷靜、神祕、擅長算計
    // 不搶快、不正面拚，越接近敗局越危險——落後時反而算得更準、更穩。
    swap: {
      wobbleFreqMul: 0.55,
      speedMul: 0.92,
      reactionMul: 0.85,
      errorMul: 0.85,
      predictMul: 1.15,
      strikeMul: 0.85,
      tactics: { defendYRatio: 0.22, attackRangeBonus: 45, attackDepth: 0.82, centerBias: 0.18, feintX: 0, holdDeadzone: 5 },
      // 落後時：誤差不升反降、預判拉更高，展現「越輸越銳利」的算計感
      losing: { errorMul: 0.55, predictMul: 1.35, reactionMul: 1.05 },
      // 大絕招：平常刻意拖延；落後時幾乎馬上換位翻盤
      ultDelay: { base: [90, 160], losing: [8, 20] },
      opportune: () => true,
    },

    // 3｜梅崔克斯・矩陣修復｜高傲、沉著、重視秩序
    // 極度保守、優先防守，動作誤差全六人最小；只有己方牆真的出現破口才會出手。
    matrix: {
      wobbleFreqMul: 0.35,
      speedMul: 0.88,
      reactionMul: 0.95,
      errorMul: 0.55,
      predictMul: 1.0,
      strikeMul: 0.75,
      tactics: { defendYRatio: 0.195, attackRangeBonus: -35, attackDepth: 0.7, centerBias: 0.28, feintX: 0, holdDeadzone: 8 },
      // 即使落後，情緒也幾乎不受影響——秩序不容崩塌
      losing: { errorMul: 0.6, reactionMul: 1.0, strikeMul: 0.75 },
      ultDelay: { base: [40, 70], losing: [40, 70] },
      // 大絕招是「修復」，等到己方牆確實出現損傷才用，不然就是浪費
      opportune: (ctx) => (ctx.ownWallRemaining ?? ctx.totalBricks) < ctx.totalBricks * 0.9,
    },

    // 4｜艾可・影分身術｜敏捷、挑釁、帶有自我懷疑
    // 六人中晃動最劇烈、最不規則（假動作、戲弄感），場面越混亂她出手越積極。
    clone: {
      wobbleFreqMul: 2.1,
      speedMul: 1.15,
      reactionMul: 1.1,
      errorMul: 1.15,
      predictMul: 1.0,
      strikeMul: 1.05,
      tactics: { defendYRatio: 0.245, attackRangeBonus: 120, attackDepth: 0.96, centerBias: 0.03, feintX: 58, feintSpeed: 2.35, holdDeadzone: 0 },
      losing: { errorMul: 1.2, reactionMul: 1.15, strikeMul: 1.1 },
      ultDelay: { base: [20, 45], losing: [10, 25] },
      // 場面越混亂（雙方牆都有明顯損傷）她越想出手；否則稍微等一下
      opportune: (ctx) => {
        const total = ctx.totalBricks || 1;
        const ownDamage = 1 - (ctx.ownWallRemaining ?? total) / total;
        const oppDamage = 1 - (ctx.opponentWallRemaining ?? total) / total;
        return ownDamage + oppDamage > 0.25;
      },
    },

    // 5｜葛利奇・駭客毒素｜無情、詭異、具有強烈控制欲
    // 動作平滑、幾乎沒有情緒波動；大絕的價值在「偷怒氣」，所以會等對手怒氣夠高才動手。
    virus: {
      wobbleFreqMul: 0.4,
      speedMul: 1.0,
      reactionMul: 1.05,
      errorMul: 0.75,
      predictMul: 1.05,
      strikeMul: 0.95,
      tactics: { defendYRatio: 0.215, attackRangeBonus: 55, attackDepth: 0.84, centerBias: 0.12, mirrorPlayerX: 0.2, feintX: 0, holdDeadzone: 4 },
      // 落後也不慌，情緒零波動是他無情性格的體現
      losing: { errorMul: 0.75, reactionMul: 1.05, strikeMul: 0.95 },
      ultDelay: { base: [30, 60], losing: [30, 60] },
      // 對手怒氣值越高，偷得越多——優先等對手怒氣夠豐厚再動手
      opportune: (ctx) => (ctx.opponentRageRatio ?? 1) >= 0.35,
    },

    // 6｜沃伊德・蟲洞轟炸｜沉默、耐心、精準殘酷
    // 移動次數少、長時間觀察；誤差最小、預判最遠，只鎖定磚塊密集區才出手。
    sniper: {
      wobbleFreqMul: 0.25,
      speedMul: 0.95,
      reactionMul: 0.8,
      errorMul: 0.5,
      predictMul: 1.3,
      strikeMul: 1.1,
      tactics: { defendYRatio: 0.205, attackRangeBonus: 15, attackDepth: 0.76, centerBias: 0.08, feintX: 0, holdDeadzone: 14 },
      losing: { errorMul: 0.6, reactionMul: 0.95, strikeMul: 1.15 },
      ultDelay: { base: [55, 95], losing: [30, 55] },
      // 對手磚牆要有足夠密度（>=4顆）才「值得」貼臉轟炸，否則寧可再等
      opportune: (ctx) => (ctx.opponentWallRemaining ?? 99) >= 4,
    },
  };

  const DEFAULT_PROFILE = {
    wobbleFreqMul: 1,
    speedMul: 1,
    reactionMul: 1,
    errorMul: 1,
    predictMul: 1,
    strikeMul: 1,
    tactics: { defendYRatio: 0.22, attackRangeBonus: 0, attackDepth: 0.82, centerBias: 0, feintX: 0, holdDeadzone: 0 },
    losing: {},
    ultDelay: { base: [50, 110], losing: [50, 110] },
    opportune: () => true,
  };

  function getProfile(characterId) {
    return PROFILES[characterId] || DEFAULT_PROFILE;
  }

  // 給 moveAI() 用：把難度基礎值（aiSpeed/reaction/error/predict）跟角色個性倍率混合。
  function getMovementProfile(characterId, baseDiff, ctx = {}) {
    if (!baseDiff) return baseDiff;
    const profile = getProfile(characterId);
    const losing = Boolean(ctx.losing);
    const l = losing ? profile.losing || {} : {};

    return {
      aiSpeed: baseDiff.aiSpeed * (profile.speedMul ?? 1),
      reaction: baseDiff.reaction * (l.reactionMul ?? profile.reactionMul ?? 1),
      error: baseDiff.error * (l.errorMul ?? profile.errorMul ?? 1),
      predict: Math.max(1, Math.round(baseDiff.predict * (l.predictMul ?? profile.predictMul ?? 1))),
      strike: baseDiff.strike, // strike 另外由 getStrikeMultiplier 處理，避免重複套用
      wobbleFreqMul: profile.wobbleFreqMul ?? 1,
    };
  }

  // 給 collidePaddle() 用：擊球出力倍率。
  function getStrikeMultiplier(characterId, baseStrike, ctx = {}) {
    if (typeof baseStrike !== "number") return baseStrike;
    const profile = getProfile(characterId);
    const losing = Boolean(ctx.losing);
    const l = losing ? profile.losing || {} : {};
    return baseStrike * (l.strikeMul ?? profile.strikeMul ?? 1);
  }

  // 角色專屬站位與追球策略；只改變「怎麼打」，不取代難度基礎值。
  function getTacticalProfile(characterId) {
    const profile = getProfile(characterId);
    return { ...DEFAULT_PROFILE.tactics, ...(profile.tactics || {}) };
  }

  // 給 addRage() 用：怒氣滿了之後，要等多久才真的放大絕（模擬「性格急/穩」）。
  function getUltReleaseDelay(characterId, ctx = {}) {
    const profile = getProfile(characterId);
    const range = (Boolean(ctx.losing) && profile.ultDelay?.losing) || profile.ultDelay?.base || [50, 110];
    const [min, max] = range;
    return min + Math.random() * (max - min);
  }

  // 給 rage 更新迴圈用：判斷「現在是不是值得放大絕的時機」。
  // 回傳 false 時，main.js 會讓倒數暫停（等待戰機），不會強制卡死——
  // main.js 那端有加保險：等太久還是會強制放出來，避免 AI 卡住不出招。
  function isOpportuneToRelease(characterId, ctx = {}) {
    const profile = getProfile(characterId);
    try {
      return Boolean(profile.opportune ? profile.opportune(ctx) : true);
    } catch (err) {
      return true;
    }
  }

  window.AirHockeyCharacterAI = {
    PROFILES,
    getMovementProfile,
    getStrikeMultiplier,
    getTacticalProfile,
    getUltReleaseDelay,
    isOpportuneToRelease,
  };
})();
