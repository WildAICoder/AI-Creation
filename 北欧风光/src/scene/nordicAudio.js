/**
 * Nordic Aurora Night Ambient BGM Controller
 * Streams `./nordic_aurora_bgm.mp3` (84s seamless-looping 48kHz stereo Nordic ambient score)
 * with smooth exponential fade-in/fade-out, browser autoplay unlock on first gesture,
 * live volume control, and `M` mute toggle.
 */
export function createNordicAudio({
  url = './nordic_aurora_bgm.mp3',
  initialVolume = 0.65,
  onStateChange = () => {},
} = {}) {
  const audio = new Audio(url);
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.0;

  let userWantsPlaying = true;
  let isPlaying = false;
  let waitingForGesture = false;
  let targetVolume = initialVolume;
  let currentVolume = 0.0;

  function emit() {
    onStateChange({ isPlaying, waitingForGesture, userWantsPlaying, volume: targetVolume });
  }

  async function tryStart() {
    if (!userWantsPlaying) return false;
    try {
      await audio.play();
      isPlaying = true;
      waitingForGesture = false;
      emit();
      return true;
    } catch {
      // Standard browser autoplay policy: wait gracefully for first pointer/key gesture
      isPlaying = false;
      waitingForGesture = true;
      emit();
      return false;
    }
  }

  function unlockOnGesture(e) {
    if (!waitingForGesture || !userWantsPlaying) return;
    // Let the dedicated #btn-audio button handle its own click without double-toggling
    if (e?.target?.closest && e.target.closest('#btn-audio')) return;
    if (e?.type === 'keydown' && e.key?.toLowerCase() === 'm') return;
    tryStart().then((started) => {
      if (started) {
        window.removeEventListener('pointerdown', unlockOnGesture);
        window.removeEventListener('keydown', unlockOnGesture);
      }
    });
  }

  window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
  window.addEventListener('keydown', unlockOnGesture, { passive: true });

  // Attempt subtle autoplay on load; falls back smoothly to first user interaction if blocked
  tryStart();

  async function toggle() {
    if (isPlaying) {
      userWantsPlaying = false;
      waitingForGesture = false;
      isPlaying = false;
      emit();
    } else {
      userWantsPlaying = true;
      await tryStart();
    }
    return isPlaying;
  }

  function setVolume(vol) {
    targetVolume = Math.max(0, Math.min(1, Number(vol)));
    emit();
  }

  // Called every frame from main animation loop for buttery zero-click volume fades
  function update(delta) {
    const desired = isPlaying ? targetVolume : 0.0;
    const speed = isPlaying ? 2.2 : 5.5;
    const alpha = 1 - Math.exp(-speed * delta);
    currentVolume += (desired - currentVolume) * alpha;

    if (Math.abs(currentVolume - desired) < 0.002) {
      currentVolume = desired;
    }

    audio.volume = Math.max(0, Math.min(1, currentVolume));

    // Pause underlying audio element only after smooth fade-out finishes
    if (!isPlaying && currentVolume <= 0.002 && !audio.paused) {
      audio.pause();
    }
  }

  return {
    audio,
    toggle,
    setVolume,
    tryStart,
    update,
    isPlaying: () => isPlaying,
  };
}
