(() => {
  const profiles = window.NeonRenderProfiles = window.NeonRenderProfiles || {};

  const freezeTier = (tier) => Object.freeze({
    ...tier,
    caps: Object.freeze({ ...tier.caps }),
  });

  profiles.mobile = Object.freeze({
    id: "mobile-auto",
    label: "AUTO-MOBILE",
    mobile: true,
    defaultTier: "balanced",
    storageKey: "neonRenderAutoTierMobileV87",

    app: Object.freeze({
      antialias: false,
      powerPreference: "high-performance",
    }),

    tiers: Object.freeze({
      ultra: freezeTier({
        id: "ultra",
        label: "Ultra",
        dprLimit: 2.25,
        minDpr: 1.5,
        maxRenderPixels: 3000000,
        caps: { fxScale: 1.08, particles: 320, sparks: 280, shockwaves: 18, ghosts: 18 },
      }),
      high: freezeTier({
        id: "high",
        label: "High",
        dprLimit: 2.0,
        minDpr: 1.45,
        maxRenderPixels: 2400000,
        caps: { fxScale: 1.0, particles: 250, sparks: 220, shockwaves: 14, ghosts: 15 },
      }),
      balanced: freezeTier({
        id: "balanced",
        label: "Balanced",
        dprLimit: 1.75,
        minDpr: 1.35,
        maxRenderPixels: 1800000,
        caps: { fxScale: 0.92, particles: 180, sparks: 140, shockwaves: 10, ghosts: 10 },
      }),
      safe: freezeTier({
        id: "safe",
        label: "Safe",
        dprLimit: 1.5,
        minDpr: 1.2,
        maxRenderPixels: 1350000,
        caps: { fxScale: 0.78, particles: 110, sparks: 85, shockwaves: 6, ghosts: 7 },
      }),
      emergency: freezeTier({
        id: "emergency",
        label: "Emergency",
        dprLimit: 1.2,
        minDpr: 1,
        maxRenderPixels: 950000,
        caps: { fxScale: 0.62, particles: 60, sparks: 45, shockwaves: 3, ghosts: 4 },
      }),
    }),
  });
})();
