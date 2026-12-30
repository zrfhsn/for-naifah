import { useState } from 'react';

const REPLIES = [
  'No', 'Are you sure? 🥺', 'Pretty please?',
  'What about a bouquet of lilies? 💐', 'One more thought? ♡',
  'Shall I write you another poem?', 'Still thinking? ✨',
];
const MOODS = ['🐻', '🥺', '🌷', '💐', '💌', '📝', '✨'];

export default function ProposalChoices({ onYes }: { onYes: () => void }) {
  const [attempts, setAttempts] = useState(0);
  const [declined, setDeclined] = useState(false);
  const index = attempts === 0 ? 0 : 1 + (attempts - 1) % (REPLIES.length - 1);
  const growth = Math.min(attempts, 5);
  

  if (declined) return <div role="status" style={{ color: '#5a2030', padding: '1rem' }}>
    <p>Take your time, Naifah. ♡</p>
  </div>;

  return <section style={{ textAlign: 'center', color: '#5a2030', position: 'relative' }}>
    <button type="button" aria-label="Close proposal" title="Close proposal" onClick={() => setDeclined(true)} style={{ position: 'absolute', top: 0, right: 0, background: 'transparent', border: 0, color: '#75505b', fontSize: 20, lineHeight: 1, padding: 8, cursor: 'pointer' }}>×</button>
    <div style={{ height: 100, display: 'grid', placeItems: 'center' }}>
      <svg key={index} width="130" height="100" viewBox="0 0 130 100" role="img" aria-label="Playful animated reaction">
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 2;0 -4;0 2" dur="1.4s" repeatCount="indefinite" />
          <circle cx="42" cy="29" r="14" fill="#bd8e77" stroke="#765044" strokeWidth="2" />
          <circle cx="88" cy="29" r="14" fill="#bd8e77" stroke="#765044" strokeWidth="2" />
          <ellipse cx="65" cy="53" rx="36" ry="31" fill="#e2bba3" stroke="#765044" strokeWidth="2" />
          <ellipse cx="53" cy="49" rx="4" ry={index === 1 ? 7 : 5} fill="#4a302a" />
          <ellipse cx="77" cy="49" rx="4" ry={index === 1 ? 7 : 5} fill="#4a302a" />
          <ellipse cx="65" cy="64" rx="15" ry="11" fill="#fae1d0" />
          <ellipse cx="65" cy="59" rx="5" ry="3" fill="#765044" />
          <path d={index === 1 ? "M59 69 Q65 63 71 69" : "M59 65 Q65 73 71 65"} stroke="#765044" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="44" cy="61" rx="6" ry="3" fill="#e98c9e" />
          <ellipse cx="86" cy="61" rx="6" ry="3" fill="#e98c9e" />
        </g>
        <text x="105" y="26" fontSize="22" textAnchor="middle">{MOODS[index]}<animate attributeName="opacity" values="0.65;1;0.65" dur="1.4s" repeatCount="indefinite" /></text>
        <path d="M65 94 C48 82 47 73 54 71 Q61 68 65 76 Q70 68 77 71 C85 76 80 86 65 94Z" fill="#e8375a" />
      </svg>
    </div>
    <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#e8375a', fontSize: '1.2rem', margin: '12px 0' }}>
      Naifah, will you be my girlfriend?
    </h2>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
      <button type="button" onClick={onYes} style={{ background: '#e8375a', color: '#fff5f0', border: 0, borderRadius: 6, padding: `${10 + growth * 2}px ${18 + growth * 4}px`, fontSize: `${16 + growth * 2}px`, cursor: 'pointer', transition: 'all .25s ease' }}>Yes ♥</button>
      <button type="button" onClick={() => { setAttempts(n => n + 1); }} style={{ border: '1px solid #e8375a', background: 'transparent', color: '#a12a48', borderRadius: 6, padding: '10px 14px', cursor: 'pointer', maxWidth: '100%' }}><span aria-live="polite">{REPLIES[index]}</span></button>
    </div>
  </section>;
}
