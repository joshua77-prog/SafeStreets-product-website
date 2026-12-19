import React, { useState, useEffect, useRef } from 'react';
import { Shield, Volume2, VolumeX, Radio, Cpu, Film } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Web Audio API Synthesized Ambient Atmosphere (Zero external dependencies)
  const toggleAmbientAudio = () => {
    if (!audioActive) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        // Sub-bass drone (55Hz / A1)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(140, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
        setAudioActive(true);
      } catch (e) {
        console.warn('Audio context unavailable:', e);
      }
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.8);
        setTimeout(() => {
          if (oscRef.current) oscRef.current.stop();
          if (audioCtxRef.current) audioCtxRef.current.close();
          setAudioActive(false);
        }, 800);
      } else {
        setAudioActive(false);
      }
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      {/* Accessible skip link for keyboard users */}
      <a href="#main-content" className="skip-link">Skip to main story</a>

      <div className="site-header-inner">
        {/* Safe Streets Logo */}
        <a href="#" aria-label="Safe Streets Home" className="header-brand-link">
          <div className="header-brand-icon">
            <Shield size={18} color="#ffffff" strokeWidth={2.4} />
          </div>
          <div className="header-brand-text">
            <span className="header-brand-title">
              SAFE<span style={{ color: 'var(--violet-bright)' }}>STREETS</span>
            </span>
            <span className="header-brand-sub">Intelligent Wearable System</span>
          </div>
        </a>

        {/* Live Hardware Telemetry Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
          className="header-telemetry-wrap hidden-mobile"
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              background: 'rgba(13, 8, 24, 0.75)',
              border: '1px solid rgba(167, 139, 250, 0.2)',
              borderRadius: '9999px',
              padding: '0.35rem 0.85rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: '#c4b5fd',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span className="status-dot" />
            <span>ESP32 ARMED</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
            <Radio size={12} color="#10B981" />
            <span style={{ color: '#10B981', fontWeight: 600 }}>GPS LOCKED</span>
          </div>
        </div>

        {/* Action Controls & Sound Toggle */}
        <div className="header-actions">
          {/* Ambient Sound Mode */}
          <button
            onClick={toggleAmbientAudio}
            title={audioActive ? 'Mute Atmospheric Audio' : 'Enable Atmospheric Audio'}
            aria-label={audioActive ? 'Mute Atmospheric Audio' : 'Enable Atmospheric Audio'}
            className="header-audio-btn"
            style={{
              background: audioActive ? 'rgba(139, 92, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)',
              border: audioActive ? '1px solid #8b5cf6' : '1px solid rgba(255, 255, 255, 0.1)',
              color: audioActive ? '#c4b5fd' : '#94a3b8',
            }}
          >
            {audioActive ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Film Scenario Jump CTA */}
          <button
            onClick={() => scrollToSection('cinematic-showcase')}
            className="btn-secondary hidden-mobile header-nav-btn"
            style={{
              borderColor: 'rgba(167, 139, 250, 0.35)',
              color: '#c4b5fd',
            }}
            id="nav-film-btn"
          >
            <Film size={14} />
            <span>Scenario Film</span>
          </button>

          {/* Technology Jump CTA */}
          <button
            onClick={() => scrollToSection('tech-specs')}
            className="btn-secondary header-nav-btn"
          >
            <Cpu size={14} />
            <span>Tech Specs</span>
          </button>

          {/* Explore Wearable CTA */}
          <button
            onClick={() => {
              const isMobile = window.innerWidth < 768;
              const totalDistance = isMobile ? 5000 : 8000;
              const target = totalDistance * 0.24;
              if (window.__lenis && window.__lenis.scrollTo) {
                window.__lenis.scrollTo(target, { duration: 1.2 });
              } else {
                window.scrollTo({
                  top: target,
                  behavior: 'smooth',
                });
              }
            }}
            className="btn-primary header-nav-btn"
          >
            <span>Explore Wearable</span>
          </button>
        </div>
      </div>
    </header>
  );
}
