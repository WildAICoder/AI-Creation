import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {PAL, MONO, SANS, getSpectrumBands, getBeatPulse, ease, snappy} from '../theme';
import {SceneDef, sceneAt} from '../data/timeline';

export const worldPal = (w: SceneDef['world']) => (w.startsWith('pop') ? PAL.obsidian : PAL[w]);
const POP: Record<string, string> = {
  pop1: 'linear-gradient(135deg,#D4604A,#DD8450)',
  pop2: 'linear-gradient(135deg,#4A5CC8,#7E55C4 55%,#C45F96)',
  pop3: 'linear-gradient(135deg,#D8505C,#E0953C)',
  pop4: 'linear-gradient(160deg,#DB5F4F 0%,#E58450 55%,#E8AE55 100%)',
};

export const Stage: React.FC<{scene: SceneDef}> = ({scene}) => {
  const p = worldPal(scene.world);
  const pop = POP[scene.world];
  return (
    <AbsoluteFill style={{background: pop ?? p.bg}}>
      {!pop && (
        <>
          <AbsoluteFill style={{backgroundImage: `linear-gradient(${p.grid} 1px,transparent 1px),linear-gradient(90deg,${p.grid} 1px,transparent 1px)`, backgroundSize: '48px 48px'}} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at 50% 45%, ${p.glow}, transparent 70%)`}} />
        </>
      )}
    </AbsoluteFill>
  );
};

export const CutFlash: React.FC<{local: number; light?: boolean}> = ({local, light}) => {
  const o = ease(local, 0, 6, 0.16, 0);
  return <AbsoluteFill style={{background: light ? '#fff' : '#fff', opacity: o, pointerEvents: 'none'}} />;
};

export const TopHUD: React.FC<{scene: SceneDef; local: number}> = ({scene, local}) => {
  const p = worldPal(scene.world);
  const light = scene.world === 'cream' || scene.world === 'pastel';
  const pop = scene.world.startsWith('pop');
  const fg = light ? '#1A1D24' : '#fff';
  const prog = Math.min(1, local / (scene.e - scene.s - 8));
  const h = scene.hud!;
  return (
    <>
      <div style={{position: 'absolute', left: 56, top: 44, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 22, color: fg, opacity: 0.92, whiteSpace: 'nowrap'}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: pop ? '#fff' : p.accent, boxShadow: `0 0 12px ${p.accent}`}} />
        <span style={{letterSpacing: 2, fontWeight: 700}}>{scene.code}</span>
        <span style={{fontFamily: SANS, opacity: 0.8}}>· {scene.zh}</span>
      </div>
      <div style={{position: 'absolute', right: 56, top: 34, width: 320, padding: '14px 18px', borderRadius: 16, background: 'rgba(16,18,24,0.9)', border: '1px solid rgba(255,255,255,0.14)', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.25)'}}>
        <div style={{fontFamily: MONO, fontSize: 14, color: '#9AA0AE', letterSpacing: 1, whiteSpace: 'nowrap'}}>{h.k}</div>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, margin: '2px 0 6px', whiteSpace: 'nowrap'}}>{h.v(ease(local, 0, 40))}</div>
        <div style={{height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.12)'}}>
          <div style={{width: `${ease(local, 0, 40) * 100}%`, height: 5, borderRadius: 3, background: `linear-gradient(90deg,${p.spec[0]},${p.spec[1]})`}} />
        </div>
        <div style={{fontFamily: SANS, fontSize: 16, color: '#C9CEDA', marginTop: 8, whiteSpace: 'nowrap'}}>{h.cap}</div>
      </div>
    </>
  );
};

export const SpectrumBar: React.FC<{scene: SceneDef}> = ({scene}) => {
  const f = useCurrentFrame();
  const bands = getSpectrumBands(f);
  const bp = getBeatPulse(f);
  const light = scene.world === 'cream' || scene.world === 'pastel';
  return (
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 0, height: 90, display: 'flex', alignItems: 'flex-end', gap: 8}}>
      {Array.from({length: 28}).map((_, i) => {
        const v = Math.min(1, ((bands[i] ?? 0) / 100) * 1.9 + bp * 0.35);
        const hue = (i * 13 + f * 4) % 360;
        const col = `hsl(${hue},${light ? 60 : 62}%,${light ? 58 : 66}%)`;
        const col2 = `hsl(${(hue + 40) % 360},62%,${light ? 66 : 72}%)`;
        return <div key={i} style={{flex: 1, height: 8 + v * 62, borderRadius: '6px 6px 0 0', background: `linear-gradient(180deg,${col2},${col})`, opacity: 0.88}} />;
      })}
    </div>
  );
};

export const Subtitle: React.FC<{scene: SceneDef; local: number}> = ({scene, local}) => {
  const {text, key} = scene.line!;
  const light = scene.world === 'cream' || scene.world === 'pastel';
  const p = worldPal(scene.world);
  const pop = scene.world.startsWith('pop');
  const i = text.indexOf(key);
  const pre = text.slice(0, i), post = text.slice(i + key.length);
  const s = snappy(local, 0);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 104, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 48, color: light ? '#1A1D24' : '#fff', opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 18}px)`, whiteSpace: 'nowrap', textShadow: pop ? '0 2px 12px rgba(0,0,0,0.25)' : 'none'}}>
      {pre}
      <span style={{background: pop ? '#C0182B' : p.accent, color: '#fff', padding: '0 14px', borderRadius: 12, margin: '0 4px', display: 'inline-block'}}>{key}</span>
      {post}
    </div>
  );
};

export const useBeat = () => {
  const f = useCurrentFrame();
  return getBeatPulse(f);
};

