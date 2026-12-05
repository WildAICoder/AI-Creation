import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import {
  bouncySpring,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  getBeatPulse,
  snappySpring,
} from '../theme';
import { ExamCandidateMascot, KoiGoddessMascot } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';

// ============================================================================
// ACT 2: SPOKEN BREAK 1 (RADIANT GOLD BACKDROP · ZERO CHROME · f = 538..795)
// 出发！(542) 笔和证件全带齐！(568) 锦鲤保佑，今天不会的全猜对，(628) 稳稳上岸——！(714)
// ============================================================================
export const Spoken1Scene: React.FC<{ frame: number; startFrame: number }> = ({ frame }) => {
  const f1 = 542;
  const f2 = 568;
  const f3 = 628;
  const f4 = 714;

  const p1 = bouncySpring(frame, f1);
  const p2 = snappySpring(frame, f2);
  const p3 = snappySpring(frame, f3);
  const p4 = bouncySpring(frame, f4);

  const items = [
    { icon: '🪪', label: '准考证' },
    { icon: '💳', label: '身份证' },
    { icon: '✏️', label: '2B铅笔' },
    { icon: '🖊️', label: '签字笔' },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: '60px 100px',
      }}
    >
      {/* Beat 1: 出发！ */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 24,
          transform: `scale(${interpolate(p1, [0, 1], [0.5, 1])})`,
          opacity: interpolate(p1, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <ExamCandidateMascot mood={frame >= f4 ? 'victory' : 'hyped'} size={134} />
        <div
          style={{
            padding: '12px 48px',
            borderRadius: 22,
            background: 'linear-gradient(90deg, #D92626, #B8141E)',
            border: '4px solid #FFF7CC',
            color: '#FFFDF8',
            fontFamily: FONT_SANS,
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: '0.1em',
            boxShadow: '0 18px 46px rgba(184, 20, 30, 0.38)',
            whiteSpace: 'nowrap',
          }}
        >
          出 发 ！
        </div>
      </div>

      {/* Beat 2: 笔和证件全带齐！ */}
      {frame >= f2 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            transform: `translateY(${interpolate(p2, [0, 1], [24, 0])}px)`,
            opacity: interpolate(p2, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 46, fontWeight: 900, color: '#7A0C14', letterSpacing: '0.06em' }}>
            笔和证件全带齐！
          </div>
          <div style={{ display: 'flex', flexDirection: 'row', gap: 18 }}>
            {items.map((it, idx) => {
              const cp = bouncySpring(frame, f2 + idx * 5);
              return (
                <div
                  key={it.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 24px',
                    borderRadius: 99,
                    background: '#FFFDF8',
                    border: '2.5px solid #D92626',
                    color: '#7A0C14',
                    fontFamily: FONT_SANS,
                    fontSize: 24,
                    fontWeight: 900,
                    boxShadow: '0 8px 20px rgba(154, 18, 24, 0.14)',
                    transform: `scale(${interpolate(cp, [0, 1], [0.6, 1])})`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span>{it.icon}</span>
                  <span>{it.label}</span>
                  <span style={{ color: '#059669' }}>✓</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Beat 3: 锦鲤保佑，今天不会的全猜对 */}
      {frame >= f3 && (
        <div
          style={{
            padding: '14px 38px',
            borderRadius: 18,
            background: '#B8141E',
            border: '2.5px solid #FFF3B0',
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            color: '#FFF7CC',
            letterSpacing: '0.05em',
            boxShadow: '0 14px 34px rgba(154, 18, 24, 0.28)',
            transform: `scale(${interpolate(p3, [0, 1], [0.85, 1])})`,
            whiteSpace: 'nowrap',
          }}
        >
          🎏 锦鲤保佑，今天不会的全猜对 ——
        </div>
      )}

      {/* Beat 4: 稳稳上岸——！ */}
      {frame >= f4 && (
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 114,
            fontWeight: 900,
            letterSpacing: '0.12em',
            color: '#C81D25',
            textShadow: '0 5px 0 #FFFDF8, 0 14px 34px rgba(184, 20, 30, 0.34)',
            transform: `scale(${interpolate(p4, [0, 1], [0.45, 1])})`,
            whiteSpace: 'nowrap',
          }}
        >
          稳 稳 上 岸 —— ！
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3-1: 哎呀考生好风范，今天顺风稳上岸 (f = 795..922 · Warm Gold Cream!)
// ============================================================================
export const V2HarborScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 5);
  const pulse = getBeatPulse(frame);

  const boatX = interpolate(localF, [0, 78], [28, 340], { extrapolateRight: 'clamp' });
  const boatBob = Math.sin(localF * 0.25) * 8;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '132px 92px 146px 92px',
      }}
    >
      <div
        style={{
          width: 520,
          height: 490,
          borderRadius: 26,
          background: '#FFFFFF',
          border: '2px solid rgba(217, 38, 38, 0.28)',
          boxShadow: '0 24px 60px rgba(185, 28, 28, 0.14)',
          padding: 34,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateX(${interpolate(pLeft, [0, 1], [-40, 0])}px)`,
        }}
      >
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 99,
            background: '#FEF3C7',
            border: '1.5px solid #F59E0B',
            color: '#9A3412',
            fontFamily: FONT_SANS,
            fontSize: 18,
            fontWeight: 900,
            whiteSpace: 'nowrap',
          }}
        >
          ✨ 2027 上岸锦鲤好运官 · 已上线
        </div>

        <div style={{ transform: `scale(${1 + pulse * 0.05})` }}>
          <KoiGoddessMascot mood="bless" size={196} />
        </div>

        <div
          style={{
            width: '100%',
            padding: '18px 22px',
            borderRadius: 18,
            background: '#FFF7ED',
            border: '2px solid #F5B82E',
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 900,
            color: '#991B1B',
            whiteSpace: 'nowrap',
          }}
        >
          “哎呀，考生好风范~ 🧧”
        </div>
      </div>

      <div
        style={{
          width: 680,
          height: 490,
          borderRadius: 26,
          background: '#FFFFFF',
          border: '2px solid rgba(245, 184, 46, 0.55)',
          boxShadow: '0 24px 60px rgba(185, 28, 28, 0.14)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transform: `translateX(${interpolate(pRight, [0, 1], [40, 0])}px)`,
        }}
      >
        <div
          style={{
            padding: '20px 30px',
            background: 'linear-gradient(90deg, #D92626 0%, #F59E0B 100%)',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#FFFDF8',
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900 }}>
            ⛵ 顺风直达 · 上岸专用航线
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800 }}>
            WIND: 顺风 100%
          </span>
        </div>

        <div style={{ flex: 1, position: 'relative', background: 'linear-gradient(180deg, #FFFDF7 0%, #FEF3C7 62%, #FDE68A 100%)' }}>
          <div
            style={{
              position: 'absolute',
              right: 0,
              bottom: 0,
              width: 210,
              height: 185,
              background: 'linear-gradient(180deg, #D92626 0%, #B8141E 100%)',
              borderTopLeftRadius: 24,
              borderTop: '5px solid #FFD65A',
              borderLeft: '5px solid #FFD65A',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <span style={{ fontSize: 42 }}>🏮</span>
            <span style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: '#FFD65A', whiteSpace: 'nowrap' }}>
              上岸码头
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: '#FFF8EC' }}>
              2027 录取区
            </span>
          </div>

          <div
            style={{
              position: 'absolute',
              left: boatX,
              bottom: 92 + boatBob,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <svg width="150" height="135" viewBox="0 0 150 135">
              <line x1="72" y1="12" x2="72" y2="92" stroke="#7A0C14" strokeWidth="5" />
              <path d="M75 16 Q130 42 126 84 L75 84 Z" fill="#D92626" stroke="#FFD65A" strokeWidth="3" />
              <text x="98" y="64" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFD65A" fontFamily={FONT_SERIF}>
                顺风
              </text>
              <path d="M18 92 H132 L114 122 H36 Z" fill="#F5B82E" stroke="#7A0C14" strokeWidth="4" />
              <text x="75" y="113" textAnchor="middle" fontSize="15" fontWeight="900" fill="#7A0C14" fontFamily={FONT_SANS}>
                2027 上岸号
              </text>
            </svg>
          </div>

          <svg width="490" height="70" viewBox="0 0 490 70" style={{ position: 'absolute', left: 0, bottom: 16 }}>
            <path
              d="M0 36 Q40 16 80 36 T160 36 T240 36 T320 36 T400 36 T480 36"
              stroke="#F59E0B"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M20 56 Q60 36 100 56 T180 56 T260 56 T340 56 T420 56"
              stroke="#EA580C"
              strokeWidth="4"
              fill="none"
              opacity="0.6"
              strokeLinecap="round"
            />
          </svg>

          <StampBadge
            text="稳稳上岸"
            subtext="一帆风顺"
            frame={localF}
            slamFrame={60}
            color="#D92626"
            bgColor="rgba(255, 248, 236, 0.94)"
            rotate={-8}
            fontSize={34}
            style={{ position: 'absolute', top: 32, left: 36 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3-2: 图推一眼全看穿，资料拿捏贼简单 (f = 922..1041)
// ============================================================================
export const V2EasyScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 5);
  const barPct = interpolate(localF, [10, 62], [18, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '132px 92px 146px 92px',
      }}
    >
      <div
        style={{
          width: 600,
          height: 500,
          borderRadius: 26,
          background: '#FFFFFF',
          border: '2px solid rgba(217, 38, 38, 0.28)',
          boxShadow: '0 24px 60px rgba(185, 28, 28, 0.13)',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(pLeft, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#991B1B' }}>
            👁️ 图推透视 · 一眼看穿
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 99,
              background: '#D1FAE5',
              color: '#065F46',
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            ✓ 0.5s 秒解
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          {['1 笔画', '2 笔画', '3 笔画', '选 B ✓'].map((step, i) => {
            const sp = bouncySpring(localF, i * 8 + 4);
            const isFinal = i === 3;
            return (
              <div
                key={step}
                style={{
                  flex: 1,
                  height: 150,
                  borderRadius: 18,
                  background: isFinal ? 'linear-gradient(135deg, #D92626, #F59E0B)' : '#FFF7ED',
                  border: isFinal ? '3px solid #FFD65A' : '2px solid #FDBA74',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transform: `scale(${interpolate(sp, [0, 1], [0.75, 1])})`,
                }}
              >
                <span style={{ fontSize: 38 }}>{isFinal ? '🏆' : ['🔺', '🔷', '⭐'][i]}</span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 20,
                    fontWeight: 900,
                    color: isFinal ? '#FFFDF8' : '#9A3412',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '14px 20px',
            borderRadius: 14,
            background: '#FEF3C7',
            border: '1.5px solid #F5B82E',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 800,
            color: '#7C2D12',
          }}
        >
          <span>✨ 规律自动高亮标红</span>
          <span style={{ color: '#D92626' }}>正确率 100%</span>
        </div>
      </div>

      <div
        style={{
          width: 600,
          height: 500,
          borderRadius: 26,
          background: '#FFFFFF',
          border: '2px solid rgba(245, 184, 46, 0.55)',
          boxShadow: '0 24px 60px rgba(185, 28, 28, 0.13)',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `translateY(${interpolate(pRight, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#B45309' }}>
            ⚡ 资料速算 · 轻松拿捏
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: '#D92626' }}>
            {Math.round(barPct)}% EASY
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { tag: '增长率', formula: '直除首位直接锁定', res: '秒选 ✓' },
            { tag: '现期量', formula: '百化分 1/8 一步出', res: '秒选 ✓' },
            { tag: '比重差', formula: '小于 |a - b| 看一眼', res: '秒选 ✓' },
          ].map((row, idx) => {
            const rp = snappySpring(localF, 14 + idx * 10);
            return (
              <div
                key={row.tag}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 20px',
                  borderRadius: 14,
                  background: '#FFFBEB',
                  border: '1.5px solid #FDE68A',
                  transform: `translateX(${interpolate(rp, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(rp, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
                }}
              >
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 8,
                    background: '#D92626',
                    color: '#FFFDF8',
                    fontFamily: FONT_SANS,
                    fontSize: 16,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.tag}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: '#3A1512' }}>
                  {row.formula}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 900, color: '#059669', whiteSpace: 'nowrap' }}>
                  {row.res}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ width: '100%', height: 18, borderRadius: 99, background: '#FEF3C7', overflow: 'hidden' }}>
            <div
              style={{
                width: `${barPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #F59E0B 0%, #D92626 100%)',
              }}
            />
          </div>
          <div style={{ textAlign: 'right', fontFamily: FONT_SANS, fontSize: 18, fontWeight: 900, color: '#B91C1C' }}>
            20 题全拿捏，贼简单！
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3-3: 申论观点踩满点，阅卷老师拍手赞 (f = 1041..1159 · Festival Gold)
// ============================================================================
export const V2ShenlunScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 5);
  const score = interpolate(localF, [15, 70], [64.0, 88.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const lines = [
    { text: '一、坚持人民至上，绘就民生幸福底色', pts: '踩点 +5' },
    { text: '二、激发创新动能，推动高质量发展', pts: '踩点 +5' },
    { text: '三、务实担当作为，扎根基层建新功', pts: '踩点 +5' },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '132px 92px 146px 92px',
      }}
    >
      <div
        style={{
          width: 660,
          height: 500,
          borderRadius: 24,
          background: '#FFFDF8',
          border: '2.5px solid #D92626',
          boxShadow: '0 24px 60px rgba(185, 28, 28, 0.16)',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(pLeft, [0, 1], [34, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid rgba(217,38,38,0.2)', paddingBottom: 14 }}>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 28, fontWeight: 900, color: '#991B1B' }}>
            📜 2027 申论红格满分答卷
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#B45309' }}>
            字迹工整 · 一类文
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {lines.map((ln, idx) => {
            const hlP = snappySpring(localF, idx * 14 + 6);
            return (
              <div
                key={ln.text}
                style={{
                  padding: '14px 18px',
                  borderRadius: 12,
                  background: 'repeating-linear-gradient(90deg, rgba(217,38,38,0.06) 0px, rgba(217,38,38,0.06) 1px, transparent 1px, transparent 32px)',
                  border: '1.5px solid rgba(217, 38, 38, 0.28)',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_SERIF,
                    fontSize: 23,
                    fontWeight: 800,
                    color: '#2A1110',
                    background: `linear-gradient(180deg, transparent 58%, rgba(255, 214, 90, ${interpolate(hlP, [0, 1], [0, 0.72])}) 58%)`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {ln.text}
                </span>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 99,
                    background: '#D92626',
                    color: '#FFD65A',
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    transform: `scale(${interpolate(hlP, [0, 1], [0.5, 1])})`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {ln.pts}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 800, color: '#991B1B', textAlign: 'right' }}>
          关键词命中率 100% · 立意高远 · 卷面赏心悦目
        </div>
      </div>

      <div
        style={{
          width: 530,
          height: 500,
          borderRadius: 24,
          background: 'linear-gradient(160deg, #D92626 0%, #A81414 100%)',
          border: '3px solid #FFF3B0',
          boxShadow: '0 24px 60px rgba(184, 20, 30, 0.30)',
          padding: 34,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `translateY(${interpolate(pRight, [0, 1], [34, 0])}px)`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: '#FFE5B4', letterSpacing: '0.1em' }}>
          EXAMINER RATING TERMINAL
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 110,
              fontWeight: 900,
              lineHeight: 1,
              color: '#FFD65A',
              textShadow: '0 10px 28px rgba(0,0,0,0.28)',
            }}
          >
            {score.toFixed(1)}
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: '#FFF6E8' }}>
            申论超高分 · 一类文标杆
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            padding: '14px 26px',
            borderRadius: 18,
            background: 'rgba(255, 248, 236, 0.16)',
            border: '1.5px solid #FFD65A',
            color: '#FFFDF8',
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 900,
            whiteSpace: 'nowrap',
          }}
        >
          <span>👏</span>
          <span>阅卷老师拍手赞！</span>
        </div>

        <StampBadge
          text="拍手称赞"
          subtext="TOP ESSAY"
          frame={localF}
          slamFrame={58}
          color="#FFD65A"
          bgColor="rgba(184, 20, 30, 0.94)"
          rotate={-10}
          fontSize={30}
          style={{ position: 'absolute', top: 54, right: 24 }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3-4: 会的全对没遗憾，不会瞎猜也过关 (f = 1159..1281)
// ============================================================================
export const V2PassScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 6);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '132px 92px 146px 92px',
      }}
    >
      <div
        style={{
          width: 590,
          height: 500,
          borderRadius: 26,
          background: '#FFFFFF',
          border: '2.5px solid #10B981',
          boxShadow: '0 24px 60px rgba(16, 185, 129, 0.16)',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateX(${interpolate(pLeft, [0, 1], [-38, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 900, color: '#065F46' }}>
            ✅ 会做的题 · 全部答对
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: '#059669' }}>
            0 失误
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {Array.from({ length: 12 }).map((_, idx) => {
            const tp = bouncySpring(localF, idx * 2 + 2);
            return (
              <div
                key={idx}
                style={{
                  height: 76,
                  borderRadius: 14,
                  background: '#ECFDF5',
                  border: '2px solid #34D399',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${interpolate(tp, [0, 1], [0.5, 1])})`,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: '#047857' }}>
                  #{idx + 1}
                </span>
                <span style={{ fontSize: 24, color: '#059669', fontWeight: 900 }}>✓</span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '12px 20px',
            borderRadius: 14,
            background: '#D1FAE5',
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 900,
            color: '#065F46',
          }}
        >
          复习到的全考到 · 一分不丢没遗憾！
        </div>
      </div>

      <div
        style={{
          width: 590,
          height: 500,
          borderRadius: 26,
          background: '#FFFFFF',
          border: '2.5px solid #D92626',
          boxShadow: '0 24px 60px rgba(217, 38, 38, 0.16)',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `translateX(${interpolate(pRight, [0, 1], [38, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 900, color: '#B91C1C' }}>
            🎯 瞎猜的题 · 锦鲤全中
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: '#D97706' }}>
            LUCKY CRIT!
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
          <KoiGoddessMascot mood="wink" size={160} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
            {['Q.118 盲选 C', 'Q.125 盲选 B', 'Q.130 盲选 A'].map((q, idx) => {
              const flipped = localF >= 34 + idx * 12;
              return (
                <div
                  key={q}
                  style={{
                    padding: '12px 18px',
                    borderRadius: 14,
                    background: flipped ? '#FEF3C7' : '#F3F4F6',
                    border: flipped ? '2px solid #F59E0B' : '1.5px solid #D1D5DB',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: FONT_SANS,
                    fontSize: 20,
                    fontWeight: 900,
                    color: flipped ? '#991B1B' : '#6B7280',
                  }}
                >
                  <span>{q}</span>
                  <span style={{ color: flipped ? '#059669' : '#9CA3AF' }}>
                    {flipped ? '全中 ✓' : '???'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <StampBadge
          text="全部过关!"
          subtext="欧气爆棚"
          frame={localF}
          slamFrame={66}
          color="#D92626"
          bgColor="rgba(255, 248, 236, 0.96)"
          rotate={-7}
          fontSize={32}
          style={{ position: 'absolute', bottom: 32, right: 34 }}
        />

        <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: '#991B1B' }}>
          ✨ 不会的题，锦鲤帮您指对答案！
        </div>
      </div>
    </AbsoluteFill>
  );
};
