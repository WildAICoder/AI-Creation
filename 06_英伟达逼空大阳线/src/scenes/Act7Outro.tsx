import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { JensenJacketMascot, SweetCSMascot } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';
import { FONT_MONO, FONT_SANS, getBeatPulse, getSpectrumBands, popSpring, snappySpring } from '../theme';

/**
 * Act 7: Warm Cream Interactive Button-Cancel Outro + 4-Corner Stamp Storm (f2238 -> f2690, 452 frames)
 * Exact audio milestones (localFrame = frame - 2238):
 * - local 46  (76.13s): "想回本呀？"
 * - local 82  (77.33s): "下次做空，" -> cursor glides onto button & clicks at local 98 (77.87s)!
 * - local 125 (78.77s): "先问问皮衣同不同意哦~" -> savage coral CTA + Leather Jacket Jensen pops!
 * - local 198 (81.20s): Funk Groove Explodes! 4-Corner Stamp Storm slams on beat (198, 227, 257, 287)!
 * - local 423 (88.70s): Final crisp 1-second funk sting!
 */
export const Act7Outro: React.FC<{ localFrame: number; globalFrame: number }> = ({
  localFrame,
  globalFrame,
}) => {
  const cardP = snappySpring(localFrame, 4);
  const showSetup = localFrame >= 42;
  const cancelled = localFrame >= 98;
  const showPunchline = localFrame >= 122;
  const grooveActive = localFrame >= 195;

  const beat = grooveActive ? getBeatPulse(globalFrame) : 0;
  const bands = getSpectrumBands(globalFrame);

  // Cursor glide from bottom-right -> center button -> clicks at local 98 -> retreats smoothly
  const cursorX = interpolate(localFrame, [52, 92, 108, 128], [1340, 995, 995, 1180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(localFrame, [52, 92, 108, 128], [760, 525, 525, 640], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorOpacity = interpolate(localFrame, [50, 58, 120, 134], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorScale = localFrame >= 95 && localFrame <= 102 ? 0.82 : 1;

  const slashWidth = interpolate(localFrame, [98, 110], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const punchP = popSpring(localFrame, 122);
  const creditsP = snappySpring(localFrame, 305);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 120px',
      }}
    >
      {/* Main Warm Editorial Cream Interactive Card */}
      <div
        style={{
          width: 960,
          borderRadius: 32,
          backgroundColor: '#FFFFFF',
          border: '2px solid rgba(26, 29, 36, 0.10)',
          boxShadow: '0 28px 72px rgba(26, 29, 36, 0.10)',
          padding: '44px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 26,
          position: 'relative',
          transform: `scale(${(interpolate(cardP, [0, 1], [0.92, 1]) * (1 + beat * 0.015)).toFixed(4)})`,
          opacity: cardP,
        }}
      >
        {/* Top Row: Sweet CS Avatar + "哦，想回本呀？" */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <SweetCSMascot mood={cancelled ? 'wink' : 'innocent'} size={118} />
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: '#E85D4A', letterSpacing: '0.1em' }}>
              BROKER RECOVERY DESK · 售后回访
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 52, fontWeight: 900, color: '#1A1D24', marginTop: 4 }}>
              {showSetup ? '“哦，想回本呀？”' : '“嗯~ 稍等一下哦~”'}
            </div>
          </div>
        </div>

        {/* Interactive Button that gets clicked & cancelled! */}
        <div
          style={{
            position: 'relative',
            width: 640,
            height: 98,
            borderRadius: 20,
            backgroundColor: cancelled ? '#E2E8F0' : '#10B981',
            border: cancelled ? '2px dashed #94A3B8' : '2px solid #059669',
            boxShadow: cancelled ? 'none' : '0 16px 36px rgba(16, 185, 129, 0.30)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 36,
              fontWeight: 900,
              color: cancelled ? '#64748B' : '#FFFFFF',
            }}
          >
            {cancelled ? '🚫 一键解套回本（已禁用）' : '💸 申请一键解套回本'}
          </span>

          {/* Animated bold crimson diagonal slash */}
          {cancelled && (
            <div
              style={{
                position: 'absolute',
                left: '6%',
                top: '48%',
                width: `${slashWidth * 0.88}%`,
                height: 8,
                borderRadius: 99,
                backgroundColor: '#EF4444',
                transform: 'rotate(-4deg)',
                boxShadow: '0 0 18px rgba(239, 68, 68, 0.65)',
              }}
            />
          )}
        </div>

        {/* Savage Punchline CTA + Leather Jacket Jensen! */}
        {showPunchline && (
          <div
            style={{
              width: '100%',
              marginTop: 6,
              padding: '22px 32px',
              borderRadius: 22,
              background: 'linear-gradient(135deg, #E85D4A 0%, #EA580C 100%)',
              boxShadow: '0 18px 46px rgba(232, 93, 74, 0.30)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              transform: `scale(${interpolate(punchP, [0, 1], [0.65, 1]).toFixed(3)})`,
              opacity: punchP,
            }}
          >
            <JensenJacketMascot outfit="leather" size={96} />
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.25 }}>
                下次做空，先问问皮衣同不同意哦~ 🧥
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: '#FEF08A', marginTop: 6 }}>
                LEATHER JACKET APPROVAL REQUIRED · NVDA $165.05
              </div>
            </div>
          </div>
        )}

        {/* Mini Beat-Synced Funk Groove Ribbon during 81.1s–89.0s outro */}
        {grooveActive && (
          <div
            style={{
              marginTop: 4,
              width: '100%',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 7,
              height: 36,
            }}
          >
            {bands.slice(0, 24).map((val, i) => (
              <div
                key={i}
                style={{
                  width: 24,
                  height: Math.max(6, Math.round(6 + val * 30)),
                  borderRadius: 6,
                  background: i % 2 === 0 ? '#E85D4A' : '#10B981',
                  opacity: 0.85,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Compact Credits & Disclaimer Pill */}
      {localFrame >= 305 && (
        <div
          style={{
            marginTop: 28,
            padding: '12px 30px',
            borderRadius: 999,
            backgroundColor: 'rgba(26, 29, 36, 0.08)',
            border: '1px solid rgba(26, 29, 36, 0.12)',
            fontFamily: FONT_SANS,
            fontSize: 18,
            fontWeight: 700,
            color: '#475569',
            opacity: creditsP,
            transform: `translateY(${interpolate(creditsP, [0, 1], [16, 0])}px)`,
          }}
        >
          ✦ 《做空老黄我是菜》· 2026.11 NVDA 11天反转喜剧 MV · 仅供娱乐，不构成任何投资建议
        </div>
      )}

      {/* 4-Corner Stamp Storm synced to the 81.1s–89.0s Funk Outro Groove! */}
      <div style={{ position: 'absolute', top: 76, left: 76 }}>
        <StampBadge
          text="一二五割肉"
          subtext="PANIC SOLD"
          color="#EF4444"
          bgColor="rgba(239, 68, 68, 0.10)"
          rotate={-12}
          localFrame={localFrame}
          delay={198}
          size="lg"
        />
      </div>

      <div style={{ position: 'absolute', top: 76, right: 76 }}>
        <StampBadge
          text="行政夹克回归"
          subtext="NVDA +31.48%"
          color="#10B981"
          bgColor="rgba(16, 185, 129, 0.10)"
          rotate={11}
          localFrame={localFrame}
          delay={227}
          size="lg"
        />
      </div>

      <div style={{ position: 'absolute', bottom: 76, left: 76 }}>
        <StampBadge
          text="11天打肿脸"
          subtext="UNANIMOUS VOTE"
          color="#D97706"
          bgColor="rgba(217, 119, 6, 0.10)"
          rotate={9}
          localFrame={localFrame}
          delay={257}
          size="lg"
        />
      </div>

      <div style={{ position: 'absolute', bottom: 76, right: 76 }}>
        <StampBadge
          text="做空老黄我是菜"
          subtext="REKT -100%"
          color="#E85D4A"
          bgColor="rgba(232, 93, 74, 0.10)"
          rotate={-10}
          localFrame={localFrame}
          delay={287}
          size="lg"
        />
      </div>

      {/* Gliding Interactive Mouse Pointer */}
      {cursorOpacity > 0.01 && (
        <svg
          width="54"
          height="54"
          viewBox="0 0 48 48"
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            transform: `scale(${cursorScale})`,
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.28))',
            pointerEvents: 'none',
            zIndex: 60,
          }}
        >
          <path
            d="M8 5 L38 22 L23 26 L18 41 Z"
            fill="#1A1D24"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
