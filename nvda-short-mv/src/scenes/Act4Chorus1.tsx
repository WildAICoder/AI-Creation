import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { KineticFullScreen } from '../components/KineticFullScreen';
import { BearShortMascot, JensenJacketMascot } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';
import { FONT_MONO, FONT_SANS, popSpring, snappySpring } from '../theme';

/**
 * Scene 4A: 哦，嗨，嗨嗨嗨，老黄闪现杀回来 (f1240 -> f1358, 118 frames, popGreen)
 */
export const Scene4AHaiPop: React.FC<{ localFrame: number; globalFrame: number }> = ({
  localFrame,
  globalFrame,
}) => {
  return (
    <KineticFullScreen
      localFrame={localFrame}
      globalFrame={globalFrame}
      corners={['嗨', '嗨', '嗨', '闪现']}
      cornerFrames={[15, 27, 40, 62]}
      tickerText="NVDA +31.48% · JENSEN HUANG IS BACK · 行政夹克战神回归 · $165.05"
      accentColor="#BEF264"
      medallionBg="#052E16"
      medallionLabel="老黄闪现杀回来"
      medallionSub="+$952B"
    >
      <JensenJacketMascot outfit="adminJacket" size={236} />
    </KineticFullScreen>
  );
};

/**
 * Scene 4B: 哦，唉，唉唉唉，割肉做空彻底栽 (f1358 -> f1474, 116 frames, popCrimson)
 */
export const Scene4BAiPop: React.FC<{ localFrame: number; globalFrame: number }> = ({
  localFrame,
  globalFrame,
}) => {
  return (
    <KineticFullScreen
      localFrame={localFrame}
      globalFrame={globalFrame}
      corners={['唉', '唉', '唉', '栽']}
      cornerFrames={[14, 27, 42, 62]}
      tickerText="MARGIN CALL · SHORT SQUEEZE · 割肉在地板 · 做空在山脚 · -100% LIQUIDATED"
      accentColor="#FDE047"
      medallionBg="#2A080D"
      medallionLabel="割肉做空彻底栽"
      medallionSub="-100%"
    >
      <BearShortMascot mood="crying" size={226} />
    </KineticFullScreen>
  );
};

/**
 * Scene 4C: 一二五块全甩卖，一六五块把你埋 (f1474 -> f1590, 116 frames, Double-Kill Combo)
 */
export const Scene4CDoubleKill: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const hit1P = popSpring(localFrame, 3);
  const hit2P = popSpring(localFrame, 56);
  const showHit2 = localFrame >= 54;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '105px 96px 145px 96px',
        gap: 44,
      }}
    >
      {/* FIRST HIT: $125 Panic Sell */}
      <div
        style={{
          flex: 1,
          height: 490,
          borderRadius: 28,
          backgroundColor: '#13151C',
          border: '2px solid rgba(245, 158, 11, 0.50)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.48)',
          padding: '36px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `scale(${interpolate(hit1P, [0, 1], [0.85, 1]).toFixed(3)})`,
          opacity: hit1P,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              padding: '7px 16px',
              borderRadius: 10,
              backgroundColor: '#F59E0B',
              color: '#0B0C10',
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            FIRST HIT · 11.12 地板割肉
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#FCD34D', fontWeight: 800 }}>
            COMBO x1
          </span>
        </div>

        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 96, fontWeight: 900, color: '#FBBF24', lineHeight: 1 }}>
            $125.00
          </div>
          <div style={{ marginTop: 14, fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#F8FAFC' }}>
            精准清仓 · 全部甩卖
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_SANS, fontSize: 21, color: '#94A3B8' }}>
            完美躲过随后 +31.48% 历史级大暴涨
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 38, right: 32 }}>
          <StampBadge
            text="卖在最低点"
            subtext="BOTTOM SOLD"
            color="#F59E0B"
            rotate={-10}
            localFrame={localFrame}
            delay={26}
            size="md"
          />
        </div>
      </div>

      {/* Center VS / COMBO Flash */}
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: '50%',
          backgroundColor: '#EF4444',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT_MONO,
          fontSize: 34,
          fontWeight: 900,
          boxShadow: '0 0 36px rgba(239, 68, 68, 0.55)',
          transform: `scale(${showHit2 ? hit2P.toFixed(3) : '0.8'})`,
        }}
      >
        +
      </div>

      {/* SECOND HIT: $165 Burial */}
      <div
        style={{
          flex: 1,
          height: 490,
          borderRadius: 28,
          backgroundColor: '#191016',
          border: '2px solid rgba(239, 68, 68, 0.65)',
          boxShadow: '0 24px 64px rgba(239, 68, 68, 0.22)',
          padding: '36px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `scale(${showHit2 ? interpolate(hit2P, [0, 1], [0.82, 1]).toFixed(3) : '0.92'})`,
          opacity: showHit2 ? hit2P : 0.14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              padding: '7px 16px',
              borderRadius: 10,
              backgroundColor: '#EF4444',
              color: '#FFFFFF',
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            SECOND HIT · 11.23 垂直拉爆
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#FCA5A5', fontWeight: 800 }}>
            DOUBLE KILL
          </span>
        </div>

        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 96, fontWeight: 900, color: '#EF4444', lineHeight: 1 }}>
            $165.05
          </div>
          <div style={{ marginTop: 14, fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>
            反手做空 · 当场活埋
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_SANS, fontSize: 21, color: '#FCA5A5' }}>
            每股逆向亏损 +$40.05，多空精准双杀！
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 38, right: 32 }}>
          <StampBadge
            text="直接把你埋"
            subtext="R.I.P SHORTS"
            color="#EF4444"
            rotate={11}
            localFrame={localFrame}
            delay={76}
            size="md"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4D: 霸总短剧不敢拍，空军排队上天台 (f1590 -> f1716, 126 frames, Arctic Mood)
 */
export const Scene4DRooftopQueue: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const rightP = popSpring(localFrame, 52);
  const shiver = Math.sin(localFrame * 1.45) * 3.5;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '105px 96px 145px 96px',
        gap: 44,
      }}
    >
      {/* Left: Short-Drama Script Card */}
      <div
        style={{
          width: 660,
          height: 490,
          borderRadius: 28,
          backgroundColor: 'rgba(12, 29, 58, 0.88)',
          border: '1.5px solid rgba(125, 211, 252, 0.34)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          padding: '36px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `translateY(${interpolate(leftP, [0, 1], [32, 0])}px)`,
          opacity: leftP,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              backgroundColor: 'rgba(56, 189, 248, 0.18)',
              color: '#7DD3FC',
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            SCRIPT REJECTED · 爽文短剧
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#94A3B8' }}>EP. 11</span>
        </div>

        <div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: '#F0F9FF', lineHeight: 1.3 }}>
            《辞职11天后，
            <br />
            董事会跪求我穿夹克回来》
          </div>
          <div style={{ marginTop: 18, fontFamily: FONT_SANS, fontSize: 22, color: '#7DD3FC', lineHeight: 1.5 }}>
            编剧紧急退稿：“这剧情太离谱了，观众肯定骂胡编乱造！”
          </div>
        </div>

        <div
          style={{
            padding: '14px 18px',
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.05)',
            fontFamily: FONT_MONO,
            fontSize: 16,
            color: '#BAE6FD',
          }}
        >
          REALITY &gt; FICTION · 真实商战更离谱
        </div>

        <div style={{ position: 'absolute', bottom: 92, right: 26 }}>
          <StampBadge
            text="编剧不敢拍"
            subtext="TOO UNREAL"
            color="#38BDF8"
            bgColor="rgba(56,189,248,0.14)"
            rotate={-11}
            localFrame={localFrame}
            delay={26}
            size="sm"
          />
        </div>
      </div>

      {/* Right: Frosted Glass Arctic Rooftop Queue Ticket */}
      <div
        style={{
          width: 720,
          height: 490,
          borderRadius: 28,
          backgroundColor: 'rgba(15, 36, 72, 0.90)',
          border: '2px solid rgba(56, 189, 248, 0.55)',
          boxShadow: '0 24px 64px rgba(56, 189, 248, 0.18)',
          padding: '36px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `scale(${interpolate(rightP, [0, 1], [0.85, 1]).toFixed(3)})`,
          opacity: localFrame >= 50 ? rightP : 0.18,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: '#38BDF8' }}>
            ❄️ WALL STREET ROOFTOP QUEUE
          </span>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 99,
              backgroundColor: 'rgba(56,189,248,0.22)',
              color: '#E0F2FE',
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            -18°C
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          <div style={{ transform: `translateX(${shiver.toFixed(1)}px)` }}>
            <BearShortMascot mood="frozen" size={164} />
          </div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#7DD3FC', fontWeight: 800 }}>
              VIP 排号凭证
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 84, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05 }}>
              #001
            </div>
            <div style={{ marginTop: 8, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: '#BAE6FD' }}>
              空军专属天台 VIP 队列
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '15px 22px',
            borderRadius: 16,
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            border: '1px dashed rgba(125, 211, 252, 0.5)',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 700,
            color: '#E0F2FE',
          }}
        >
          <span>前方等待人数：9,999 位空头</span>
          <span style={{ color: '#38BDF8' }}>请穿好羽绒服 🧥</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
