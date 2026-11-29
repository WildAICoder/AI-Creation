import { TOUR_DURATION } from '../animation/cameraTour.js';

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function initControls({
  tour,
  freeCtrl,
  audio,
  storm,
  beam,
  lighting,
  world,
  onAspectChange,
  onQualityChange,
  showToast,
}) {
  const appEl = document.getElementById('app');
  const frameEl = document.getElementById('viewport-frame');
  const captionEl = document.getElementById('shot-caption');
  const btnFreeMode = document.getElementById('btn-free-mode');
  const btnDirector = document.getElementById('btn-director');
  const directorPanel = document.getElementById('director-panel');
  const btnClosePanel = document.getElementById('btn-close-panel');

  const btnPlay = document.getElementById('btn-play');
  const btnRestart = document.getElementById('btn-restart');
  const scrubber = document.getElementById('tour-scrubber');
  const timeCur = document.getElementById('time-cur');
  const timeTot = document.getElementById('time-tot');
  const btnAudio = document.getElementById('btn-audio');
  const volSlider = document.getElementById('audio-volume');
  const btnAspect = document.getElementById('btn-aspect');
  const btnQuality = document.getElementById('btn-quality');
  const btnHideUI = document.getElementById('btn-hide-ui');
  const btnShowUI = document.getElementById('btn-show-ui');
  const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));

  // Director controls
  const btnLightning = document.getElementById('btn-lightning');
  const btnToggleDoor = document.getElementById('btn-toggle-door');
  const btnStokeFire = document.getElementById('btn-stoke-fire');
  const btnToggleRadio = document.getElementById('btn-toggle-radio');
  const ctrlStorm = document.getElementById('ctrl-storm');
  const ctrlBeam = document.getElementById('ctrl-beam');
  const ctrlFire = document.getElementById('ctrl-fire');
  const ctrlSpeed = document.getElementById('ctrl-speed');

  scrubber.max = String(TOUR_DURATION);
  timeTot.textContent = formatTime(TOUR_DURATION);

  let isVertical = false;
  const qualities = [
    { key: 'high', label: '高画质' },
    { key: 'medium', label: '中画质' },
    { key: 'low', label: '流畅模式' },
  ];
  let qIdx = 0;

  function syncPlayLabel() {
    const isTourPlaying = !freeCtrl.isActive() && tour.isPlaying();
    btnPlay.textContent = isTourPlaying ? '⏸ 暂停' : '▶ 播放';
    btnPlay.classList.toggle('primary', isTourPlaying);
    btnFreeMode.classList.toggle('primary', freeCtrl.isActive());
    btnFreeMode.textContent = freeCtrl.isActive() ? '🖱️ 自由视角中' : '🖱️ 鼠标自由视角';
  }

  function syncPresets() {
    const mode = freeCtrl.isActive() ? 'free' : tour.getMode();
    presetBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.preset === mode);
    });
  }

  function syncAudioButton() {
    const on = audio.isEnabled();
    btnAudio.textContent = on ? '🔊 声音' : '🔇 声音';
    btnAudio.classList.toggle('primary', on);
  }

  btnFreeMode.addEventListener('click', () => {
    if (freeCtrl.isActive()) {
      freeCtrl.disable();
      tour.setPreset('tour', false);
      showToast('已恢复自动导览');
    } else {
      freeCtrl.enable(false, tour.getCurrentLook());
      tour.setPlaying(false);
      showToast('🖱️ 自由视角 · 左键拖拽旋转 · 右键拖拽平移 · 滚轮缩放 · 双击聚焦');
    }
    syncPlayLabel();
    syncPresets();
  });

  btnDirector.addEventListener('click', () => {
    const open = directorPanel.classList.toggle('hidden');
    btnDirector.classList.toggle('primary', !open);
  });
  btnClosePanel.addEventListener('click', () => {
    directorPanel.classList.add('hidden');
    btnDirector.classList.remove('primary');
  });

  btnPlay.addEventListener('click', () => {
    if (freeCtrl.isActive()) {
      freeCtrl.disable();
      tour.setPlaying(true);
    } else {
      tour.setPlaying(!tour.isPlaying());
    }
    syncPlayLabel();
    syncPresets();
  });

  btnRestart.addEventListener('click', () => {
    freeCtrl.disable();
    world.setDoorOpen(true);
    tour.restart();
    syncPlayLabel();
    syncPresets();
  });

  scrubber.addEventListener('input', () => {
    freeCtrl.disable();
    tour.seek(parseFloat(scrubber.value));
    syncPresets();
    syncPlayLabel();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      freeCtrl.disable();
      if (btn.dataset.preset === 'tour') world.setDoorOpen(true);
      tour.setPreset(btn.dataset.preset, false);
      syncPlayLabel();
      syncPresets();
    });
  });

  btnAudio.addEventListener('click', () => {
    audio.toggle();
    syncAudioButton();
  });

  volSlider.addEventListener('input', () => {
    audio.setVolume(parseFloat(volSlider.value));
  });

  // Director interactive weather & prop actions
  btnLightning.addEventListener('click', () => {
    storm.triggerLightning(-1, 1.2);
    showToast('⚡ 远海闪电划破夜空');
  });

  btnToggleDoor.addEventListener('click', () => {
    const open = world.toggleDoor();
    showToast(open ? '🚪 小屋木门已敞开' : '🚪 小屋木门已合拢遮风');
  });

  btnStokeFire.addEventListener('click', () => {
    lighting.stokeFire();
    showToast('🔥 已向铸铁壁炉添柴拨火');
  });

  btnToggleRadio.addEventListener('click', () => {
    const on = audio.toggleRadio();
    world.setRadioVisual(on);
    syncAudioButton();
    showToast(on ? '📻 复古海事收音机已开启' : '📻 复古海事收音机已关闭');
  });

  ctrlStorm.addEventListener('input', () => {
    const v = parseFloat(ctrlStorm.value);
    storm.setStormIntensity(v);
    audio.setStormIntensity(v);
  });

  ctrlBeam.addEventListener('input', () => {
    beam.setSpeedScale(parseFloat(ctrlBeam.value));
  });

  ctrlFire.addEventListener('input', () => {
    const v = parseFloat(ctrlFire.value);
    lighting.setFireScale(v);
    audio.setFireScale(v);
  });

  ctrlSpeed.addEventListener('input', () => {
    freeCtrl.setSpeedScale(parseFloat(ctrlSpeed.value) / 7.5);
  });

  function setVerticalMode(v) {
    isVertical = v;
    frameEl.classList.toggle('vertical-mode', isVertical);
    btnAspect.textContent = isVertical ? '9:16 竖屏' : '16:9 横屏';
    btnAspect.classList.toggle('primary', isVertical);
    tour.setVertical(isVertical);
    onAspectChange(isVertical);
  }

  btnAspect.addEventListener('click', () => setVerticalMode(!isVertical));

  btnQuality.addEventListener('click', () => {
    qIdx = (qIdx + 1) % qualities.length;
    btnQuality.textContent = qualities[qIdx].label;
    onQualityChange(qualities[qIdx].key);
  });

  function setUIHidden(hidden) {
    appEl.classList.toggle('ui-hidden', hidden);
    btnShowUI.classList.toggle('hidden', !hidden);
  }

  btnHideUI.addEventListener('click', () => setUIHidden(true));
  btnShowUI.addEventListener('click', () => setUIHidden(false));

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (freeCtrl.isActive()) {
        freeCtrl.disable();
        tour.setPlaying(true);
      } else {
        tour.setPlaying(!tour.isPlaying());
      }
      syncPlayLabel();
      syncPresets();
    } else if (e.key === 'h' || e.key === 'H') {
      setUIHidden(!appEl.classList.contains('ui-hidden'));
    }
  });

  return {
    setVerticalMode,
    setUIHidden,
    syncAudioButton,
    updateHUD() {
      const t = tour.getTourTime();
      if (document.activeElement !== scrubber) {
        scrubber.value = t.toFixed(2);
      }
      timeCur.textContent = formatTime(t);
      captionEl.textContent = freeCtrl.isActive() ? '鼠标自由视角 · 左键旋转 / 右键平移 / 滚轮缩放' : tour.getCaption();
      syncPresets();
      syncPlayLabel();
    },
  };
}
