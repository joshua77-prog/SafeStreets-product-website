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
              <span>AUTONOMOUS DISTRESS DETECTION</span>
            </span>
            <span className="auto-sos-sim-pill">
              SIMULATED DEMONSTRATION
            </span>
          </div>

          <h2 className="auto-sos-main-heading">
            AUTOMATIC SOS. <br className="hidden-mobile" />
            <span className="text-gradient-auto">HELP WITHOUT THE HESITATION.</span>
          </h2>

          <p className="auto-sos-subheading">
            Safe Streets is designed to detect potential distress events through connected sensors and initiate an intelligent emergency workflow, helping reduce dependence on manually pressing the SOS button.
          </p>

          {/* Interactive Simulation Progression Strip */}
          <div className="auto-sos-progress-strip" aria-label="Demonstration sequence controls">
            <div className="demo-step-buttons">
              {[
                { id: 0, label: '1. Calm Ready' },
                { id: 1, label: '2. Motion Spike' },
                { id: 2, label: '3. Evaluating' },
                { id: 3, label: '4. SOS Active' },
                { id: 4, label: '5. Location Broadcast' },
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
                <span className="card-section-title">CONFIGURED SENSOR SUITE</span>
                <span className="card-tag-hardware">ESP32 REAL-TIME</span>
              </div>

              <div className="sensor-input-grid">
                
                {/* 1. MPU-6050 Motion / Pulling Sensor */}
                <div className={`sensor-item ${currentStep >= 1 ? 'triggered' : 'nominal'}`}>
                  <div className="sensor-item-icon mpu-icon">
                    <Activity size={17} />
                  </div>
                  <div className="sensor-item-content">
                    <div className="sensor-item-top">
                      <span className="sensor-title">Movement &amp; Pulling (MPU-6050)</span>
                      <span className={`sensor-pill ${currentStep >= 1 ? 'alert' : 'ready'}`}>
                        {currentStep >= 1 ? '74.3 m/s² (SPIKE)' : '9.8 m/s² (NORMAL)'}
                      </span>
                    </div>
                    <p className="sensor-desc">
                      Continuous 6-axis gyroscopic and acceleration forensics. Detects forceful jerking, sudden struggle, or violent disturbance exceeding the <strong>68.0 m/s² threshold</strong>.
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
                      <span className="sensor-title">Tactile Grip &amp; Force (FSR)</span>
                      <span className={`sensor-pill ${currentStep >= 1 ? 'alert' : 'ready'}`}>
                        {currentStep >= 1 ? '2,180 ADC (EXCEEDED)' : '320 ADC (NORMAL)'}
                      </span>
                    </div>
                    <p className="sensor-desc">
                      Piezoresistive wrist force sensor. Differentiates incidental bumps from aggressive grasping or abduction resistance exceeding <strong>1,900 ADC</strong>.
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
                      <span className="sensor-title">Manual Tactile SOS Override</span>
                      <span className="sensor-pill instant">INSTANT OVERRIDE</span>
                    </div>
                    <p className="sensor-desc">
                      A dedicated physical button on the watch chassis provides an additional activation method, instantly triggering SOS without waiting for sensor thresholds.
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
                      <span className="sensor-title">Voice Distress Detection</span>
                      <span className="sensor-pill conceptual">CONCEPTUAL ROADMAP</span>
                    </div>
                    <p className="sensor-desc">
                      Planned future companion smartphone integration for ambient vocal keywords. <em>Not implemented on current ESP32 wearable hardware prototype.</em>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Configured Detection Workflow Evaluation Engine */}
            <div className="auto-sos-card workflow-engine-card">
              <div className="card-header-line">
                <span className="card-section-title">INTELLIGENT EVALUATION ENGINE</span>
                <span className="card-tag-engine">15s EVIDENCE WINDOW</span>
              </div>

              <div className="workflow-steps-list">
                
                {/* Step 1: Telemetry Sampling */}
                <div className={`engine-step ${currentStep >= 0 ? 'active' : ''}`}>
                  <div className="engine-step-badge">01</div>
                  <div className="engine-step-text">
                    <span className="engine-step-title">Multi-Sensor Telemetry Sampling</span>
                    <span className="engine-step-detail">Microcontroller samples inertial and force matrices every 20ms.</span>
                  </div>
                </div>

                {/* Step 2: Event Detection */}
                <div className={`engine-step ${currentStep >= 1 ? 'active alert-step' : ''}`}>
                  <div className="engine-step-badge">02</div>
                  <div className="engine-step-text">
                    <span className="engine-step-title">Unusual Movement / Grip Event</span>
                    <span className="engine-step-detail">
                      {currentStep >= 1 
                        ? 'Disturbance registered: Acceleration exceeded 68 m/s².' 
                        : 'Awaiting unusual kinetic disturbance.'}
                    </span>
                  </div>
                </div>

                {/* Step 3: Trigger Condition Satisfaction */}
                <div className={`engine-step ${currentStep >= 2 ? 'active alert-step' : ''}`}>
                  <div className="engine-step-badge">03</div>
                  <div className="engine-step-text">
                    <span className="engine-step-title">Trigger Condition Correlation</span>
                    <span className="engine-step-detail">
                      {currentStep >= 2 
                        ? 'Dual evidence confirmed: Force & kinematics both meet emergency threshold.' 
                        : 'Biomechanical noise filtering active.'}
                    </span>
                  </div>
                </div>

                {/* Step 4: Autonomous Emergency Dispatch */}
                <div className={`engine-step ${currentStep >= 3 ? 'active confirmed-step' : ''}`}>
                  <div className="engine-step-badge">04</div>
                  <div className="engine-step-text">
                    <span className="engine-step-title">Automatic SOS Activation</span>
                    <span className="engine-step-detail">
                      {currentStep >= 3 
                        ? 'Emergency protocol engaged: Grace window running & GPS satellite lock.' 
                        : 'Standby for verified trigger.'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Safety & Realism Disclaimer Callout */}
              <div className="safety-realism-callout">
                <Info size={14} className="text-amber-400 shrink-0" />
                <p>
                  <strong>Demonstration Notice:</strong> This interactive model illustrates the prototype's configured detection logic. Automatic detection depends on physical sensor contact and calibration, and does not trigger live calls or real GPS tracking.
                </p>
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
                    <span className="grip-tag">FSR GRIP: 2180 ADC</span>
                  </div>
                )}

                {/* 3. Dynamic OLED Display Surface Overlay */}
                <div className="watch-display-overlay" aria-hidden="true">
                  {currentStep === 0 && (
                    <div className="watch-screen calm-screen">
                      <ShieldCheck size={26} color="#10B981" />
                      <span className="screen-time">10:09 AM</span>
                      <span className="screen-badge emerald">MONITORING</span>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="watch-screen warning-screen">
                      <Activity size={26} color="#F59E0B" className="animate-bounce" />
                      <span className="screen-warn-title">MOTION SPIKE</span>
                      <span className="screen-badge amber">74.3 m/s²</span>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="watch-screen eval-screen">
                      <ShieldAlert size={26} color="#F87171" />
                      <span className="screen-warn-title">EVALUATING</span>
                      <span className="screen-badge amber">EVIDENCE CORRELATION</span>
                    </div>
                  )}

                  {currentStep >= 3 && (
                    <div className="watch-screen sos-screen">
                      <AlertOctagon size={28} color="#EF4444" />
                      <span className="screen-sos-title">SOS AUTO</span>
                      <span className="screen-badge crimson">{isCancelled ? 'DISARMED' : 'ACTIVE'}</span>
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
                      {currentStep === 0 && 'SYSTEM STANDBY // CALM MONITORING'}
                      {currentStep === 1 && 'UNUSUAL MOVEMENT DETECTED'}
                      {currentStep === 2 && 'POTENTIAL DISTRESS DETECTED'}
                      {currentStep === 3 && (isCancelled ? 'ALERT CANCELLED BY USER' : 'AUTOMATIC SOS ACTIVATED')}
                      {currentStep === 4 && 'LOCATION DISPATCHING TO TRUSTED CIRCLE'}
                    </h4>
                    <span className="hud-subhead">
                      {currentStep === 0 && 'Connected via TLS • Biomechanical sensors calibrated to nominal baseline'}
                      {currentStep === 1 && '6-axis inertial sensor registered violent spike (74.3 m/s² > 68 m/s²)'}
                      {currentStep === 2 && 'Evaluating 15s correlation window • FSR grip force threshold satisfied'}
                      {currentStep === 3 && (isCancelled ? 'Demonstration simulation reset available' : `Cancellation grace window active: ${countdown}s remaining`)}
                      {currentStep === 4 && 'Encrypted telemetry stream sent to 3 emergency contacts'}
                    </span>
                  </div>
                </div>

                <span className={`hud-state-pill ${currentStep >= 3 ? (isCancelled ? 'cancelled' : 'sos') : currentStep >= 1 ? 'warn' : 'ready'}`}>
                  {currentStep === 0 && 'STANDBY'}
                  {currentStep === 1 && 'ANOMALY'}
                  {currentStep === 2 && 'EVALUATING'}
                  {currentStep === 3 && (isCancelled ? 'DISARMED' : 'GRACE PERIOD')}
                  {currentStep === 4 && 'BROADCASTING'}
                </span>
              </div>

              {/* Grace countdown widget when triggered */}
              {currentStep >= 3 && !isCancelled && (
                <div className="hud-countdown-module">
                  <div className="hud-countdown-row">
                    <div className="countdown-clock-item">
                      <Clock size={15} color="#EF4444" />
                      <span>Grace Cancellation Window: <strong>{countdown}s remaining</strong></span>
                    </div>
                    <button
                      onClick={handleCancelDemo}
                      className="btn-hud-cancel"
                      type="button"
                    >
                      Cancel Alert (I'm Safe)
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
                    <span>Emergency broadcast disarmed. False alarm prevented during grace window.</span>
                  </div>
                  <button onClick={handleReset} className="btn-hud-restart" type="button">
                    <RotateCcw size={12} />
                    <span>Restart Simulation</span>
                  </button>
                </div>
              )}

              {/* Telemetry and Location-Sharing Status Strip */}
              <div className="hud-telemetry-grid">
                
                <div className="telemetry-cell">
                  <span className="telemetry-label">
                    <MapPin size={12} />
                    <span>GPS COORDINATES</span>
                  </span>
                  <span className="telemetry-value">
                    {currentStep >= 3 ? '12.9716° N, 77.5946° E' : 'LOCKED (UART RX16)'}
                  </span>
                </div>

                <div className="telemetry-cell">
                  <span className="telemetry-label">
                    <Users size={12} />
                    <span>TRUSTED CIRCLE</span>
                  </span>
                  <span className="telemetry-value">
                    {currentStep >= 4 ? '3 NOTIFIED (SMS + MAP)' : '3 CONTACTS ARMED'}
                  </span>
                </div>

                <div className="telemetry-cell">
                  <span className="telemetry-label">
                    <Radio size={12} />
                    <span>ACOUSTIC SIREN</span>
                  </span>
                  <span className="telemetry-value">
                    {currentStep >= 3 ? '105dB ALARM ARMED' : 'STANDBY (GPIO 26)'}
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
