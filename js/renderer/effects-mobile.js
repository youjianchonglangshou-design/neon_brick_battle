(() => {
  const effects = window.NeonRenderEffects = window.NeonRenderEffects || {};

  effects.mobile = Object.freeze({
    ultra: Object.freeze({
      glowRings: 7, brickGlowRings: 7, pickupGlowRings: 4,
      bgDots: true, scanBand: true, territoryWash: false,
      trail: true, buffs: true, powerBursts: true, decoys: false, paddleExtras: true,
    }),
    high: Object.freeze({
      glowRings: 6, brickGlowRings: 6, pickupGlowRings: 4,
      bgDots: true, scanBand: true, territoryWash: false,
      trail: true, buffs: true, powerBursts: true, decoys: false, paddleExtras: true,
    }),
    balanced: Object.freeze({
      glowRings: 4, brickGlowRings: 4, pickupGlowRings: 3,
      bgDots: true, scanBand: false, territoryWash: false,
      trail: true, buffs: true, powerBursts: true, decoys: false, paddleExtras: true,
    }),
    safe: Object.freeze({
      glowRings: 3, brickGlowRings: 3, pickupGlowRings: 2,
      bgDots: false, scanBand: false, territoryWash: false,
      trail: true, buffs: true, powerBursts: true, decoys: false, paddleExtras: false,
    }),
    emergency: Object.freeze({
      glowRings: 2, brickGlowRings: 2, pickupGlowRings: 1,
      bgDots: false, scanBand: false, territoryWash: false,
      trail: false, buffs: true, powerBursts: false, decoys: false, paddleExtras: false,
    }),
  });
})();
