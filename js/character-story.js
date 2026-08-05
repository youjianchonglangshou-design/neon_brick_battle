// 角色故事與能力值集中區
// - CHARACTER_STORIES：音樂試聽選單中的人物性格、背景故事與能力值。
// - 日後新增或調整文案、能力條時，只需要修改這支檔案。

(() => {
  const STAT_LABELS = {
    destruction: "破壞能力",
    rage: "積怒速度",
    control: "局勢控制",
    comeback: "翻盤潛力",
    difficulty: "易上手度",
  };

  const CHARACTER_STORIES = {
    fire: {
      id: "fire",
      portrait: "js/media/vs/fire.jpg",
      track: "Copper Skin",
      personality: "暴烈、直率、好勝",
      story: "曾是熔核城的鎮壓兵，在反應爐暴走事故中與高熱能源共生。脾氣如火焰般直接，厭惡試探與退縮；對他而言，最好的戰術，就是在敵人反應以前將整面防線燒穿。",
      stats: { destruction: 10, rage: 7, control: 2, comeback: 6, difficulty: 8 },
    },
    swap: {
      id: "swap",
      portrait: "js/media/vs/swap.jpg",
      track: "Break the Grid",
      personality: "冷靜、神祕、擅長算計",
      story: "來自一條已被抹除的量子時間線，能同時看見戰場的數種結局。從不正面爭奪優勢，而是悄悄交換彼此的位置，讓敵人親自承受自己造成的破口。越接近敗局，席夫特越危險。",
      stats: { destruction: 2, rage: 6, control: 10, comeback: 10, difficulty: 4 },
    },
    matrix: {
      id: "matrix",
      portrait: "js/media/vs/matrix.jpg",
      track: "The Queen Remains",
      personality: "高傲、沉著、重視秩序",
      story: "舊世界防衛矩陣的最後設計者，將每一道裂痕都視為必須修正的錯誤。即使防線只剩最後一角，她仍會冷靜重建牆體、封鎖破口，直到混亂的戰局重新回到自己的掌控之中。",
      stats: { destruction: 1, rage: 6, control: 7, comeback: 9, difficulty: 9 },
    },
    clone: {
      id: "clone",
      portrait: "js/media/vs/clone.jpg",
      track: "The Heart of the Rain",
      personality: "敏捷、挑釁、帶有自我懷疑",
      story: "原為高速偵察計畫的實驗體，意識卻在事故中被分割進無數殘影，連她自己也無法確定誰才是真身。平時冷淡寡言，戰鬥時卻喜歡戲弄敵人；場面越混亂，她的存在便越清晰。",
      stats: { destruction: 8, rage: 10, control: 6, comeback: 7, difficulty: 5 },
    },
    virus: {
      id: "virus",
      portrait: "js/media/vs/virus.jpg",
      track: "Fatal Surge",
      personality: "無情、詭異、具有強烈控制欲",
      story: "被廢棄的戰術 AI，在病毒資料庫中意外甦醒，並開始將人類情緒視為可竊取的能源。它沒有憤怒，也沒有憐憫，只會冷靜污染操作、吞噬怒氣，觀察對手如何在失控之中逐步崩解。",
      stats: { destruction: 4, rage: 9, control: 9, comeback: 8, difficulty: 3 },
    },
    sniper: {
      id: "sniper",
      portrait: "js/media/vs/sniper.jpg",
      track: "Architect of Ruin",
      personality: "沉默、耐心、精準殘酷",
      story: "曾是星際封鎖線上的零距離狙擊手，失蹤於黑洞事故後，以蟲洞獵人的身分再次現身。他從不浪費任何一次攻擊，也不急著追逐目標；只要弱點被標記，下一擊便會從最不可能的位置降臨。",
      stats: { destruction: 8, rage: 8, control: 7, comeback: 8, difficulty: 7 },
    },
  };

  window.AirHockeyCharacterStories = {
    STAT_LABELS,
    CHARACTER_STORIES,
  };
})();
