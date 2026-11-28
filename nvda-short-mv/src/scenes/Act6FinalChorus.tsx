import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { BearShortMascot, SweetCSMascot } from '../components/Mascots';
import { FONT_MONO, FONT_SANS, getBeatPulse, popSpring, snappySpring } from '../theme';

/**
 * Final Chorus Beat 1: Isometric 3D Rotating/Jumping Cube (f2004 -> f2064, 60 frames)
 * "哦，拜，拜拜拜"
 */
export const Scene6A3DCube: React.FC<{ localFrame: number; globalFrame: number }> = ({
  localFrame,
  globalFrame,
}) => {
  const beat = getBeatPulse(globalFrame);
  const rotY = -36 + localFrame * 2.6;
  const jumpY = -Math.abs(Math.sin(localFrame * 0.24)) * 28;
  const entryScale = popSpring(localFrame, 0);

  const faceSize = 250;
  const half = faceSize / 2;

  const faceCommon: React.CSSProperties = {
    position: 'absolute',
    width: faceSize,
    height: faceSize,
    borderRadius: 24,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: '3px solid rgba(255,255,255,0.45)',
    backfaceVisibility: 'visible',
  };

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 60,
      }}
    >
      {/* Flanking staccato "拜" bursts */}
      {(['拜', '拜', '拜'] as const).map((ch, idx) => {
        const trigger = [6, 18, 30][idx];
        const p = popSpring(localFrame, trigger);
        const coords = [
          { left: 220, top: 220 },
          { right: 220, top: 220 },
          { left: 260, bottom: 210 },
        ][idx];
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...coords,
              fontFamily: FONT_SANS,
              fontSize: 156,
              fontWeight: 900,
              color: idx === 2 ? '#BEF264' : 'rgba(255,255,255,0.18)',
              transform: `scale(${p.toFixed(3)}) rotate(${idx % 2 === 0 ? -8 : 8}deg)`,
              opacity: localFrame >= trigger ? 1 : 0,
              userSelect: 'none',
            }}
          >
            {ch}
          </div>
        );
      })}

      {/* Center Isometric 3D Cube with Sweet CS Mascot perched on top! */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${jumpY.toFixed(1)}px) scale(${(entryScale * (1 + beat * 0.06)).toFixed(3)})`,
        }}
      >
        <div style={{ marginBottom: -28, zIndex: 5 }}>
          <SweetCSMascot mood="wink" size={142} />
        </div>

        <div style={{ width: faceSize, height: faceSize, perspective: 1000 }}>
          <div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              transformStyle: 'preserve-3d',
              transform: `rotateX(-24deg) rotateY(${rotY.toFixed(1)}deg)`,
            }}
          >
            {/* Front Face */}
            <div
              style={{
                ...faceCommon,
                background: 'linear-gradient(135deg, #E85D4A 0%, #E11D48 100%)',
                transform: `translateZ(${half}px)`,
                boxShadow: '0 0 42px rgba(232, 93, 74, 0.5)',
              }}
            >
              <span style={{ fontFamily: FONT_SANS, fontSize: 112, fontWeight: 900, color: '#FFFFFF', lineHeight: 1 }}>
                拜
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: '#FEF08A', marginTop: 8 }}>
                BYE BYE!
              </span>
            </div>

            {/* Right Face */}
            <div
              style={{
                ...faceCommon,
                background: 'linear-gradient(135deg, #76B900 0%, #15803D 100%)',
                transform: `rotateY(90deg) translateZ(${half}px)`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 900, color: '#FFFFFF' }}>
                +31.48%
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 900, color: '#ECFCCB', marginTop: 6 }}>
                老黄回归
              </span>
            </div>

            {/* Back Face */}
            <div
              style={{
                ...faceCommon,
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                transform: `rotateY(180deg) translateZ(${half}px)`,
              }}
            >
              <span style={{ fontFamily: FONT_SANS, fontSize: 100, fontWeight: 900, color: '#FFFFFF' }}>
                送财
              </span>
            </div>

            {/* Left Face */}
            <div
              style={{
                ...faceCommon,
                background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                transform: `rotateY(-90deg) translateZ(${half}px)`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 900, color: '#0B0C10' }}>
                $165.05
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: '#0B0C10', marginTop: 6 }}>
                感谢空头
              </span>
            </div>

            {/* Top Face */}
            <div
              style={{
                ...faceCommon,
                background: 'linear-gradient(135deg, #FEF08A 0%, #FACC15 100%)',
                transform: `rotateX(90deg) translateZ(${half}px)`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 900, color: '#0B0C10' }}>
                NVDA
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Final Chorus Beat 2: Gold Trophy Award + 4-Column Evidence Grid (f2064 -> f2124, 60 frames)
 * "感谢空头送大财"
 */
export const Scene6BCharityAward: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const heroP = popSpring(localFrame, 1);
  const evidences = [
    { num: 'EVIDENCE #1', title: '$125 割肉', sub: '精准倒在黎明前', color: '#EF4444' },
    { num: 'EVIDENCE #2', title: '10X 开空', sub: '自信梭哈反手赌', color: '#F97316' },
    { num: 'EVIDENCE #3', title: '11天打脸', sub: '行政夹克全票归', color: '#76B900' },
    { num: 'EVIDENCE #4', title: '+$9,520亿', sub: '免费燃料助升空', color: '#38BDF8' },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '95px 96px 142px 96px',
        gap: 28,
      }}
    >
      {/* Top Gold Trophy Award Banner */}
      <div
        style={{
          width: 1420,
          padding: '28px 42px',
          borderRadius: 26,
          background: 'linear-gradient(135deg, rgba(250,204,21,0.18) 0%, rgba(245,158,11,0.08) 100%)',
          border: '2px solid rgba(250, 204, 21, 0.65)',
          boxShadow: '0 22px 60px rgba(250, 204, 21, 0.16)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `scale(${interpolate(heroP, [0, 1], [0.88, 1]).toFixed(3)})`,
          opacity: heroP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <div style={{ fontSize: 78 }}>🏆</div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: '#FDE047', letterSpacing: '0.12em' }}>
              ANNUAL WALL STREET PHILANTHROPY AWARD · 2026
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
              年度华尔街最佳送财大善人 💸
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '12px 24px',
            borderRadius: 16,
            backgroundColor: '#FACC15',
            color: '#0B0C10',
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 900,
          }}
        >
          THANK YOU SHORTS!
        </div>
      </div>

      {/* 4-Column Evidence Grid */}
      <div style={{ display: 'flex', gap: 24, width: 1420 }}>
        {evidences.map((ev, idx) => {
          const p = snappySpring(localFrame, 6 + idx * 5);
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                height: 240,
                borderRadius: 22,
                backgroundColor: '#13151C',
                border: `1.5px solid ${ev.color}66`,
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px)`,
                opacity: p,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: ev.color }}>
                {ev.num}
              </span>
              <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: '#F8FAFC' }}>
                {ev.title}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: '#94A3B8', fontWeight: 600 }}>
                {ev.sub}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Final Chorus Beat 3: Concentric Tilted Neon Wireframe Tunnel + 4-Corner Flip ('栽 栽 栽 -> 菜')
 * (f2124 -> f2238, 114 frames)
 * Exact hits:
 * - local 10 (71.13s): 栽
 * - local 24 (71.60s): 栽
 * - local 43 (72.23s): 栽
 * - local 93 (73.90s): 菜 (4th corner punchline flip!)
 */
export const Scene6CNeonTunnel: React.FC<{ localFrame: number; globalFrame: number }> = ({
  localFrame,
  globalFrame,
}) => {
  const beat = getBeatPulse(globalFrame);
  const rings = 9;
  const ringColors = ['#76B900', '#38BDF8', '#EF4444', '#FACC15'];

  const cornerPositions: React.CSSProperties[] = [
    { top: 148, left: 104 },
    { top: 148, right: 104 },
    { bottom: 164, left: 104 },
    { bottom: 164, right: 104 },
  ];
  const cornerTriggers = [10, 24, 43, 62];
  const flippedToCai = localFrame >= 92;

  const medallionP = popSpring(localFrame, 2);

  return (
    <AbsoluteFill>
      {/* Concentric Tilted Pulsing Neon Wireframe Square Tunnel */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: rings }).map((_, idx) => {
          const phase = ((localFrame * 0.025 + idx / rings) % 1);
          const size = 180 + phase * 1280;
          const opacity = interpolate(phase, [0, 0.15, 0.85, 1], [0, 0.85, 0.65, 0]);
          const color = ringColors[idx % ringColors.length];
          const rot = 12 + idx * 7 + localFrame * 0.45;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: 34,
                border: `3.5px solid ${color}`,
                boxShadow: `0 0 28px ${color}66, inset 0 0 18px ${color}33`,
                opacity,
                transform: `rotate(${rot.toFixed(1)}deg) scale(${(1 + beat * 0.05).toFixed(3)})`,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* 4 Giant Corner Characters (4th corner flips 栽 -> 菜!) */}
      {[0, 1, 2, 3].map((idx) => {
        const trigger = cornerTriggers[idx];
        const visible = localFrame >= trigger;
        const isFourth = idx === 3;
        const char = isFourth && flippedToCai ? '菜' : '栽';
        const p = isFourth && flippedToCai ? popSpring(localFrame, 92) : popSpring(localFrame, trigger);
        const scale = visible ? interpolate(p, [0, 1], [0.25, 1]) * (1 + beat * 0.04) : 0;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...cornerPositions[idx],
              fontFamily: FONT_SANS,
              fontSize: isFourth && flippedToCai ? 216 : 178,
              fontWeight: 900,
              lineHeight: 1,
              color: isFourth && flippedToCai ? '#FDE047' : '#FFFFFF',
              textShadow:
                isFourth && flippedToCai
                  ? '0 0 55px rgba(250, 204, 21, 0.8), 0 14px 34px rgba(0,0,0,0.6)'
                  : '0 14px 36px rgba(0,0,0,0.5)',
              transform: `rotate(${idx % 2 === 0 ? -6 : 6}deg) scale(${scale.toFixed(3)})`,
              opacity: visible ? 1 : 0,
              userSelect: 'none',
            }}
          >
            {char}
          </div>
        );
      })}

      {/* Center Circular Medallion with Rekt Bear */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '46%',
          transform: `translate(-50%, -50%) scale(${(medallionP * (1 + beat * 0.06)).toFixed(3)})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: '50%',
            backgroundColor: '#13151C',
            border: `8px solid ${flippedToCai ? '#FDE047' : '#76B900'}`,
            boxShadow: `0 0 70px ${flippedToCai ? 'rgba(250,204,21,0.5)' : 'rgba(118,185,0,0.45)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <BearShortMascot mood="rekt" size={220} />
        </div>
        <div
          style={{
            marginTop: -22,
            padding: '10px 30px',
            borderRadius: 999,
            backgroundColor: flippedToCai ? '#FDE047' : '#EF4444',
            color: flippedToCai ? '#0B0C10' : '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 900,
            boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
          }}
        >
          {flippedToCai ? '做空老黄 · 我是菜 🥬' : '割肉做空 · 彻底栽'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
