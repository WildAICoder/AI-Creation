import * as THREE from 'three';
import { rideTime } from '../timeline.js';

/**
 * A smoothly rotating wheel of warm Christmas Polaroid photographs inside the velvet lid.
 * The list comes from public/photos/photos.json so pictures can be swapped without code changes.
 * Cards gently counter-rotate to stay upright, pop forward warmly on hover, and open a lightbox on click.
 */
const CARD_W = 0.048;
const CARD_H = 0.060;
const RING_R = 0.088;
const MAX = 10;
const WHEEL_SPEED = 0.175; // calm, graceful silky rotation (~36s/revolution)
const FONT = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif';

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadManifest(base) {
  try {
    const res = await fetch(`${base}photos/photos.json`, { cache: 'no-cache' });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.photos || [];
    return list.slice(0, MAX);
  } catch {
    return [];
  }
}

function resolveSrc(base, src) {
  if (!src) return '';
  return /^(https?:)?\//.test(src) ? src : `${base}photos/${src}`;
}

function drawPlaceholder(g, x, y, s) {
  const grad = g.createLinearGradient(x, y, x + s, y + s);
  grad.addColorStop(0, '#f3d9b0');
  grad.addColorStop(1, '#d9a25e');
  g.fillStyle = grad;
  g.fillRect(x, y, s, s);
}

function drawCard(canvas, img, caption) {
  const W = 640;
  const H = Math.round((W * CARD_H) / CARD_W);
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  const m = 34;
  const top = 56;
  const size = W - m * 2;

  g.clearRect(0, 0, W, H);
  // Warm cream cotton Polaroid paper
  roundRect(g, 2, 2, W - 4, H - 4, 20);
  g.fillStyle = '#fbf4e7';
  g.fill();
  const paper = g.createLinearGradient(0, 0, W * 0.2, H);
  paper.addColorStop(0, 'rgba(255,252,245,0.65)');
  paper.addColorStop(0.65, 'rgba(232,206,166,0.14)');
  paper.addColorStop(1, 'rgba(182,142,96,0.28)');
  g.fillStyle = paper;
  g.fill();

  // Delicate warm gold outer paper edge
  g.strokeStyle = 'rgba(202, 162, 98, 0.52)';
  g.lineWidth = 4;
  g.stroke();

  if (img) {
    const k = Math.max(size / img.width, size / img.height);
    const w = img.width * k;
    const h = img.height * k;
    g.save();
    g.beginPath();
    g.rect(m, top, size, size);
    g.clip();
    g.drawImage(img, m + (size - w) / 2, top + (size - h) / 2, w, h);
    // subtle warm cozy photographic vignette inside the print
    const vig = g.createRadialGradient(m + size / 2, top + size / 2, size * 0.34, m + size / 2, top + size / 2, size * 0.72);
    vig.addColorStop(0, 'rgba(255, 226, 180, 0.04)');
    vig.addColorStop(1, 'rgba(32, 16, 6, 0.16)');
    g.fillStyle = vig;
    g.fillRect(m, top, size, size);
    g.restore();
  } else {
    drawPlaceholder(g, m, top, size);
  }

  // Crisp photo recess frame + subtle gold inner hairline
  g.strokeStyle = 'rgba(72, 46, 22, 0.42)';
  g.lineWidth = 3.5;
  g.strokeRect(m + 1.5, top + 1.5, size - 3, size - 3);

  // Crisp, warm dark-espresso serif caption
  g.fillStyle = '#3f2b19';
  g.font = `600 50px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let text = caption || '';
  const room = W - m * 2 - 12;
  if (g.measureText(text).width > room) {
    while (text.length > 1 && g.measureText(text + '…').width > room) text = text.slice(0, -1);
    text += '…';
  }
  g.fillText(text, W / 2, top + size + (H - top - size) / 2 + 2);

  // Translucent gold washi tape holding the Polaroid to the brass wheel
  g.save();
  g.translate(W / 2, 12);
  g.rotate(-0.03);
  const tape = g.createLinearGradient(-84, 0, 84, 0);
  tape.addColorStop(0, 'rgba(214,168,88,0.82)');
  tape.addColorStop(0.5, 'rgba(244,208,132,0.92)');
  tape.addColorStop(1, 'rgba(206,158,82,0.82)');
  g.fillStyle = tape;
  g.fillRect(-84, -16, 168, 42);
  g.restore();
}

function makeSoftShadowTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.filter = 'blur(12px)';
  g.fillStyle = 'rgba(0,0,0,0.44)';
  roundRect(g, 20, 20, 88, 88, 12);
  g.fill();
  return new THREE.CanvasTexture(c);
}

export async function createPhotoWheel({ lid, base }) {
  const entries = await loadManifest(base);
  const photos = [];
  for (const e of entries) {
    const src = resolveSrc(base, e.src);
    photos.push({ src, img: src ? await loadImage(src) : null, caption: e.caption || '' });
  }
  if (!photos.length) {
    for (let i = 0; i < 6; i++) photos.push({ src: '', img: null, caption: `照片 ${i + 1}` });
  }
  const n = photos.length;

  // lid-local three.js space: +Y runs into the lining, +Z is "up" along the opened lid
  const wheel = new THREE.Group();
  wheel.name = 'photo_wheel';
  wheel.position.set(0, 0.138, 0.165);
  wheel.rotation.x = Math.PI / 2;
  lid.add(wheel);

  const brass = new THREE.MeshStandardMaterial({ color: 0xe8bf6c, metalness: 1, roughness: 0.24, envMapIntensity: 1.7 });
  const RING_Z = -0.0022;
  // Double concentric heirloom brass rings
  const hoop = new THREE.Mesh(new THREE.TorusGeometry(RING_R, 0.0008, 10, 128), brass);
  hoop.position.z = RING_Z;
  wheel.add(hoop);
  const innerHoop = new THREE.Mesh(new THREE.TorusGeometry(RING_R * 0.46, 0.00045, 8, 96), brass);
  innerHoop.position.z = RING_Z - 0.0018;
  wheel.add(innerHoop);

  const boss = new THREE.Mesh(new THREE.SphereGeometry(0.0046, 16, 12), brass);
  boss.position.set(0, 0, -0.0125);
  wheel.add(boss);

  // Subtle warm golden micro-bulbs spaced around the brass wheel hoop
  const wheelBulbs = [];
  const wbGeo = new THREE.SphereGeometry(0.0012, 8, 6);
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    const tip = new THREE.Vector3(Math.cos(a) * RING_R, Math.sin(a) * RING_R, RING_Z);
    if (i % 2 === 0) {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.00038, 0.00038, boss.position.distanceTo(tip), 6),
        brass,
      );
      rod.position.copy(boss.position).add(tip).multiplyScalar(0.5);
      rod.quaternion.setFromUnitVectors(up, tip.clone().sub(boss.position).normalize());
      wheel.add(rod);
    }
    const wbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.15, 0.55) });
    const wb = new THREE.Mesh(wbGeo, wbMat);
    wb.position.set(Math.cos(a) * (RING_R + 0.001), Math.sin(a) * (RING_R + 0.001), RING_Z + 0.0008);
    wheel.add(wb);
    wheelBulbs.push({ mat: wbMat, phase: i * 1.1 });
  }

  const geo = new THREE.PlaneGeometry(CARD_W, CARD_H);
  const shadowGeo = new THREE.PlaneGeometry(CARD_W * 1.18, CARD_H * 1.18);
  const shadowTex = makeSoftShadowTex();
  const pinGeo = new THREE.SphereGeometry(0.0014, 12, 8);

  const cards = photos.map((photo, i) => {
    const canvas = document.createElement('canvas');
    drawCard(canvas, photo.img, photo.caption);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const card = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.45 }));
    const a = (i / n) * Math.PI * 2 + Math.PI / 2;
    card.position.set(Math.cos(a) * RING_R, Math.sin(a) * RING_R, i % 2 ? 0.0018 : 0.0002);
    card.userData.photo = photo;
    card.userData.index = i;
    card.userData.hover = 0;
    card.userData.z = card.position.z;
    wheel.add(card);

    // soft warm drop-shadow behind each Polaroid for depth
    const sh = new THREE.Mesh(
      shadowGeo,
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.72 }),
    );
    sh.position.set(0.0012, -0.0014, -0.0009);
    card.add(sh);

    const pin = new THREE.Mesh(pinGeo, brass);
    pin.position.set(0, CARD_H / 2 - 0.0018, 0.0012);
    card.add(pin);
    return card;
  });

  return {
    group: wheel,
    cards,
    cardOf(obj) {
      for (let o = obj; o; o = o.parent) if (o.userData.photo) return o;
      return null;
    },
    /** Pure deterministic function of timeline t so live playback and 60fps capture stay identical and silky. */
    update(t, dt, mix, hoverIndex = -1, openGlow = 1) {
      // Starts smoothly as the lid opens (following rideTime), rotating at a graceful readable pace
      const angle = rideTime(t, 3.2, 3.4) * WHEEL_SPEED;
      wheel.rotation.z = angle;

      // Keep Polaroid colors warm and legible without washing out
      const baseBright = 0.94 + 0.16 * mix;
      for (const c of cards) {
        const u = c.userData;
        const targetHover = u.index === hoverIndex ? 1 : 0;
        u.hover = dt > 0 ? u.hover + (targetHover - u.hover) * Math.min(1, dt * 11) : targetHover;
        // Counter-rotate smoothly with a subtle organic swing sway on hover
        const sway = 0.022 * Math.sin(t * 0.9 + u.index * 1.15);
        c.rotation.z = -angle + sway * (1 - 0.6 * u.hover);
        c.scale.setScalar(1 + 0.16 * u.hover);
        c.position.z = u.z + 0.0055 * u.hover;
        c.material.color.setScalar(baseBright + 0.24 * u.hover);
      }
      for (const wb of wheelBulbs) {
        const tw = 0.72 + 0.28 * Math.sin(t * 2.3 + wb.phase);
        const k = openGlow * tw * (0.9 + 0.6 * mix);
        wb.mat.color.setRGB(1.65 * k, 1.22 * k, 0.56 * k);
      }
    },
  };
}
