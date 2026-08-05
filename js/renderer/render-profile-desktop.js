(() => {
  const profiles = window.NeonRenderProfiles = window.NeonRenderProfiles || {};

  const freezeTier = (tier) => Object.freeze({
    ...tier,
    caps: Object.freeze({ ...tier.caps }),
  });

  profiles.desktop = Object.freeze({
    id: "desktop-auto",
    label: "AUTO-DESKTOP",
    mobile: false,
    defaultTier: "high",
    storageKey: "neonRenderAutoTierDesktopV87",

    app: Object.freeze({
      antialias: true,
      powerPreference: "high-performance",
    }),

    tiers: Object.freeze({
      ultra: freezeTier({
        id: "ultra",
        label: "Ultra",
        dprLimit: 2.6,
        minDpr: 1.5,
        maxRenderPixels: 7600000,
        caps: { fxScale: 1.18, particles: 430, sparks: 390, shockwaves: 26, ghosts: 24 },
      }),
      high: freezeTier({
        id: "high",
        label: "High",
        dprLimit: 2.2,
        minDpr: 1.35,
        maxRenderPixels: 6500000,
        caps: { fxScale: 1.1, particles: 360, sparks: 320, shockwaves: 22, ghosts: 20 },
      }),
      balanced: freezeTier({
        id: "balanced",
        label: "Balanced",
        dprLimit: 1.85,
        minDpr: 1.2,
        maxRenderPixels: 4800000,
        caps: { fxScale: 0.98, particles: 260, sparks: 220, shockwaves: 15, ghosts: 15 },
      }),
      safe: freezeTier({
        id: "safe",
        label: "Safe",
        dprLimit: 1.5,
        minDpr: 1,
        maxRenderPixels: 3200000,
        caps: { fxScale: 0.8, particles: 150, sparks: 115, shockwaves: 8, ghosts: 9 },
      }),
      emergency: freezeTier({
        id: "emergency",
        label: "Emergency",
        dprLimit: 1.2,
        minDpr: 1,
        maxRenderPixels: 2200000,
        caps: { fxScale: 0.64, particles: 80, sparks: 60, shockwaves: 4, ghosts: 5 },
      }),
    }),
  });
})();
