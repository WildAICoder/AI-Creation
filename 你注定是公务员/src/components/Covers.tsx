import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SANS} from '../theme';

const Fonts = () => (
  <style>{`@font-face{font-family:'Noto Sans SC';src:url(${staticFile('fonts/NotoSansSC-VF.ttf')});font-weight:100 900;font-display:block}@font-face{font-family:'Cascadia Code';src:url(${staticFile('fonts/CascadiaCode.ttf')});font-display:block}`}</style>
);

const GoldHeadline: React.FC<{children: React.ReactNode; size: number}> = ({children, size}) => (
  <div
    style={{
      display: 'inline-block',
      fontFamily: SANS,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.06,
      whiteSpace: 'nowrap',
      background: 'linear-gradient(180deg, #FFFDF0 0%, #FFE885 45%, #F6B942 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textShadow: 'none',
      filter: 'drop-shadow(0 5px 0 rgba(145, 32, 24, 0.85)) drop-shadow(0 12px 24px rgba(120, 22, 16, 0.32))',
    }}
  >
    {children}
  </div>
);

const WhiteHeadline: React.FC<{children: React.ReactNode; size: number}> = ({children, size}) => (
  <div
    style={{
      fontFamily: SANS,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.06,
      color: '#FFFFFF',
      whiteSpace: 'nowrap',
      textShadow: '0 5px 0 rgba(145, 32, 24, 0.75), 0 12px 28px rgba(120, 22, 16, 0.28)',
    }}
  >
    {children}
  </div>
);

const Pill: React.FC<{
  children: React.ReactNode;
  bg: string;
  color: string;
  size: number;
  rot?: number;
  border?: string;
}> = ({children, bg, color, size, rot = 0, border}) => (
  <div
    style={{
      display: 'inline-block',
      background: bg,
      color,
      fontFamily: SANS,
      fontWeight: 900,
      fontSize: size,
      padding: `${Math.round(size * 0.2)}px ${Math.round(size * 0.56)}px`,
      borderRadius: 999,
      whiteSpace: 'nowrap',
      border: border ?? 'none',
      transform: `rotate(${rot}deg)`,
      boxShadow: '0 10px 24px rgba(125, 28, 20, 0.24)',
    }}
  >
    {children}
  </div>
);

const Stamp: React.FC<{text: string; size: number; rot: number; style: React.CSSProperties}> = ({
  text,
  size,
  rot,
  style,
}) => (
  <div
    style={{
      position: 'absolute',
      border: '6px solid #C81E2B',
      color: '#C81E2B',
      background: 'rgba(255, 251, 244, 0.94)',
      fontFamily: SANS,
      fontWeight: 900,
      fontSize: size,
      padding: '6px 26px',
      borderRadius: 14,
      whiteSpace: 'nowrap',
      transform: `rotate(${rot}deg)`,
      boxShadow: '0 8px 20px rgba(125, 24, 18, 0.22)',
      ...style,
    }}
  >
    {text}
  </div>
);

const Bars: React.FC<{n: number; h: number}> = ({n, h}) => (
  <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: h}}>
    {Array.from({length: n}).map((_, i) => (
      <div
        key={i}
        style={{
          flex: 1,
          height: h * (0.28 + 0.72 * Math.abs(Math.sin(i * 0.85 + 0.8))),
          borderRadius: '5px 5px 0 0',
          background: `linear-gradient(180deg,hsl(${(i * 13) % 360},62%,72%),hsl(${(i * 13) % 360},62%,62%))`,
          opacity: 0.92,
        }}
      />
    ))}
  </div>
);

const glassCard: React.CSSProperties = {
  background: 'rgba(255, 250, 242, 0.88)',
  backdropFilter: 'blur(16px)',
  border: '1.5px solid rgba(255, 232, 180, 0.95)',
  borderRadius: 22,
  boxShadow: '0 14px 36px rgba(125, 32, 20, 0.22)',
};

export const Cover3x4: React.FC = () => (
  <AbsoluteFill style={{fontFamily: SANS, overflow: 'hidden'}}>
    <Fonts />
    <Img
      src={staticFile('hero-3x4.jpg')}
      style={{width: '100%', height: '100%', objectFit: 'cover'}}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, rgba(165,42,32,0.28) 0%, rgba(165,42,32,0.08) 38%, rgba(165,42,32,0) 56%, rgba(140,35,24,0.26) 100%)',
      }}
    />

    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        top: 44,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Pill bg="rgba(255,252,245,0.95)" color="#C81E2B" size={30}>
        🎁 刚考完？先签收这份好运！
      </Pill>
      <Pill bg="#C81E2B" color="#FFF7D6" size={28} border="2px solid #FFE08A">
        ● 2026 必上岸
      </Pill>
    </div>

    <div style={{position: 'absolute', left: 56, right: 56, top: 124, textAlign: 'center'}}>
      <WhiteHeadline size={132}>你注定是</WhiteHeadline>
      <div style={{marginTop: 4}}>
        <GoldHeadline size={172}>公务员</GoldHeadline>
      </div>
    </div>

    <div style={{position: 'absolute', left: 68, top: 486}}>
      <Pill bg="#C81E2B" color="#FFFFFF" size={38} rot={-2.5} border="3px solid #FFE59A">
        🔥 听到20秒：我请全村吃席！
      </Pill>
    </div>

    <Stamp text="红榜第1名" size={44} rot={7} style={{right: 58, top: 478}} />

    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        top: 1315,
        ...glassCard,
        padding: '18px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 18,
      }}
    >
      <div
        style={{
          background: '#D62E3B',
          color: '#FFE885',
          borderRadius: 14,
          padding: '10px 20px',
          fontWeight: 900,
          fontSize: 32,
          whiteSpace: 'nowrap',
        }}
      >
        🏅 1. 你的名字 ⭐
      </div>
      <div style={{fontWeight: 900, fontSize: 30, color: '#24262E', whiteSpace: 'nowrap'}}>
        体检政审 <span style={{color: '#169C6F'}}>稳过线 ✓</span>
      </div>
      <div style={{fontWeight: 900, fontSize: 30, color: '#C81E2B', whiteSpace: 'nowrap'}}>
        🍬 喜糖买双份
      </div>
    </div>

    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 1456,
        height: 60,
        background: 'linear-gradient(90deg, #FFE47A, #F9CD52, #FFE47A)',
        color: '#7A1414',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 900,
        fontSize: 35,
        whiteSpace: 'nowrap',
        boxShadow: '0 6px 18px rgba(110, 20, 15, 0.22)',
      }}
    >
      猜的全对 · 好运签收 · 你的录用通知在路上了哦~
    </div>

    <div style={{position: 'absolute', left: 56, right: 56, bottom: 0}}>
      <Bars n={24} h={64} />
    </div>
  </AbsoluteFill>
);

export const Cover4x3: React.FC = () => (
  <AbsoluteFill style={{fontFamily: SANS, overflow: 'hidden'}}>
    <Fonts />
    <Img
      src={staticFile('hero-4x3.jpg')}
      style={{width: '100%', height: '100%', objectFit: 'cover'}}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(165,42,32,0.28) 0%, rgba(165,42,32,0.12) 48%, rgba(165,42,32,0) 68%)',
      }}
    />

    <div style={{position: 'absolute', left: 56, top: 44, display: 'flex', gap: 16, alignItems: 'center'}}>
      <Pill bg="rgba(255,252,245,0.95)" color="#C81E2B" size={28}>
        🎁 刚考完？先签收好运
      </Pill>
      <Pill bg="#C81E2B" color="#FFF7D6" size={26} border="2px solid #FFE08A">
        ● 2026 必上岸
      </Pill>
    </div>

    <Stamp text="红榜第1名" size={44} rot={8} style={{left: 550, top: 232}} />

    <div style={{position: 'absolute', left: 56, top: 146}}>
      <WhiteHeadline size={120}>你注定是</WhiteHeadline>
      <div style={{marginTop: 6}}>
        <GoldHeadline size={156}>公务员</GoldHeadline>
      </div>
    </div>

    <div style={{position: 'absolute', left: 56, top: 482}}>
      <Pill bg="#C81E2B" color="#FFFFFF" size={38} rot={-2} border="3px solid #FFE59A">
        🔥 听到20秒：我请全村吃席！
      </Pill>
    </div>

    <div style={{position: 'absolute', left: 56, top: 596, width: 700, display: 'flex', gap: 18}}>
      <div style={{...glassCard, flex: 1.1, padding: '18px 22px'}}>
        <div style={{fontSize: 22, fontWeight: 800, color: '#7D5C4E'}}>红榜实时榜首</div>
        <div
          style={{
            marginTop: 10,
            background: '#D62E3B',
            color: '#FFE885',
            borderRadius: 12,
            padding: '10px 16px',
            fontSize: 34,
            fontWeight: 900,
            whiteSpace: 'nowrap',
          }}
        >
          1. 你的名字 ⭐
        </div>
      </div>
      <div style={{...glassCard, flex: 1, padding: '18px 22px'}}>
        <div style={{fontSize: 22, fontWeight: 800, color: '#7D5C4E'}}>上岸进度条</div>
        <div style={{marginTop: 12, fontSize: 32, fontWeight: 900, color: '#169C6F', whiteSpace: 'nowrap'}}>
          体检政审 ✓ 稳过
        </div>
        <div style={{marginTop: 6, fontSize: 24, fontWeight: 800, color: '#C81E2B', whiteSpace: 'nowrap'}}>
          🍬 喜糖记得买双份
        </div>
      </div>
    </div>

    <div style={{position: 'absolute', left: 56, top: 824}}>
      <Pill bg="rgba(255,252,245,0.92)" color="#7A1414" size={30} border="2px solid #FFE08A">
        ✉️ 嘘——你的录用通知，在路上了哦~
      </Pill>
    </div>

    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 984,
        height: 56,
        background: 'linear-gradient(90deg, #FFE47A, #F9CD52, #FFE47A)',
        color: '#7A1414',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 900,
        fontSize: 36,
        whiteSpace: 'nowrap',
        boxShadow: '0 6px 18px rgba(110, 20, 15, 0.22)',
      }}
    >
      猜的全对不用看 · 查分高到离谱 · 从此你是公务员
    </div>

    <div style={{position: 'absolute', left: 64, right: 64, bottom: 0}}>
      <Bars n={28} h={58} />
    </div>
  </AbsoluteFill>
);
