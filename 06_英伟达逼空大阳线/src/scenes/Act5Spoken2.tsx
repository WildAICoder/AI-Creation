import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { BearShortMascot, SweetCSMascot } from '../components/Mascots';
import { FONT_MONO, FONT_SANS, getImpactShake, popSpring, snappySpring } from '../theme';

/**
 * Act 5: Spoken Break 2 — Dry-Silence Duet Comedy Skit (f1716 -> f2004, 288 frames)
 * Exact split at local 106 (f1822, 60.73s):
 * - Phase A (local 0 -> 106, Obsidian Dark):
 *   - local 7  (57.43s): "退钱！！"
 *   - local 31 (58.23s): "董事会不是说绝不请他回来了吗？！"
 * - Phase B (local 106 -> 288, INSTANT Warm Cream Flip!):
 *   - local 106 (60.73s): "嘻嘻嘻~"
 *   - local 162 (62.60s): "人家只是休了个年假，"
 *   - local 223 (64.63s): "您的空单刚爆仓哦~"
 */
export const SPOKEN2_FLIP_LOCAL_FRAME = 106;

export const Act5Spoken2: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const isFemale = localFrame >= SPOKEN2_FLIP_LOCAL_FRAME;

  if (!isFemale) {
    const p1 = popSpring(localFrame, 6);
    const p2 = snappySpring(localFrame, 30);
    const p3 = snappySpring(localFrame, 56);
    const shake = getImpactShake(localFrame, 6, 15);

    return (
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 30,
          padding: '80px 120px',
          transform: `translate3d(${shake.x.toFixed(1)}px, ${shake.y.toFixed(1)}px, 0)`,
        }}
      >
        {/* Crying Bear + Giant 退钱！！ Pill */}
        {localFrame >= 5 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              transform: `scale(${interpolate(p1, [0, 1], [0.45, 1]).toFixed(3)})`,
              opacity: p1,
            }}
          >
            <BearShortMascot mood="crying" size={160} />
            <div
              style={{
                padding: '20px 58px',
                borderRadius: 28,
                backgroundColor: '#EF4444',
                boxShadow: '0 22px 60px rgba(239, 68, 68, 0.55)',
                fontFamily: FONT_SANS,
                fontSize: 96,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.06em',
                lineHeight: 1.05,
              }}
            >
              退钱！！
            </div>
          </div>
        )}

        {/* Desperate Question */}
        {localFrame >= 30 && (
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 54,
              fontWeight: 900,
              color: '#F8FAFC',
              textAlign: 'center',
              transform: `translateY(${interpolate(p2, [0, 1], [24, 0])}px)`,
              opacity: p2,
            }}
          >
            “董事会不是说绝不请他回来了吗？！”
          </div>
        )}

        {/* Disabled Gray Refund Button */}
        {localFrame >= 56 && (
          <div
            style={{
              marginTop: 10,
              padding: '18px 42px',
              borderRadius: 16,
              backgroundColor: 'rgba(148, 163, 184, 0.14)',
              border: '1.5px solid rgba(148, 163, 184, 0.28)',
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 700,
              color: '#64748B',
              opacity: p3,
            }}
          >
            🚫 申请撤销做空订单（按钮已灰 · 概不退钱）
          </div>
        )}
      </AbsoluteFill>
    );
  }

  // Phase B: Instant Warm Editorial Cream Sweet-Sassy Customer Service Reply!
  const fLocal = localFrame - SPOKEN2_FLIP_LOCAL_FRAME;
  const giggleP = popSpring(fLocal, 0);
  const vacationP = snappySpring(fLocal, 56);
  const marginP = popSpring(fLocal, 117);
  const shakeMargin = getImpactShake(fLocal, 117, 10);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: '70px 120px',
        transform: `translate3d(${shakeMargin.x.toFixed(1)}px, ${shakeMargin.y.toFixed(1)}px, 0)`,
      }}
    >
      {/* Cute Sweet CS Avatar + Giggle Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          transform: `scale(${interpolate(giggleP, [0, 1], [0.65, 1]).toFixed(3)})`,
          opacity: giggleP,
        }}
      >
        <SweetCSMascot mood="giggle" size={168} />
        <div
          style={{
            padding: '16px 46px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: '2.5px solid #E85D4A',
            boxShadow: '0 16px 42px rgba(232, 93, 74, 0.18)',
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 900,
            color: '#E85D4A',
          }}
        >
          嘻嘻嘻~ 🎵
        </div>
      </div>

      {/* Vacation Green Pill */}
      {fLocal >= 54 && (
        <div
          style={{
            padding: '20px 46px',
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            border: '2px solid #10B981',
            boxShadow: '0 16px 40px rgba(16, 185, 129, 0.14)',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            transform: `translateY(${interpolate(vacationP, [0, 1], [28, 0])}px)`,
            opacity: vacationP,
          }}
        >
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 10,
              backgroundColor: '#D1FAE5',
              color: '#047857',
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            ✓ PTO APPROVED
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 48, fontWeight: 900, color: '#1A1D24' }}>
            人家只是休了个年假，
          </span>
        </div>
      )}

      {/* Savage Margin Call Punchline */}
      {fLocal >= 115 && (
        <div
          style={{
            padding: '24px 56px',
            borderRadius: 26,
            background: 'linear-gradient(135deg, #E85D4A 0%, #E11D48 100%)',
            boxShadow: '0 24px 60px rgba(225, 29, 72, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${interpolate(marginP, [0, 1], [0.55, 1]).toFixed(3)})`,
            opacity: marginP,
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 60, fontWeight: 900, color: '#FFFFFF' }}>
            您的空单刚爆仓哦~ 💥
          </span>
          <span
            style={{
              padding: '8px 18px',
              borderRadius: 12,
              backgroundColor: 'rgba(0,0,0,0.22)',
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 900,
              color: '#FEF08A',
            }}
          >
            BAL: $0.00
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
