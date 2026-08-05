(() => {
  // Shared facade used by both desktop and mobile UI. The actual audio engine
  // remains centralized in feedback.js; no rendering-specific copy is made.
  function music() {
    return window.AirHockeyMusic || null;
  }

  window.AirHockeyMusicSelector = {
    open() { return music()?.openPicker?.(); },
    close() { return music()?.closePicker?.(); },
    select(trackId) { return music()?.selectTrack?.(trackId); },
    currentTrackId() { return music()?.getSelectedTrackId?.() || null; },
    enabled() { return Boolean(music()?.isEnabled?.()); },
  };
})();
