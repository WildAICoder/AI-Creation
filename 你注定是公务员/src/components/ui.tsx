import React from 'react';
import {AbsoluteFill} from 'remotion';
import {snappy, ease, getImpactShake, getBeatPulse, MONO, SANS} from '../theme';

export const C: React.FC<{children?: React.ReactNode; style?: React.CSSProperties; bg?: string; border?: string}> = ({children, style, bg = '#FFFFFF', border = '#FFD9A0'}) => (
  <div style={{background: bg, border: `1.5px solid ${border}`, borderRadius: 22, boxShadow: '0 18px 50px rgba(0,0,0,0.22)', ...style}}>{children}</div>
);
export const Pill: React.FC<{children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties}> = ({children, bg, color = '#fff', size = 28, style}) => (
  <div style={{display: 'inline-block', background: bg, color, fontFamily: SANS, fontWeight: 800, fontSize: size, padding: '6px 22px', borderRadius: 999, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Stamp: React.FC<{text: string; l: number; at: number; color?: string; rot?: number; size?: number; style?: React.CSSProperties}> = ({text, l, at, color = '#E8333F', rot = -10, size = 40, style}) => {
  const s = snappy(l, at);
  if (l < at) return null;
  return <div style={{position: 'absolute', border: `5px solid ${color}`, color, fontFamily: SANS, fontWeight: 900, fontSize: size, padding: '6px 22px', borderRadius: 12, whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${1.9 - 0.9 * Math.min(1, s)})`, opacity: Math.min(1, s * 2), background: 'rgba(255,255,255,0.08)', ...style}}>{text}</div>;
};
export const Center: React.FC<{children: React.ReactNode; dir?: 'row' | 'column'; gap?: number; style?: React.CSSProperties}> = ({children, dir = 'row', gap = 50, style}) => (
  <AbsoluteFill style={{flexDirection: dir, alignItems: 'center', justifyContent: 'center', gap, paddingBottom: 90, paddingTop: 40, ...style}}>{children}</AbsoluteFill>
);
export const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 120, color = '#fff', style}) => (
  <div style={{fontFamily: SANS, fontWeight: 900, fontSize: size, color, whiteSpace: 'nowrap', lineHeight: 1.1, ...style}}>{children}</div>
);
export const Cursor: React.FC<{x: number; y: number; click?: boolean}> = ({x, y, click}) => (
  <svg width="54" height="54" viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, transform: `scale(${click ? 0.85 : 1})`, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.35))'}}><path d="M4 2l15 9-7 1.5L9 20z" fill="#111" stroke="#fff" strokeWidth="1.5" /></svg>
);
export {snappy, ease, getImpactShake, getBeatPulse, MONO, SANS};
