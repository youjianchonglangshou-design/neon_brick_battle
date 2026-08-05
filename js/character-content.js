// 角色資料集中區
// - CHARACTER_DATA：選角畫面的角色名稱、定位、描述、顏色、技能類型、怒氣倍率 rageProfile。
// - ULT_PRESENTATION：大絕招黑屏 HUD 的英文標題、台詞、視覺效果代號。
// 日後只改文案、角色色、rageProfile，優先改這支檔案。

(() => {
  const CHARACTER_IDS = ["fire", "swap", "matrix", "clone", "virus", "sniper"];

  const CHARACTER_DATA = {
    fire: {
      id: "fire",
      no: 1,
      codename: "弗雷姆",
      role: "火力型",
      name: "熔岩光束",
      ultName: "隨機光束掃射",
      type: "directAttack",
      primary: "#ff5a2f",
      secondary: "#ffc94d",
      dark: "#3a1400",
      rageProfile: { attackBrick: 1.05, takeBrickDamage: 1.00, save: 1.00, attackGate: 1.00, takeGatePressure: 1.00 },
      short: "穩定破壞 4～6 顆磚，平均 5 顆。",
      desc: "新手友善的直接攻擊型，滿怒後發射隨機光束掃射對手磚牆。",
    },
    swap: {
      id: "swap",
      no: 2,
      codename: "席夫特",
      role: "逆轉型",
      name: "量子換位",
      ultName: "陣地強制互換",
      type: "fieldSwap",
      primary: "#7b61ff",
      secondary: "#d9d0ff",
      dark: "#170026",
      rageProfile: { attackBrick: 0.75, takeBrickDamage: 1.25, save: 1.00, attackGate: 0.75, takeGatePressure: 1.20 },
      short: "雙方磚牆現存陣列狀態瞬間對調，怒氣滿即可再次使用。",
      desc: "不直接造成傷害，但能把雙方牆體形狀交換。施放方原有道具帶到對方牆上保留；對手換來的特殊標記清除。若我方磚塊數量比對手多，啟動大絕招會改為將對手磚塊隨機全部集中到左側或右側。",
    },
    matrix: {
      id: "matrix",
      no: 3,
      codename: "梅崔克斯",
      role: "防禦型",
      name: "矩陣修復",
      ultName: "矩陣修復補血",
      type: "defenseRepair",
      primary: "#24e38a",
      secondary: "#ffd85a",
      dark: "#03261a",
      rageProfile: { attackBrick: 0.80, takeBrickDamage: 1.00, save: 1.00, attackGate: 0.80, takeGatePressure: 1.00, gold: 1.00 },
      short: "修復缺損最多的一排，生成 2～3 顆金磚回怒。",
      desc: "防禦續航型。修復己方牆體並布置邊緣金磚；金磚被對手打破時依金磚倍率回怒，自毀金磚不回怒。",
    },
    clone: {
      id: "clone",
      no: 4,
      codename: "艾可",
      role: "分身型",
      name: "影分身術",
      ultName: "影分身術攻擊",
      type: "cloneAttack",
      primary: "#9ffcff",
      secondary: "#38e8ff",
      dark: "#002b35",
      rageProfile: { attackBrick: 1.25, takeBrickDamage: 1.00, save: 1.25, attackGate: 1.20, takeGatePressure: 1.00 },
      short: "額外分裂 4 顆分身球，一律朝對手半場散射。",
      desc: "高風險高速型。發動時無論黃球原本朝向哪裡，真身與分身都會朝對手半場分散；每顆分身最多破壞 1 顆磚，打掉敵方磚額外固定 +8 怒氣。",
    },
    virus: {
      id: "virus",
      no: 5,
      codename: "葛利奇",
      role: "干擾型",
      name: "駭客毒素",
      ultName: "駭客神經毒素",
      type: "neuroHack",
      primary: "#ff4db8",
      secondary: "#8cff3a",
      dark: "#2a001c",
      rageProfile: { attackBrick: 1.00, takeBrickDamage: 0.95, save: 1.20, attackGate: 1.00, takeGatePressure: 1.00 },
      short: "反轉對手操作，感染病毒磚，並吸取對手當前 25% 怒氣。",
      desc: "干擾連鎖型。讓對手 2.2 秒控制反轉，球拍碰球失準，感染病毒磚；每次發動大絕會把對手當前 25% 怒氣吸過來，病毒裂解成功固定 +5 怒氣。",
    },
    sniper: {
      id: "sniper",
      no: 6,
      codename: "沃伊德",
      role: "狙擊型",
      name: "蟲洞轟炸",
      ultName: "蟲洞零距轟炸",
      type: "wormholeStrike",
      primary: "#2d5bff",
      secondary: "#090015",
      dark: "#02000b",
      rageProfile: { attackBrick: 1.15, takeBrickDamage: 0.90, save: 1.00, attackGate: 1.15, takeGatePressure: 0.90 },
      short: "黑洞吸球，鎖定磚塊密集區貼臉轟炸 3～4 顆。",
      desc: "精準攻擊型。破壞數低於火力型，但會鎖定對手密集磚區，不浪費傷害。",
    },
  };

  const ULT_PRESENTATION = {
    fire: {
      title: "RAGE BEAM",
      quotes: ["沒有牆擋得住我。","熔爐，開到極限。","連防線一起融掉。","讓它燒穿。","這一擊，只剩灰。"],
      effect: "beam",
    },
    swap: {
      title: "FIELD REVERSAL",
      quotes: ["結局，換邊了。", "你站錯位置了。", "規則重新排列。", "敗局，送還給你。", "這片戰場，現在歸我。"],
      effect: "quantum",
    },
    matrix: {
      title: "DEFENSE PATCH",
      quotes: ["秩序不容崩塌。", "女王仍在。", "裂痕，全部封鎖。", "矩陣，重建防線。", "防線，重新升起。"],
      effect: "matrix",
    },
    clone: {
      title: "PHANTOM CLONES",
      quotes: ["你看到的，不是我。", "再猜一次。", "雨裡沒有真身。", "你追上的，只是殘影。", "我從沒站在那裡。"],
      effect: "clone",
    },
    virus: {
      title: "SYSTEM CORRUPT",
      quotes: ["錯誤已寫入。", "感染完成。", "崩潰不是意外。", "你的系統，現在屬於我。", "我，就是崩潰本身。"],
      effect: "virus",
    },
    sniper: {
      title: "ZERO-RANGE BOMBARD",
      quotes: ["座標確認。", "毀滅已校準。", "蟲洞，對準弱點。", "這不是轟炸，是設計。", "你的終點，在這裡。"],
      effect: "wormhole",
    },
  };

  window.AirHockeyCharacters = {
    CHARACTER_IDS,
    CHARACTER_DATA,
  };
  window.AirHockeyUltimatePresentation = ULT_PRESENTATION;
})();
