import { useState } from 'react';

const REPLIES = [
  'No', 'Are you sure? 🥺', 'Pretty please?',
  'What about a bouquet of roses? 🌹', 'One more thought? ♡',
  'Shall I write you another poem?', 'Still thinking? ✨',
];
const MOODS = ['🐻', '🥺', '🌷', '💐', '💌', '📝', '✨'];

export default function ProposalChoices({ onYes }: { onYes: () => void }) {
  const [attempts, setAttempts] = useState(0);
  const [declined, setDeclined] = useState(false);
  const index = attempts === 0 ? 0 : 1 + (attempts - 1) % (REPLIES.length - 1);
  const growth = Math.min(attempts, 5);
  const [gifFailed, setGifFailed] = useState(false);
  const gif = `${import.meta.env.BASE_URL}proposal/reaction${index + 1}.gif`;

  if (declined) return <div role="status" style={{ color: '#5a2030', padding: '1rem' }}>
    <p>Thank you for being honest, Naifah. ♡</p>
    <p>No pressure, always.</p>
  </div>;

  return <section style={{ textAlign: 'center', color: '#5a2030' }}>
    <div style={{ height: 100, display: 'grid', placeItems: 'center' }}>
      {gifFailed ? <span style={{ fontSize: 52 }} aria-hidden="true">{MOODS[index]}</span> :
        <img key={gif} src={gif} alt="" onError={() => setGifFailed(true)} style={{ maxWidth: '100%', height: 100, objectFit: 'contain', borderRadius: 12 }} />}
    </div>
    <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#e8375a', fontSize: '1.2rem', margin: '12px 0' }}>
      Naifah, will you be my girlfriend?
    </h2>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
      <button type="button" onClick={onYes} style={{ background: '#e8375a', color: '#fff5f0', border: 0, borderRadius: 6, padding: `${10 + growth * 2}px ${18 + growth * 4}px`, fontSize: `${16 + growth * 2}px`, cursor: 'pointer', transition: 'all .25s ease' }}>Yes ♥</button>
      <button type="button" onClick={() => { setAttempts(n => n + 1); setGifFailed(false); }} style={{ border: '1px solid #e8375a', background: 'transparent', color: '#a12a48', borderRadius: 6, padding: '10px 14px', cursor: 'pointer', maxWidth: '100%' }}><span aria-live="polite">{REPLIES[index]}</span></button>
    </div>
    <button type="button" onClick={() => setDeclined(true)} style={{ color: '#75505b', background: 'transparent', border: 0, textDecoration: 'underline', cursor: 'pointer', padding: '14px 8px 5px', fontSize: 13 }}>No, thank you</button>
  </section>;
}
