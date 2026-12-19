import React from 'react';
import { 
  Navigation, 
  ShieldCheck, 
  Radio, 
  AlertOctagon, 
  Sparkles
} from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      icon: <Navigation size={22} />,
      title: "Pick the Safer Path",
      body: "Choose routes scored by street lighting, safety data, and nearby 24/7 Safe Havens before you step out."
    },
    {
      num: "02",
      icon: <Radio size={22} />,
      title: "Keep Your Phone Pocketed",
      body: "Gentle wrist vibrations nudge you back on course if you step off your planned route — eyes stay up and aware."
    },
    {
      num: "03",
      icon: <ShieldCheck size={22} />,
      title: "Spots Real Danger Automatically",
      body: "Matches sudden wrist squeeze (>1,900 ADC) with violent movement (>68 m/s²) inside 15s, or hold the side button anytime."
    },
    {
      num: "04",
      icon: <AlertOctagon size={22} />,
      title: "Alerts Sent & Safe Help Near",
      body: "After a 45-second cancel check, live GPS reaches your trusted circle while your watch guides you to the nearest Safe Haven."
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works-section">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(167, 139, 250, 0.25)',
              borderRadius: '9999px',
              padding: '0.4rem 1.1rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--violet-bright)',
              marginBottom: '1.25rem',
            }}
          >
            <Sparkles size={14} />
            <span>HOW SAFE STREETS WORKS</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              lineHeight: 1.15,
              fontWeight: 800,
              marginBottom: '1.25rem',
              letterSpacing: '-0.03em',
            }}
          >
            SEAMLESS SAFETY FROM START TO DESTINATION.
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Engineered to anticipate risk before it happens and respond autonomously if danger occurs.
          </p>
        </div>

        {/* 4 Step Workflow Grid */}
        <div className="workflow-steps-grid">
          {steps.map((st, idx) => (
            <div key={idx} className="workflow-step-card">
              <span className="step-card-num">{st.num} // STAGE</span>
              <div className="step-card-icon-wrap">
                {st.icon}
              </div>
              <h3 className="step-card-title">{st.title}</h3>
              <p className="step-card-body">{st.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
