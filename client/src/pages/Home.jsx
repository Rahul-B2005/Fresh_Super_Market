import { Link } from 'react-router-dom';

const benefits = [
  { icon: '🥬', title: 'Fresh every day', text: 'A bright selection of fresh fruits, vegetables and everyday essentials.' },
  { icon: '🛒', title: 'Easy shopping', text: 'Explore the market at your own pace in our interactive 3D store.' },
  { icon: '✨', title: 'A better experience', text: 'Find what you need and enjoy a simple, convenient shopping journey.' },
];

export default function Home() {
  return (
    <main style={{ minHeight: 'calc(100vh - 56px)', overflow: 'hidden', background: '#f5faef', color: '#173b27', fontFamily: 'inherit' }}>
      <section style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', alignItems: 'center', gap: 'clamp(28px, 5vw, 72px)', maxWidth: 1240, margin: '0 auto', padding: 'clamp(48px, 8vw, 104px) clamp(22px, 6vw, 76px)' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '8px 14px', borderRadius: 99, background: '#e4f2d8', color: '#347448', fontSize: 12, fontWeight: 800, letterSpacing: 1.1, textTransform: 'uppercase' }}>
            <span aria-hidden="true">✦</span> Good food, good mood
          </div>
          <h1 style={{ maxWidth: 650, margin: '23px 0 18px', color: '#17452c', fontSize: 'clamp(43px, 6.5vw, 76px)', lineHeight: 1.02, letterSpacing: '-3px', fontWeight: 850 }}>
            Fresh choices for a <span style={{ color: '#55a64b' }}>healthier</span> you.
          </h1>
          <p style={{ maxWidth: 520, margin: '0 0 30px', color: '#607767', fontSize: 'clamp(15px, 1.5vw, 18px)', lineHeight: 1.8 }}>
            Bring the joy of market-fresh shopping home. Discover fresh produce and daily essentials in a simple, interactive supermarket experience.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
            <Link to="/store" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '15px 23px', borderRadius: 12, background: '#267342', color: '#fff', textDecoration: 'none', fontSize: 14, fontWeight: 800, boxShadow: '0 10px 24px #26734230' }}>
              Explore 3D Store <span aria-hidden="true" style={{ fontSize: 18 }}>→</span>
            </Link>
            <span style={{ color: '#718575', fontSize: 13, fontWeight: 600 }}>A fresh way to shop, just a click away.</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, marginTop: 38, color: '#4f7059', fontSize: 12, fontWeight: 700 }}>
            <span>✓ Fresh picks</span><span>✓ Easy browsing</span><span>✓ Everyday essentials</span>
          </div>
        </div>

        <div aria-label="Illustration of fresh market produce" style={{ position: 'relative', display: 'grid', placeItems: 'center', minHeight: 340, padding: 24, borderRadius: 34, background: 'linear-gradient(145deg, #e6f3d9, #c9e6b8)', boxShadow: '0 24px 60px #315d2918' }}>
          <div style={{ position: 'absolute', width: '75%', aspectRatio: '1', borderRadius: '50%', background: '#f7fbed', opacity: .8 }} />
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(100px, 1fr))', gap: 15, width: 'min(100%, 360px)' }}>
            {[
              ['🥑', 'Avocado', '#f5f8df'], ['🍓', 'Strawberry', '#fff0e9'],
              ['🥕', 'Carrot', '#fff1df'], ['🥦', 'Broccoli', '#eaf5e5'],
            ].map(([emoji, name, color]) => (
              <div key={name} style={{ display: 'grid', placeItems: 'center', gap: 8, minHeight: 138, padding: 14, border: '1px solid #ffffffb8', borderRadius: 22, background: color, boxShadow: '0 10px 24px #345a2910' }}>
                <span aria-hidden="true" style={{ fontSize: 49, lineHeight: 1 }}>{emoji}</span>
                <span style={{ color: '#46644b', fontSize: 12, fontWeight: 800 }}>{name}</span>
              </div>
            ))}
          </div>
          <div style={{ position: 'absolute', right: 18, top: 18, padding: '10px 14px', borderRadius: 12, background: '#fff', color: '#347448', boxShadow: '0 8px 20px #315d2915', fontSize: 11, fontWeight: 800 }}>FRESH & NATURAL</div>
          <div style={{ position: 'absolute', left: 18, bottom: 18, padding: '10px 14px', borderRadius: 12, background: '#267342', color: '#fff', boxShadow: '0 8px 20px #315d2920', fontSize: 11, fontWeight: 800 }}>YOUR DAILY MARKET</div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '8px clamp(22px, 6vw, 76px) 68px' }}>
        <div style={{ marginBottom: 22 }}>
          <p style={{ margin: '0 0 8px', color: '#5a9b50', fontSize: 11, fontWeight: 850, letterSpacing: 1.8, textTransform: 'uppercase' }}>The fresh market difference</p>
          <h2 style={{ margin: 0, color: '#17452c', fontSize: 'clamp(24px, 3vw, 34px)', letterSpacing: '-.8px' }}>Everything you need, made simple.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}>
          {benefits.map((benefit) => (
            <article key={benefit.title} style={{ padding: 22, border: '1px solid #e2edda', borderRadius: 18, background: '#fff', boxShadow: '0 8px 24px #294b2510' }}>
              <div aria-hidden="true" style={{ display: 'grid', placeItems: 'center', width: 46, height: 46, marginBottom: 15, borderRadius: 14, background: '#edf6e7', fontSize: 24 }}>{benefit.icon}</div>
              <h3 style={{ margin: '0 0 8px', color: '#245638', fontSize: 16 }}>{benefit.title}</h3>
              <p style={{ margin: 0, color: '#718575', fontSize: 13, lineHeight: 1.7 }}>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
