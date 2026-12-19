import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Activity, 
  Hand, 
  Volume2, 
  Radio, 
  MapPin, 
  Users, 
  Clock, 
  AlertOctagon, 
  ShieldCheck, 
  ShieldAlert,
  RotateCcw, 
  Play, 
  Pause,
  CheckCircle2, 
  Info
} from 'lucide-react';

export default function AutomaticSosSection({ isVisible = true, scrollStep = null }) {
  // Demonstration states:
  // 0: Calm Ready (Sensors nominal)
  // 1: Sensor Trigger Event (Unusual movement / grip spike)
  // 2: Evaluation Phase (15-second correlation window)
  // 3: Automatic SOS Activated (Grace period countdown)
  // 4: Location Sharing & Dispatch (Trusted circle notified)
  const [demoState, setDemoState] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [countdown, setCountdown] = useState(45);
  const [isCancelled, setIsCancelled] = useState(false);
  const autoPlayTimerRef = useRef(null);

  // Derive active step directly from scrollStep if controlled by GSAP scrub
  const currentStep = (scrollStep !== null && scrollStep >= 0 && scrollStep <= 4) 
    ? scrollStep 
    : demoState;

  // Automated cycling demonstration when active and not paused by user
  useEffect(() => {
    if (!isVisible || !isPlaying || scrollStep !== null) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      setDemoState((prev) => (prev + 1) % 5);
    }, 4500);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isVisible, isPlaying, scrollStep]);

  // Grace countdown tick when triggered (State 3 or 4)
  useEffect(() => {
    if (currentStep < 3 || isCancelled || countdown <= 0) return;

    const tick = setInterval(() => {
      setCountdown((c) => (c > 1 ? c - 1 : 0));
    }, 1000);

    return () => clearInterval(tick);
  }, [currentStep, countdown, isCancelled]);

  const handleSelectStep = (stepIdx) => {
    setIsPlaying(false);
    setDemoState(stepIdx);
    if (stepIdx < 3) {
      setCountdown(45);
      setIsCancelled(false);
    }
  };

  const handleReset = () => {
    setDemoState(0);
    setCountdown(45);
    setIsCancelled(false);
    setIsPlaying(true);
  };

  const handleCancelDemo = () => {
    setIsCancelled(true);
  };

  return (
    <section id="automatic-sos" className={`auto-sos-experience ${isVisible ? 'active' : ''}`}>
      <div className="auto-sos-container">
        
        {/* Section Header */}
        <div className="auto-sos-header-bar">
          <div className="auto-sos-badge-group">
            <span className="auto-sos-live-pill">
              <span className="auto-sos-radar-dot" />
              <span>HANDS-FREE PROTECTION</span>
            </span>
            <span className="auto-sos-sim-pill">
              INTERACTIVE DEMO
            </span>
          </div>

          <h2 className="auto-sos-main-heading">
            AUTOMATIC SOS.{' '}
            <span className="text-gradient-auto">HELP WITHOUT THE HESITATION.</span>
          </h2>

          <p className="auto-sos-subheading">
            Can't reach the panic button? Your watch recognizes real danger from sudden grabs and jolts, calling for help automatically.
          </p>

          {/* Interactive Simulation Progression Strip */}
          <div className="auto-sos-progress-strip" aria-label="Demonstration sequence controls">
            <div className="demo-step-buttons">
              {[
                { id: 0, label: '1. Calm Watch' },
                { id: 1, label: '2. Sudden Spike' },
                { id: 2, label: '3. Double-Check' },
                { id: 3, label: '4. SOS Armed' },
                { id: 4, label: '5. Help Notified' },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => handleSelectStep(st.id)}
                  className={`demo-step-btn ${currentStep === st.id ? 'active' : ''}`}
                  type="button"
                >
                  <span className="step-btn-dot" />
                  <span>{st.label}</span>
                </button>
              ))}
            </div>

            <div className="demo-controls-group">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="btn-playback-toggle"
                title={isPlaying ? 'Pause Auto Demonstration' : 'Play Auto Demonstration'}
                type="button"
              >
                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{isPlaying ? 'Pause' : 'Auto-Play'}</span>
              </button>
              <button
                onClick={handleReset}
                className="btn-reset-demo"
                title="Restart Demonstration"
                type="button"
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Grid: Left Content / Detection Details, Right Wearable Simulation */}
        <div className="auto-sos-grid">
          
          {/* =============================================================== */}
          {/* LEFT COLUMN: Sensor Explanations & Detection Workflow           */}
          {/* =============================================================== */}
          <div className="auto-sos-info-column">
            
            {/* Sensor Detection Inputs Panel */}
            <div className="auto-sos-card sensor-suite-card">
              <div className="card-header-line">
                <span className="card-section-title">SMART SENSORS WATCHING</span>
                <span className="card-tag-hardware">ON-WRIST ESP32</span>
              </div>

              <div className="sensor-input-grid">
                
                {/* 1. MPU-6050 Motion / Pulling Sensor */}
                <div className={`sensor-item ${currentStep >= 1 ? 'triggered' : 'nominal'}`}>
                  <div className="sensor-item-icon mpu-icon">
                    <Activity size={17} />
                  </div>
                  <div className="sensor-item-content">
                    <div className="sensor-item-top">
                      <span className="sensor-title">Jolt &amp; Pull (MPU-6050)</span>
                      <span className={`sensor-pill ${currentStep >= 1 ? 'alert' : 'ready'}`}>
                        {currentStep >= 1 ? '74.3 m/s² SPIKE' : '9.8 m/s² CALM'}
                      </span>
                    </div>
                    <p className="sensor-desc">
                      Catches violent jerking or pulling over <strong>68.0 m/s²</strong>.
                    </p>
                  </div>
                </div>

                {/* 2. FSR Pressure Sensor */}
                <div className={`sensor-item ${currentStep >= 1 ? 'triggered' : 'nominal'}`}>
                  <div className="sensor-item-icon fsr-icon">
                    <Zap size={17} />
                  </div>
                  <div className="sensor-item-content">
                    <div className="sensor-item-top">
                      <span className="sensor-title">Wrist Grab (FSR Grip)</span>
                      <span className={`sensor-pill ${currentStep >= 1 ? 'alert' : 'ready'}`}>
                        {currentStep >= 1 ? '2,180 GRIP SPIKE' : '320 NORMAL'}
                      </span>
                    </div>
                    <p className="sensor-desc">
                      Detects forceful squeezing over <strong>1,900 ADC</strong> — ignores light bumps.
                    </p>
                  </div>
                </div>

                {/* 3. Manual SOS Button */}
                <div className="sensor-item manual-item">
                  <div className="sensor-item-icon manual-icon">
                    <Hand size={17} />
                  </div>
                  <div className="sensor-item-content">
                    <div className="sensor-item-top">
                      <span className="sensor-title">Side Panic Button</span>
                      <span className="sensor-pill instant">INSTANT SOS</span>
                    </div>
                    <p className="sensor-desc">
                      Hold the physical side button to send SOS right away — zero waiting.
                    </p>
                  </div>
                </div>

                {/* 4. Acoustic Voice Distress (Conceptual Roadmap) */}
                <div className="sensor-item conceptual-item">
                  <div className="sensor-item-icon voice-icon">
                    <Volume2 size={17} />
                  </div>
                  <div className="sensor-item-content">
                    <div className="sensor-item-top">
                      <span className="sensor-title">Voice Help Trigger</span>
                      <span className="sensor-pill conceptual">FUTURE ROADMAP</span>
                    </div>
                    <p className="sensor-desc">
                      Planned phone-app update for spoken distress cues. <em>Not on current prototype.</em>
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* =============================================================== */}
          {/* RIGHT COLUMN: Visual Wearable & Live Sensor HUD Interface       */}
          {/* =============================================================== */}
          <div className="auto-sos-visual-column">
            
            {/* Wearable Stage Visual Showcase */}
            <div className="auto-sos-wearable-stage">
              
              {/* Atmospheric Ambient Glow behind watch */}
              <div 
                className="wearable-glow-halo" 
                style={{
                  background: currentStep >= 3
                    ? 'radial-gradient(circle, rgba(239, 68, 68, 0.32) 0%, rgba(185, 28, 28, 0.12) 50%, transparent 72%)'
                    : currentStep >= 1
                      ? 'radial-gradient(circle, rgba(245, 158, 11, 0.28) 0%, rgba(217, 119, 6, 0.1) 50%, transparent 72%)'
                      : 'radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, rgba(109, 40, 217, 0.08) 50%, transparent 72%)'
                }}
              />

              {/* High-Resolution Macro Wearable Visual */}
              <div className="wearable-photo-wrapper">
                <img
                  src="/assets/wearable-macro-2k.jpg"
                  srcSet="/assets/wearable-macro.jpg 1376w, /assets/wearable-macro-2k.jpg 2752w"
                  sizes="(max-width: 768px) 94vw, 540px"
                  alt="Safe Streets Wearable Device with Automatic Distress Detection"
                  className="wearable-photo-img"
                  loading="lazy"
                />

                {/* Animated Sensor Indicators overlaid directly on the watch */}
                
                {/* 1. MPU Motion Disturbance Waves around watch chassis */}
                {currentStep >= 1 && (
                  <div className="sensor-indicator-motion-ring" aria-hidden="true">
                    <span className="pulse-ring ring-1" />
                    <span className="pulse-ring ring-2" />
                  </div>
                )}

                {/* 2. FSR Wrist Grip Force Wave on watch strap */}
                {currentStep >= 1 && (
                  <div className="sensor-indicator-strap-grip" aria-hidden="true">
                    <div className="grip-pressure-glow" />
                    <span className="grip-tag">GRIP: 2,180 ADC</span>
                  </div>
                )}

                {/* 3. Dynamic OLED Display Surface Overlay */}
                <div className="watch-display-overlay" aria-hidden="true">
                  {currentStep === 0 && (
                    <div className="watch-screen calm-screen">
                      <ShieldCheck size={24} color="#10B981" />
                      <span className="screen-time">10:09 AM</span>
                      <span className="screen-badge emerald">SAFE &amp; READY</span>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="watch-screen warning-screen">
                      <Activity size={24} color="#F59E0B" className="animate-bounce" />
                      <span className="screen-warn-title">JOLT SPIKE</span>
                      <span className="screen-badge amber">74.3 m/s²</span>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="watch-screen eval-screen">
                      <ShieldAlert size={24} color="#F87171" />
                      <span className="screen-warn-title">CHECKING</span>
                      <span className="screen-badge amber">GRAB + MOTION</span>
                    </div>
                  )}

                  {currentStep >= 3 && (
                    <div className="watch-screen sos-screen">
                      <AlertOctagon size={26} color="#EF4444" />
                      <span className="screen-sos-title">AUTO SOS</span>
                      <span className="screen-badge crimson">{isCancelled ? 'CANCELLED' : 'ACTIVE'}</span>
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Live Interactive Emergency HUD Status Card */}
            <div className={`auto-sos-hud-card state-${demoState}`}>
              
              <div className="hud-card-top">
                <div className="hud-status-cluster">
                  <div className={`hud-icon-badge ${currentStep >= 3 ? 'sos' : currentStep >= 1 ? 'warn' : 'ready'}`}>
                    {currentStep >= 3 ? (
                      <AlertOctagon size={20} />
                    ) : currentStep >= 1 ? (
                      <Activity size={20} />
                    ) : (
                      <ShieldCheck size={20} />
                    )}
                  </div>
                  <div>
                    <h4 className="hud-headline">
                      {currentStep === 0 && 'ALL CALM // WATCHING OVER YOU'}
                      {currentStep === 1 && 'SUDDEN JOLT DETECTED'}
                      {currentStep === 2 && 'DANGER CONFIRMED — GRAB + JOLT'}
                      {currentStep === 3 && (isCancelled ? 'ALERT CANCELLED — YOU ARE SAFE' : 'AUTO SOS TRIGGERED')}
                      {currentStep === 4 && 'HELP ALERTED WITH LIVE LOCATION'}
                    </h4>
                    <span className="hud-subhead">
                      {currentStep === 0 && 'Securely connected • Normal everyday movement'}
                      {currentStep === 1 && 'Sharp pull detected (74.3 m/s²) — checking wrist grip next'}
                      {currentStep === 2 && 'Motion & force matched inside the 15s safety check'}
                      {currentStep === 3 && (isCancelled ? 'False alarm stopped safely — hit Replay to test again' : `You have ${countdown}s to cancel if everything is okay`)}
                      {currentStep === 4 && 'Live map & SOS alert sent to your 3 trusted contacts'}
                    </span>
                  </div>
                </div>

                <span className={`hud-state-pill ${currentStep >= 3 ? (isCancelled ? 'cancelled' : 'sos') : currentStep >= 1 ? 'warn' : 'ready'}`}>
                  {currentStep === 0 && 'CALM'}
                  {currentStep === 1 && 'SPIKE'}
                  {currentStep === 2 && 'CHECKING'}
                  {currentStep === 3 && (isCancelled ? 'CANCELLED' : 'CANCEL TIMER')}
                  {currentStep === 4 && 'ALERT SENT'}
                </span>
              </div>

              {/* Grace countdown widget when triggered */}
              {currentStep >= 3 && !isCancelled && (
                <div className="hud-countdown-module">
                  <div className="hud-countdown-row">
                    <div className="countdown-clock-item">
                      <Clock size={15} color="#EF4444" />
                      <span>Auto-Cancel Timer: <strong>{countdown}s left</strong></span>
                    </div>
                    <button
                      onClick={handleCancelDemo}
                      className="btn-hud-cancel"
                      type="button"
                    >
                      I'm Safe — Cancel
                    </button>
                  </div>
                  <div className="countdown-track">
                    <div 
                      className="countdown-fill" 
                      style={{ width: `${(countdown / 45) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Cancelled state callout */}
              {currentStep >= 3 && isCancelled && (
                <div className="hud-cancelled-module">
                  <div className="cancelled-message">
                    <CheckCircle2 size={16} color="#10B981" />
                    <span>SOS stopped safely — no false alert was sent.</span>
                  </div>
                  <button onClick={handleReset} className="btn-hud-restart" type="button">
                    <RotateCcw size={12} />
                    <span>Replay</span>
                  </button>
                </div>
              )}

              {/* Telemetry and Location-Sharing Status Strip */}
              <div className="hud-telemetry-grid">
                
                <div className="telemetry-cell">
                  <span className="telemetry-label">
                    <MapPin size={12} />
                    <span>GPS LOCATION</span>
                  </span>
                  <span className="telemetry-value">
                    {currentStep >= 3 ? '12.9716° N, 77.5946° E' : 'Locked & Ready'}
                  </span>
                </div>

                <div className="telemetry-cell">
                  <span className="telemetry-label">
                    <Users size={12} />
                    <span>TRUSTED CIRCLE</span>
                  </span>
                  <span className="telemetry-value">
                    {currentStep >= 4 ? '3 Alerted (SMS + Map)' : '3 Contacts Ready'}
                  </span>
                </div>

                <div className="telemetry-cell">
                  <span className="telemetry-label">
                    <Radio size={12} />
                    <span>DETERRENT SIREN</span>
                  </span>
                  <span className="telemetry-value">
                    {currentStep >= 3 ? '105dB Siren Active' : 'Standby (Quiet)'}
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Configured Detection Workflow Evaluation Engine (Full-Width Pipeline) */}
        <div className="auto-sos-card workflow-engine-card workflow-engine-fullwidth">
          <div className="card-header-line">
            <span className="card-section-title">HOW THE WATCH DECIDES IN REAL TIME</span>
            <span className="card-tag-engine">15s SAFETY CHECK</span>
          </div>

          <div className="workflow-steps-list">
            {/* Step 1: Telemetry Sampling */}
            <div className={`engine-step ${currentStep >= 0 ? 'active' : ''}`}>
              <div className="engine-step-badge">01</div>
              <div className="engine-step-text">
                <span className="engine-step-title">Constant Listening</span>
                <span className="engine-step-detail">Scans motion &amp; wrist grip 50× every second (20ms).</span>
              </div>
            </div>

            {/* Step 2: Event Detection */}
            <div className={`engine-step ${currentStep >= 1 ? 'active alert-step' : ''}`}>
              <div className="engine-step-badge">02</div>
              <div className="engine-step-text">
                <span className="engine-step-title">Sudden Spike Caught</span>
                <span className="engine-step-detail">
                  {currentStep >= 1 
                    ? 'Violent jolt (>68 m/s²) flagged to double-check.' 
                    : 'Waiting for any unusual impact or pull.'}
                </span>
              </div>
            </div>

            {/* Step 3: Trigger Condition Satisfaction */}
            <div className={`engine-step ${currentStep >= 2 ? 'active alert-step' : ''}`}>
              <div className="engine-step-badge">03</div>
              <div className="engine-step-text">
                <span className="engine-step-title">Two-Signal Check</span>
                <span className="engine-step-detail">
                  {currentStep >= 2 
                    ? 'Grip + motion matched — real struggle verified.' 
                    : 'Filtering out normal walking & bumps.'}
                </span>
              </div>
            </div>

            {/* Step 4: Autonomous Emergency Dispatch */}
            <div className={`engine-step ${currentStep >= 3 ? 'active confirmed-step' : ''}`}>
              <div className="engine-step-badge">04</div>
              <div className="engine-step-text">
                <span className="engine-step-title">Auto SOS Fires</span>
                <span className="engine-step-detail">
                  {currentStep >= 3 
                    ? '45s safety timer running with live GPS locked.' 
                    : 'Armed whenever real danger occurs.'}
                </span>
              </div>
            </div>
          </div>

          {/* Safety & Realism Disclaimer Callout */}
          <div className="safety-realism-callout">
            <Info size={14} className="text-amber-400 shrink-0" />
            <p>
              <strong>Demo Preview:</strong> Shows the prototype's automatic detection flow. Real-world use depends on snug wrist fit and calibration, and never dials 911 from this browser preview.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
