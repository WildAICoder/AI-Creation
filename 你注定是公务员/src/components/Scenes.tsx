import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Pill, Stamp, Center, Big, Cursor, snappy, ease, getImpactShake, getBeatPulse, MONO, SANS} from './ui';

type P = {l: number; d: number};
const em = (s: string, size: number, style?: React.CSSProperties) => <span style={{fontSize: size, lineHeight: 1, ...style}}>{s}</span>;
const pop = (l: number, at: number) => Math.max(0, Math.min(1, snappy(l, at)));

const SH = '0 4px 0 rgba(150,20,20,0.45), 0 10px 30px rgba(120,10,10,0.35)';
export const Confetti: React.FC<{l: number; n?: number}> = ({l, n = 22}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: n}).map((_, i) => {
      const x = (i * 197) % 1880 + 20;
      const y = ((l * (2 + (i % 4)) + i * 83) % 1160) - 60;
      return <div key={i} style={{position: 'absolute', left: x, top: y, fontSize: 34 + (i % 3) * 14, transform: `rotate(${l * (i % 2 ? 3 : -3) + i * 30}deg)`, opacity: 0.9}}>{['🧧', '🎊', '✨', '🍬', '🏮', '🎉'][i % 6]}</div>;
    })}
  </AbsoluteFill>
);
export const Title: React.FC<P> = ({l}) => {
  const k = (at: number) => pop(l, at);
  return (
    <AbsoluteFill>
      <Confetti l={l} n={26} />
      <div style={{position: 'absolute', left: 50, top: -20, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - k(0)) * -300}px)`}}><div style={{width: 6, height: 90, background: '#FFD54A'}} />{em('🏮', 190)}</div>
      <div style={{position: 'absolute', right: 50, top: -20, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - k(2)) * -300}px)`}}><div style={{width: 6, height: 90, background: '#FFD54A'}} />{em('🏮', 190)}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', transform: `scale(${0.8 + 0.2 * k(3)})`, opacity: k(3)}}>
        <Pill bg="#fff" color="#D62E3B" size={44} style={{padding: '8px 40px', boxShadow: '0 8px 24px rgba(140,20,20,0.3)'}}>🎓 刚考完？查分前先看这首！</Pill>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', transform: `scale(${0.7 + 0.3 * k(4)}) rotate(${(1 - k(4)) * -4}deg)`, opacity: k(4)}}>
        <Big size={230} color="#fff" style={{textShadow: SH, letterSpacing: 6}}>你注定是</Big>
        <Big size={290} color="#FFE9A0" style={{textShadow: SH, marginTop: -10, letterSpacing: 10}}>公务员</Big>
      </div>
      <div style={{position: 'absolute', left: 140, top: 560, transform: `rotate(-10deg) scale(${k(8)})`}}>{em('🎓', 190)}</div>
      <div style={{position: 'absolute', right: 140, top: 560, transform: `rotate(10deg) scale(${k(10)})`}}>{em('🏆', 190)}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 835, display: 'flex', justifyContent: 'center', gap: 26}}>
        {[['金榜题名', '#fff', '#D62E3B'], ['编制在手', '#FFE9A0', '#B3121F'], ['红榜第一名', '#D62E3B', '#fff'], ['喜糖双份', '#fff', '#E8761F']].map(([t, bg, c], i) => (
          <div key={t} style={{transform: `translateY(${(1 - k(12 + i * 3)) * 120}px) rotate(${[-4, 3, -3, 4][i]}deg)`, opacity: k(12 + i * 3)}}><Pill bg={bg} color={c} size={50} style={{padding: '10px 34px', boxShadow: '0 8px 20px rgba(140,20,20,0.3)'}}>{t}</Pill></div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 990, textAlign: 'center', fontFamily: MONO, fontSize: 28, letterSpacing: 6, color: '#fff', opacity: k(24)}}>CIVIL SERVICE EXAM · 上岸 BGM</div>
    </AbsoluteFill>
  );
};

export const V1a: React.FC<P> = ({l}) => {
  const rows = 5;
  const slash = ease(l, 52, 66);
  return (
    <Center gap={60}>
      <C style={{width: 620, padding: 34, transform: `translateY(${(1 - pop(l, 0)) * 60}px)`, opacity: pop(l, 0)}}>
        <div style={{fontFamily: MONO, color: '#9AA0AE', fontSize: 22, marginBottom: 18}}>ANSWER SHEET · 我猜的</div>
        {Array.from({length: rows}).map((_, r) => (
          <div key={r} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16}}>
            <span style={{fontFamily: MONO, color: '#9AA0AE', fontSize: 26, width: 40}}>{r + 1}.</span>
            {['A', 'B', 'C', 'D'].map((o, i) => {
              const hit = i === (r * 3 + 1) % 4;
              const on = pop(l, 8 + r * 7) * (hit ? 1 : 0);
              return <div key={o} style={{width: 62, height: 62, borderRadius: 31, border: '2px solid #E3D3B8', background: hit ? `rgba(31,200,140,${on})` : 'transparent', color: hit && on > 0.5 ? '#04210F' : '#5A5F70', fontFamily: MONO, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{o}</div>;
            })}
            <span style={{fontSize: 34, opacity: pop(l, 12 + r * 7)}}>🎯</span>
          </div>
        ))}
      </C>
      <div style={{position: 'relative', width: 640, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24}}>
        <Big size={150} color="#fff" style={{textShadow: SH, transform: `scale(${pop(l, 6)})`}}>{Math.round(ease(l, 6, 50) * 100)}%</Big>
        <Pill bg="#C0182B" size={34}>猜的全对 · 不用看</Pill>
        <div style={{position: 'relative'}}>
          <div style={{background: '#2B2F3B', color: '#9AA0AE', fontFamily: SANS, fontWeight: 800, fontSize: 36, padding: '14px 40px', borderRadius: 16, opacity: pop(l, 40)}}>对答案</div>
          <div style={{position: 'absolute', left: -12, top: '50%', width: `${(slash * 100) + 8}%`, height: 8, background: '#FF3B4E', transform: 'rotate(-8deg)', borderRadius: 4}} />
        </div>
        <Stamp text="先别对！" l={l} at={62} style={{right: -10, top: 6}} size={34} />
      </div>
    </Center>
  );
};

export const V1b: React.FC<P> = ({l}) => (
  <Center gap={70}>
    <C style={{width: 560, padding: 34, opacity: pop(l, 0), transform: `translateX(${(1 - pop(l, 0)) * -80}px)`}}>
      <div style={{fontFamily: MONO, color: '#9AA0AE', fontSize: 22, marginBottom: 18}}>行测 · 涂卡 ✔</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14}}>
        {Array.from({length: 24}).map((_, i) => {
          const on = pop(l, 4 + i * 2.2);
          return <div key={i} style={{height: 58, borderRadius: 12, background: `rgba(255,122,89,${on})`, border: '2px solid #E3D3B8', transform: `scale(${0.8 + 0.2 * on})`}} />;
        })}
      </div>
      <Pill bg="#1FA97A" style={{marginTop: 22}}>喜气添 +24</Pill>
    </C>
    <C style={{width: 640, height: 470, padding: 34, position: 'relative', overflow: 'hidden', background: '#FBF7EE', border: '1.5px solid #E4DCCB', opacity: pop(l, 10), transform: `translateX(${(1 - pop(l, 10)) * 80}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 800, color: '#1A1D24', fontSize: 30, marginBottom: 14}}>申论 · 1200 字</div>
      {Array.from({length: 7}).map((_, i) => <div key={i} style={{height: 14, borderRadius: 7, background: '#D9D2C2', marginBottom: 18, width: `${ease(l, 14 + i * 7, 26 + i * 7) * (i === 6 ? 55 : 100)}%`}} />)}
      <div style={{position: 'absolute', right: 70, bottom: 50, transform: `translate(${Math.sin(l * 0.8) * 8}px,${Math.cos(l * 0.9) * 5}px) rotate(-20deg)`}}>{em('✍️', 90)}</div>
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', right: 60 + i * 40, bottom: 130 + ((l * 3 + i * 40) % 140), opacity: 0.8 - ((l * 3 + i * 40) % 140) / 180}}>{em('💨', 46)}</div>)}
      <div style={{position: 'absolute', right: 40, top: 30, opacity: ease(l, 40, 60)}}>{em('🔥', 90, {transform: `scale(${1 + 0.15 * Math.sin(l * 0.7)})`})}</div>
    </C>
  </Center>
);

export const V1c: React.FC<P> = ({l, d}) => {
  const x = ease(l, 4, d - 8, -820, 520);
  const bob = Math.abs(Math.sin(l * 0.55)) * 26;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, right: 120, top: 250, height: 470, borderRadius: 28, background: 'linear-gradient(180deg,#FFF6E0,#FFE2B0)', border: '1.5px solid #FFD9A0', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 60, top: 36, opacity: pop(l, 0)}}>{em('🏫', 170)}</div>
        <div style={{position: 'absolute', left: 90, top: 215, fontFamily: SANS, fontWeight: 800, color: '#7A3B00', fontSize: 34, opacity: pop(l, 4)}}>考场</div>
        {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: ((l * 14 + i * 520) % 1900) - 100, top: 90 + i * 70, height: 6, width: 160, borderRadius: 3, background: 'rgba(230,120,40,0.35)'}} />)}
        <div style={{position: 'absolute', left: 120, right: 120, bottom: 70, height: 8, borderRadius: 4, background: '#E2B77A'}} />
        <div style={{position: 'absolute', left: x + 640, bottom: 80 + bob}}>{em('🚶', 150)}</div>
        <div style={{position: 'absolute', left: 1020, top: 24}}>{[0, 1, 2].map(i => <span key={i} style={{display: 'inline-block', margin: '0 16px', transform: `translateY(${Math.sin(l * 0.2 + i) * 8}px)`}}>{em('🏮', 90)}</span>)}</div>
        {Array.from({length: 14}).map((_, i) => <div key={i} style={{position: 'absolute', left: (i * 131) % 1600 + 120, top: ((l * (3 + (i % 3)) + i * 70) % 520) - 40, fontSize: 36}}>{i % 2 ? '🧧' : '🍬'}</div>)}
        <div style={{position: 'absolute', right: 70, bottom: 30}}><Pill bg="#C0182B" size={32}>风都是甜的 🍬</Pill></div>
      </div>
    </AbsoluteFill>
  );
};

export const V1d: React.FC<P> = ({l}) => {
  const sk = getImpactShake(l - 58);
  return (
    <Center gap={60}>
      <C style={{width: 640, padding: 36, textAlign: 'center', opacity: pop(l, 0)}}>
        <Pill bg="#C0182B" size={34}>庆功宴 · 开席</Pill>
        <div style={{display: 'flex', justifyContent: 'center', gap: 30, marginTop: 30}}>
          {['🍢', '🧋', '🍢', '🍻'].map((e, i) => <div key={i} style={{transform: `translateY(${(1 - pop(l, 4 + i * 6)) * -120 + Math.sin(l * 0.3 + i) * 6}px) rotate(${i % 2 ? 10 : -10}deg)`, opacity: pop(l, 4 + i * 6)}}>{em(e, 110)}</div>)}
        </div>
        <div style={{fontFamily: MONO, color: '#9AA0AE', fontSize: 24, marginTop: 22}}>烤串 × 20　奶茶 × 8</div>
      </C>
      <div style={{transform: `translate(${sk.x}px,${sk.y}px)`}}>
        <C style={{width: 480, padding: 30, position: 'relative', background: '#F8F4EA', border: '2px solid #E8543A', transform: `rotate(${(1 - pop(l, 30)) * 12}deg) scale(${0.6 + 0.4 * pop(l, 30)})`, opacity: pop(l, 30)}}>
          <div style={{background: '#E8543A', color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 26, padding: '6px 16px', borderRadius: 10, display: 'inline-block'}}>工作证 · STAFF</div>
          <div style={{display: 'flex', gap: 22, marginTop: 20, alignItems: 'center'}}>
            <div style={{width: 130, height: 150, borderRadius: 14, background: '#E4DCCB', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{em('🧑‍💼', 100)}</div>
            <div style={{fontFamily: SANS, color: '#1A1D24'}}>
              <div style={{fontSize: 24, color: '#6B6F7A'}}>姓名</div>
              <div style={{fontSize: 44, fontWeight: 900}}>就是你</div>
              <div style={{fontSize: 24, color: '#6B6F7A', marginTop: 8}}>身份</div>
              <div style={{fontSize: 34, fontWeight: 900, color: '#E8543A'}}>公务员</div>
            </div>
          </div>
          <Stamp text="从此上岸" l={l} at={58} style={{right: -20, bottom: 30}} size={34} />
        </C>
      </div>
    </Center>
  );
};

export const Sp1: React.FC<P> = ({l}) => (
  <AbsoluteFill>
    <Confetti l={l} n={18} />
    <Center dir="column" gap={30} style={{paddingBottom: 0}}>
      <Big size={150} color="#fff" style={{textShadow: SH, opacity: l < 118 ? pop(l, 6) : 0.45, transform: `scale(${0.8 + 0.2 * pop(l, 6)})`}}>我把话放这儿了！</Big>
      {l >= 70 && <Big size={96} color="#fff" style={{textShadow: SH, transform: `scale(${0.8 + 0.2 * pop(l, 70)})`, opacity: pop(l, 70)}}>查分那天，我请<span style={{color: '#FFE9A0'}}>全村吃席</span> 🍲</Big>}
      {l >= 122 && <div style={{transform: `scale(${1 + 0.25 * (1 - pop(l, 122))})`}}><Pill bg="#fff" color="#D62E3B" size={80} style={{padding: '12px 50px', boxShadow: '0 12px 30px rgba(140,20,20,0.35)'}}>🎉 一个都不许缺席！</Pill></div>}
    </Center>
  </AbsoluteFill>
);

export const V2a: React.FC<P> = ({l}) => {
  const tx = ease(l, 0, 40, -900, 0);
  return (
    <Center dir="column" gap={36}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{transform: `translateX(${tx}px)`}}>{em('🚚', 190)}</div>
        <C bg="#fff" border="#E4DCCB" style={{padding: '30px 44px', opacity: pop(l, 30), transform: `scale(${0.7 + 0.3 * pop(l, 30)})`, position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>{em('📦', 140, {transform: `rotate(${Math.sin(l * 0.4) * 5}deg)`})}
            <div style={{fontFamily: SANS, color: '#1A1D24'}}>
              <div style={{fontSize: 24, color: '#6B6F7A'}}>快递单 · 好运 ×1</div>
              <div style={{fontSize: 56, fontWeight: 900}}>未来新科员 收</div>
              <div style={{fontFamily: MONO, fontSize: 22, color: '#6B6F7A', marginTop: 4}}>SIGN IN TODAY · 今天</div>
            </div></div>
          <Stamp text="已签收 ✓" l={l} at={66} color="#1FA97A" style={{right: -30, top: -26}} size={44} rot={8} />
        </C>
      </div>
      <Pill bg="#E8543A" size={36}>哎呀～ 好运到啦！🍀</Pill>
    </Center>
  );
};

export const V2b: React.FC<P> = ({l}) => {
  const clicked = l >= 28;
  const score = Math.round(ease(l, 32, 80) * 168);
  return (
    <Center>
      <C bg="#fff" border="#DDE2F5" style={{width: 1080, height: 480, position: 'relative', overflow: 'hidden', opacity: pop(l, 0), transform: `translateY(${(1 - pop(l, 0)) * 50}px)`}}>
        <div style={{height: 54, background: '#EEF1FF', display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px'}}>{['#FF6B6B', '#FFC857', '#3DDC97'].map(c => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}<div style={{marginLeft: 20, fontFamily: MONO, color: '#666C80', fontSize: 20}}>https://查分系统.gov / score</div></div>
        <div style={{padding: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 40, color: '#1A1D24'}}>笔试成绩查询</div>
            <div style={{marginTop: 26, display: 'inline-block', padding: '16px 56px', borderRadius: 14, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: '#fff', background: clicked ? '#16B38A' : '#5B6CFF', transform: `scale(${l >= 28 && l < 32 ? 0.93 : 1})`}}>{clicked ? '✓ 已查询' : '点击查询'}</div>
          </div>
          <div style={{textAlign: 'center', width: 400}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 170, color: clicked ? '#5B6CFF' : '#C9CEE8', lineHeight: 1}}>{clicked ? score : '---'}</div>
            <div style={{fontFamily: SANS, fontSize: 28, color: '#666C80'}}>总分 · 高到离谱</div>
          </div>
        </div>
        <Stamp text="没悬念" l={l} at={84} color="#E8543A" style={{right: 80, top: 100}} size={50} />
        <Cursor x={ease(l, 0, 24, 1000, 330)} y={ease(l, 0, 24, 600, 245)} click={l >= 26 && l < 32} />
      </C>
    </Center>
  );
};

export const V2c: React.FC<P> = ({l}) => (
  <Center gap={44}>
    {[['🎤', '面试', '考官夸上天', 8], ['🩺', '体检', '一切正常', 38], ['🛡️', '政审', '稳稳过线', 68]].map(([e, t, s, at], i) => {
      const k = pop(l, at as number);
      return (
        <C key={i} bg="rgba(255,255,255,0.2)" border="rgba(255,255,255,0.6)" style={{width: 440, height: 440, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, transform: `translateY(${(1 - pop(l, i * 8)) * 80}px)`, opacity: pop(l, i * 8)}}>
          {em(e as string, 120)}
          <Big size={56}>{t}</Big>
          <div style={{fontFamily: SANS, color: '#fff', fontSize: 28}}>{s}</div>
          <div style={{width: 84, height: 84, borderRadius: 42, background: '#16B38A', color: '#fff', fontSize: 54, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, opacity: k}}>✓</div>
        </C>
      );
    })}
  </Center>
);

export const V2d: React.FC<P> = ({l}) => {
  const names = ['你的名字', '张**', '李**', '王**', '赵**', '陈**'];
  return (
    <Center gap={60}>
      <div style={{width: 560, padding: '30px 40px', background: '#D62E3B', borderRadius: 18, boxShadow: '0 18px 50px rgba(0,0,0,0.22)', transform: `translateY(${ease(l, 0, 16, -400, 0)}px)`}}>
        <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 56, color: '#FFE08A', marginBottom: 14}}>红　榜</div>
        {names.map((n, i) => {
          const me = i === 0;
          return <div key={i} style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '6px 20px', borderRadius: 10, marginBottom: 8, background: me ? '#FFE08A' : 'rgba(255,255,255,0.12)', color: me ? '#B01A27' : '#fff', opacity: pop(l, 10 + i * 4), transform: me ? `scale(${1 + 0.06 * Math.sin(l * 0.4)})` : undefined}}>{i + 1}. {n}{me ? ' ⭐' : ''}</div>;
        })}
      </div>
      <C bg="#fff" border="#E4DCCB" style={{width: 520, padding: 30, opacity: pop(l, 24), transform: `scale(${0.8 + 0.2 * pop(l, 24)})`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, color: '#1A1D24'}}>💬 朋友圈 · 全家转发</div>
        <div style={{display: 'flex', gap: 14, margin: '18px 0'}}>{['👨', '👩', '👴', '👵', '👦'].map((a, i) => <div key={i} style={{opacity: pop(l, 30 + i * 6), transform: `translateY(${(1 - pop(l, 30 + i * 6)) * 30}px)`}}>{em(a, 66)}</div>)}</div>
        <div style={{fontFamily: MONO, fontSize: 48, fontWeight: 800, color: '#E8543A'}}>❤ {Math.round(ease(l, 30, 100) * 9999)}</div>
      </C>
    </Center>
  );
};

const CORNER_TOP = 160, CORNER_BOT = 150;
export const Pop: React.FC<P & {ch: string; at: number[]; medal: string; tape: string; flip?: string}> = ({l, ch, at, medal, tape, flip}) => {
  const pos: React.CSSProperties[] = [{left: 70, top: CORNER_TOP}, {right: 70, top: CORNER_TOP}, {left: 70, bottom: CORNER_BOT}, {right: 70, bottom: CORNER_BOT}];
  const bp = getBeatPulse(l + 0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: -200, right: -200, top: '50%', height: 120, marginTop: -60, background: '#C0182B', transform: 'rotate(-6deg)', borderTop: '6px solid #FFD54A', borderBottom: '6px solid #FFD54A', overflow: 'hidden', display: 'flex', alignItems: 'center'}}>
        <div style={{whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 900, fontSize: 64, color: '#FFE08A', transform: `translateX(${-(l * 14) % 1400}px)`}}>{(tape + '　✦　').repeat(8)}</div>
      </div>
      {pos.map((p, i) => {
        const s = pop(l, at[i]);
        const c = i === 3 && flip && l > at[3] + 18 ? flip : ch;
        return l >= at[i] ? <div key={i} style={{position: 'absolute', ...p, fontFamily: SANS, fontWeight: 900, fontSize: 250, color: '#fff', lineHeight: 1, textShadow: '0 8px 0 rgba(0,0,0,0.22)', transform: `scale(${0.4 + 0.6 * s + 0.08 * (i === 3 ? bp : 0)}) rotate(${(i % 2 ? 6 : -6)}deg)`, opacity: Math.min(1, s * 2)}}>{c}</div> : null;
      })}
      <div style={{position: 'absolute', left: '50%', top: '50%', width: 280, height: 280, marginLeft: -140, marginTop: -140, borderRadius: 140, background: '#fff', border: '10px solid #FFD54A', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.07 * bp})`, boxShadow: '0 16px 40px rgba(0,0,0,0.3)'}}>{em(medal, 150)}</div>
    </AbsoluteFill>
  );
};
export const C1a: React.FC<P> = p => <Pop {...p} ch="岸" at={[14, 32, 40, 48]} medal="🏖️" tape="今年上岸笑开颜" />;
export const C1b: React.FC<P> = p => <Pop {...p} ch="编" at={[14, 32, 40, 48]} medal="🎫" tape="幸福编制在眼前" />;

export const C1c: React.FC<P> = ({l, d}) => {
  const pts = [0, 1, 2, 3, 4, 5, 6].map(i => `${60 + i * 120},${360 - i * 42 - (i % 2) * 18}`).join(' ');
  return (
    <Center gap={50}>
      <C bg="#fff" border="#DDE2F5" style={{width: 880, height: 440, padding: 30, position: 'relative', opacity: pop(l, 0)}}>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 36, color: '#1A1D24'}}>前程似锦 ↗</div>
        <svg width="820" height="360" style={{position: 'absolute', left: 30, top: 70}}>
          <polyline points={pts} fill="none" stroke="#5B6CFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1200" strokeDashoffset={1200 - 1200 * ease(l, 4, 70)} />
        </svg>
        <div style={{position: 'absolute', left: ease(l, 4, 70, 60, 760), top: ease(l, 4, 70, 330, 40)}}>{em('🚀', 80)}</div>
      </C>
      <C bg="#fff" border="#DDE2F5" style={{width: 440, height: 440, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, transform: `scale(${0.6 + 0.4 * pop(l, 36)})`, opacity: pop(l, 36)}}>
        <div style={{width: 200, height: 200, borderRadius: 100, background: 'linear-gradient(135deg,#D62E3B,#FF7A59)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, color: '#FFE08A'}}>★</div>
        <Big size={58} color="#1A1D24">服务人民</Big>
        <div style={{fontFamily: SANS, fontSize: 26, color: '#666C80'}}>天地宽 · 记心间</div>
      </C>
    </Center>
  );
};

export const C1d: React.FC<P> = ({l}) => {
  const sk = getImpactShake(l - 66);
  return (
    <Center gap={60}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20}}>
        {Array.from({length: 9}).map((_, i) => <div key={i} style={{opacity: pop(l, i * 4), transform: `translateY(${(1 - pop(l, i * 4)) * -100}px) rotate(${(i % 3 - 1) * 12}deg)`}}>{em(['🍬', '🍭', '🍫'][i % 3], 110)}</div>)}
      </div>
      <div style={{transform: `translate(${sk.x}px,${sk.y}px)`}}>
        <C bg="#fff7e0" border="#E8B64A" style={{width: 600, padding: 36, position: 'relative', transform: `scale(${0.6 + 0.4 * pop(l, 26)})`, opacity: pop(l, 26)}}>
          <div style={{textAlign: 'center', fontFamily: SANS, color: '#8A5A00'}}>
            <div style={{fontSize: 32, fontWeight: 800}}>🏆 录取通知书</div>
            <div style={{fontSize: 24, margin: '14px 0'}}>兹有 <b style={{color: '#E8543A', fontSize: 38}}>你</b> 同学：</div>
            <div style={{fontSize: 56, fontWeight: 900, color: '#1A1D24'}}>你注定是公务员</div>
          </div>
          <Stamp text="录取" l={l} at={66} style={{right: -24, bottom: -10}} size={54} />
        </C>
      </div>
    </Center>
  );
};

export const Sp2a: React.FC<P> = ({l}) => (
  <AbsoluteFill>
    <Confetti l={l} n={16} />
    <Center dir="column" gap={30} style={{paddingBottom: 0}}>
      <div style={{transform: `scale(${pop(l, 0)}) rotate(${Math.sin(l * 0.9) * 6}deg)`}}>{em('😂', 190)}</div>
      <Big size={92} color="#fff" style={{textShadow: SH, opacity: pop(l, 6), transform: `translateY(${(1 - pop(l, 6)) * 30}px)`}}>哎呀妈呀，这歌也太<span style={{color: '#FFE9A0'}}>吉利</span>了吧！</Big>
    </Center>
  </AbsoluteFill>
);

export const Sp2b: React.FC<P> = ({l}) => {
  const clicked = l >= 70;
  return (
    <Center dir="column" gap={26} style={{paddingBottom: 0}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        {em('😘', 130, {transform: `rotate(${Math.sin(l * 0.8) * 8}deg)`})}
        <Pill bg="#E8543A" size={50}>嘻嘻嘻~ 🎵</Pill>
      </div>
      <Big size={78} color="#1A1D24" style={{opacity: pop(l, 8)}}>吉利的还在后头呢，</Big>
      <Big size={78} color="#1A1D24" style={{opacity: pop(l, 36)}}>喜糖记得买<span style={{color: '#E8543A'}}>双份</span>哦！</Big>
      <div style={{position: 'relative', marginTop: 10, opacity: pop(l, 52)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '16px 52px', borderRadius: 18, color: '#fff', background: clicked ? '#1FA97A' : '#E8543A', transform: `scale(${l >= 66 && l < 72 ? 0.94 : 1})`}}>{clicked ? '🍬 ×2 · 已加购 ✓' : '🍬 × 1 · 加入购物车'}</div>
        <Cursor x={ease(l, 52, 66, 520, 330)} y={ease(l, 52, 66, 120, 40)} click={l >= 66 && l < 72} />
      </div>
    </Center>
  );
};

export const F1: React.FC<P> = ({l}) => {
  const cube = l < 52;
  const rot = l * 5;
  const face = (t: string, tr: string, bg: string) => <div style={{position: 'absolute', width: 300, height: 300, background: bg, border: '4px solid #C0182B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 190, color: '#C0182B', transform: tr}}>{t}</div>;
  if (cube) {
    const jump = Math.abs(Math.sin(l * 0.3)) * 50;
    return (
      <Center style={{perspective: 1400}}>
        <div style={{position: 'relative', width: 300, height: 300, transformStyle: 'preserve-3d', transform: `translateY(${-jump}px) rotateX(-24deg) rotateY(${rot + 30}deg)`}}>
          {face('编', 'translateZ(150px)', '#fff')}
          {face('编', 'rotateY(180deg) translateZ(150px)', '#FFE08A')}
          {face('编', 'rotateY(90deg) translateZ(150px)', '#FFD0C0')}
          {face('编', 'rotateY(-90deg) translateZ(150px)', '#FFD0C0')}
          {face('岸', 'rotateX(90deg) translateZ(150px)', '#fff')}
          {face('岸', 'rotateX(-90deg) translateZ(150px)', '#fff')}
        </div>
      </Center>
    );
  }
  const sk = getImpactShake(l - 54);
  return (
    <Center style={{transform: `translate(${sk.x}px,${sk.y}px)`}}>
      <C bg="#fff7e0" border="#111" style={{width: 880, padding: '40px 50px', textAlign: 'center', position: 'relative', transform: `scale(${0.7 + 0.3 * pop(l, 52)})`}}>
        <div style={{fontFamily: MONO, fontSize: 24, color: '#8A5A00', letterSpacing: 3}}>ANNUAL OFFER AWARD</div>
        <div style={{fontSize: 130}}>🏆</div>
        <Big size={76} color="#1A1D24">你注定是<span style={{color: '#E8543A'}}>公务员</span></Big>
        <Stamp text="已上岸" l={l} at={64} style={{right: 30, top: 24}} size={46} rot={12} />
      </C>
    </Center>
  );
};

export const F2: React.FC<P> = ({l, d}) => {
  const bp = getBeatPulse(l);
  const sq = [0, 1, 2, 3, 4, 5, 6];
  return (
    <AbsoluteFill>
      <Center>
        <div style={{position: 'relative', width: 10, height: 10}}>
          {sq.map(i => {
            const sz = 140 + i * 110 + ((l * 4) % 110);
            const o = Math.max(0, 1 - sz / 880);
            return <div key={i + Math.floor((l * 4) / 110) * 0} style={{position: 'absolute', left: -sz / 2, top: -sz / 2, width: sz, height: sz, borderRadius: sz * 0.12, border: `5px solid ${i % 2 ? '#FF6FD8' : '#4DE3FF'}`, opacity: o + 0.1, transform: `rotate(${12 + sz / 60}deg)`, boxShadow: `0 0 24px ${i % 2 ? '#FF6FD8' : '#4DE3FF'}`}} />;
          })}
        </div>
      </Center>
      {[{left: 70, top: 160}, {right: 70, top: 160}, {left: 70, bottom: 150}, {right: 70, bottom: 150}].map((p, i) => {
        const at = [10, 28, 38, 48][i];
        const s = pop(l, at);
        const c = i === 3 && l > 66 ? '团' : '圆';
        return l >= at ? <div key={i} style={{position: 'absolute', ...p, fontFamily: SANS, fontWeight: 900, fontSize: 230, lineHeight: 1, color: i === 3 && c === '团' ? '#FFE08A' : '#fff', textShadow: '0 0 40px rgba(124,140,255,0.8)', transform: `scale(${0.4 + 0.6 * s})`, opacity: Math.min(1, s * 2)}}>{c}</div> : null;
      })}
      <div style={{position: 'absolute', left: '50%', top: '50%', width: 260, height: 260, marginLeft: -130, marginTop: -130, borderRadius: 130, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.07 * bp})`}}>{em('🎊', 140)}</div>
    </AbsoluteFill>
  );
};

export const Outro: React.FC<P> = ({l}) => {
  const clicked = l >= 78;
  const sx = ease(l, 0, 18, -700, 0);
  const stamps = [['录取 ✓', '#E8543A', {left: 60, top: 60}, -10, 112], ['已上岸', '#1FA97A', {right: 60, top: 60}, 8, 119], ['喜糖双份', '#E8A317', {left: 60, bottom: 60}, 7, 126], ['你注定 ✨', '#5B6CFF', {right: 60, bottom: 60}, -8, 133]] as const;
  const sk = getImpactShake(Math.min(l - 112, l - 119 < 0 ? l - 112 : l - 119 < 6 ? l - 119 : l - 126 < 6 ? l - 126 : l - 133));
  return (
    <AbsoluteFill style={{transform: `translate(${l >= 112 ? sk.x : 0}px,${l >= 112 ? sk.y : 0}px)`}}>
      <Center dir="column" gap={22} style={{paddingBottom: 0}}>
        <div style={{transform: `translateX(${sx}px) rotate(${Math.sin(l * 0.25) * 3}deg)`}}>{em('✉️', 150)}</div>
        <Big size={84} color="#1A1D24" style={{opacity: pop(l, 12)}}>嘘——</Big>
        <Big size={64} color="#1A1D24" style={{opacity: pop(l, 24)}}>你的<span style={{color: '#E8543A'}}>录用通知</span>，在路上了哦~</Big>
        <div style={{position: 'relative', marginTop: 16, opacity: pop(l, 44)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, padding: '16px 52px', borderRadius: 18, color: clicked ? '#9AA0AE' : '#fff', background: clicked ? '#E4E0D5' : '#E8543A', transform: `scale(${l >= 74 && l < 80 ? 0.94 : 1})`}}>{clicked ? '🚫 再考一次（已灰）' : '再考一次'}</div>
          {clicked && <div style={{position: 'absolute', left: -10, top: '50%', width: `${ease(l, 80, 92) * 105}%`, height: 8, background: '#E8333F', borderRadius: 4, transform: 'rotate(-6deg)'}} />}
          <Cursor x={ease(l, 44, 74, 560, 360)} y={ease(l, 44, 74, 200, 40)} click={l >= 74 && l < 80} />
        </div>
        {l >= 92 && <Pill bg="#1A1D24" size={34} style={{opacity: pop(l, 92)}}>没有下次啦！✨</Pill>}
      </Center>
      {stamps.map(([t, c, p, r, at], i) => <Stamp key={i} text={t} l={l} at={at} color={c} rot={r} size={42} style={p as React.CSSProperties} />)}
    </AbsoluteFill>
  );
};


