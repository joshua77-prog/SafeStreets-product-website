import React, { useState, useEffect } from 'react';
import { 
  AlertOctagon, 
  MapPin, 
  Radio, 
  Users, 
  Clock, 
  Activity, 
  Zap, 
  Hand, 
  CheckCircle2, 
  RotateCcw, 
  Info,
  Volume2
} from 'lucide-react';

export default function SosInterface({ isVisible = true }) {
  // Demonstration interactive state for grace countdown
  const [countdown, setCountdown] = useState(45);
  const [isCancelled, setIsCancelled] = useState(false);


  useEffect(() => {
    let timer;
    if (isVisible && countdown > 0 && !isCancelled) {
      timer = setInterval(() => {
        setCountdown((prev) => (prev > 1 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isVisible, countdown, isCancelled]);

  const handleResetSimulation = () => {
    setCountdown(45);
    setIsCancelled(false);
  };

  const handleCancelSos = () => {
    setIsCancelled(true);
  };

  return (
    <div className={`sos-experience-container ${isVisible ? 'active' : ''}`}>
      
      {/* Header */}
      <div className="sos-header-bar">
        <div className="sos-badge-group">
          <span className="sos-live-pill">
            <span className="sos-alert-dot" />
            <span>SMART SOS PROTECTION</span>
          </span>
          <span className="sos-sim-badge">
            LIVE INTERACTIVE PREVIEW
          </span>
        </div>
        <h2 className="sos-main-heading">
          WHEN IT MATTERS, <span className="text-gradient-crimson">HELP IS CLOSER.</span>
        </h2>
        <p className="sos-subheading">
          Smart wrist sensors tell everyday movement apart from real danger — giving you 45 seconds to cancel accidental triggers before alerting anyone.
        </p>
      </div>

      {/* Main SOS Layout: Detection Inputs + Emergency Card */}
      <div className="sos-content-grid">
        
        {/* Left Column: Illustrative Detection Inputs Feeding Safety Workflow */}
        <div className="sos-detection-column">
          <div className="sos-sensor-panel">
            <div className="panel-title-row">
              <span className="panel-section-label">HOW DANGER IS DETECTED</span>
              <span className="hardware-spec-tag">DUAL-SENSOR GUARD</span>
            </div>
            
            <p className="sensor-panel-intro">
              Confirming two physical signals together prevents false alarms:
            </p>

            <div className="detection-input-list">
              
              {/* Input 1: Force & Grip Sensor */}
              <div className="input-sensor-card active-trigger">
                <div className="input-icon-box fsr-icon">
                  <Zap size={18} />
                </div>
                <div className="input-info">
                  <div className="input-header-line">
                    <span className="input-name">Wrist Grab &amp; Pull (FSR)</span>
                    <span className="trigger-status-badge triggered">2,180 / 1,900 GRIP SPIKE</span>
                  </div>
                  <p className="input-detail">
                    Senses forceful squeezing or grabbing on your wrist while ignoring casual bumps.
                  </p>
                </div>
              </div>

              {/* Input 2: Kinematic Motion & Gyro */}
              <div className="input-sensor-card active-trigger">
                <div className="input-icon-box mpu-icon">
                  <Activity size={18} />
                </div>
                <div className="input-info">
                  <div className="input-header-line">
                    <span className="input-name">Sudden Jolt &amp; Struggle (MPU-6050)</span>
                    <span className="trigger-status-badge triggered">74.3 / 68.0 m/s²</span>
                  </div>
                  <p className="input-detail">
                    Spots violent shaking or pulling inside a 15-second verification window.
                  </p>
                </div>
              </div>

              {/* Input 3: Manual SOS Button */}
              <div className="input-sensor-card">
                <div className="input-icon-box button-icon">
                  <Hand size={18} />
                </div>
                <div className="input-info">
                  <div className="input-header-line">
                    <span className="input-name">Physical Side Button</span>
                    <span className="trigger-status-badge ready">2s INSTANT HOLD</span>
                  </div>
                  <p className="input-detail">
                    Hold the watch side button for 2 seconds to launch SOS immediately — no waiting.
                  </p>
                </div>
              </div>

              {/* Conceptual / Future Roadmapped Input */}
              <div className="input-sensor-card conceptual-card">
                <div className="input-icon-box voice-icon">
                  <Volume2 size={18} />
                </div>
                <div className="input-info">
                  <div className="input-header-line">
                    <span className="input-name">Voice Distress Detection</span>
                    <span className="trigger-status-badge conceptual">FUTURE ROADMAP</span>
                  </div>
                  <p className="input-detail">
                    Planned phone-app update for spoken help phrases. <em>Not active on current prototype.</em>
                  </p>
                </div>
              </div>

            </div>

            {/* Hardware summary note */}
            <div className="disclaimer-callout">
              <Info size={13} className="text-slate-400" />
              <span>
                <strong>On-Wrist Speed:</strong> Your watch checks motion and grip locally on the ESP32 chip before notifying your circle.
              </span>
            </div>

          </div>
        </div>

        {/* Right Column: Floating Emergency Card & Response Timeline */}
        <div className="sos-alert-column">
          <div className="floating-sos-card">
            
            {/* SOS Card Header */}
            <div className="sos-card-header">
              <div className="sos-title-cluster">
                <div className="sos-icon-pulse">
                  <AlertOctagon size={22} className="text-red-400" />
                </div>
                <div>
                  <h3 className="sos-card-title">SOS ALERT TRIGGERED</h3>
                  <span className="sos-card-subtitle">
                    {isCancelled 
                      ? 'STAND-DOWN CONFIRMED — NO ALERT SENT' 
                      : countdown > 0 
                        ? `SAFETY CANCEL WINDOW: ${countdown}s` 
                        : 'HELP ALERT SENT TO YOUR CIRCLE'}
                  </span>
                </div>
              </div>
              <span className={`sos-status-chip ${isCancelled ? 'cancelled' : countdown > 0 ? 'grace' : 'confirmed'}`}>
                {isCancelled ? 'SAFE / CANCELLED' : countdown > 0 ? 'CANCEL WINDOW' : 'ALERT SENT'}
              </span>
            </div>

            {/* Interactive Grace Countdown Simulation Widget */}
            {!isCancelled ? (
              <div className="grace-countdown-bar">
                <div className="countdown-info-row">
                  <div className="countdown-time-display">
                    <Clock size={14} className="text-red-400" />
                    <span>Sending help in <strong>{countdown}s</strong> unless cancelled</span>
                  </div>
                  <button 
                    onClick={handleCancelSos}
                    className="btn-cancel-sos"
                    title="Cancel accidental trigger simulation"
                    aria-label="Cancel distress alert demonstration"
                  >
                    I'm Safe — Cancel
                  </button>
                </div>
                <div className="countdown-progress-track" role="progressbar" aria-valuenow={countdown} aria-valuemin={0} aria-valuemax={45} aria-label="SOS cancel countdown timer">
                  <div 
                    className="countdown-progress-fill" 
                    style={{ width: `${(countdown / 45) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="grace-cancelled-bar" role="status" aria-live="polite">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <span>Alert cancelled in time. No contacts were notified.</span>
                <button onClick={handleResetSimulation} className="btn-reset-sim" aria-label="Restart distress simulation countdown">
                  <RotateCcw size={12} />
                  <span>Replay Demo</span>
                </button>
              </div>
            )}

            {/* Live Location Telemetry & Mini-Map Inset */}
            <div className="telemetry-inset-grid">
              
              {/* Mini Map Inset */}
              <div className="mini-map-box">
                <div className="mini-map-header">
                  <MapPin size={12} className="text-red-400" />
                  <span>LIVE GPS PINPOINT</span>
                </div>
                <div className="mini-map-canvas">
                  <svg viewBox="0 0 200 110" className="mini-map-svg">
                    <rect width="200" height="110" fill="#0C0717" />
                    {/* Grid roads */}
                    <path d="M 0 35 L 200 35" stroke="#251842" strokeWidth="4" />
                    <path d="M 0 75 L 200 75" stroke="#251842" strokeWidth="4" />
                    <path d="M 60 0 L 60 110" stroke="#251842" strokeWidth="4" />
                    <path d="M 140 0 L 140 110" stroke="#251842" strokeWidth="4" />
                    {/* Pulsing Emergency Pin */}
                    <circle cx="100" cy="55" r="18" fill="rgba(239, 68, 68, 0.25)" className="sonar-ring" />
                    <circle cx="100" cy="55" r="6" fill="#EF4444" stroke="#ffffff" strokeWidth="2" />
                    <rect x="70" y="24" width="60" height="15" rx="3" fill="rgba(13, 8, 24, 0.9)" stroke="rgba(239, 68, 68, 0.5)" />
                    <text x="100" y="34" fill="#FCA5A5" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">12.9715, 77.5945</text>
                  </svg>
                </div>
              </div>

              {/* Broadcast Telemetry Status List */}
              <div className="broadcast-status-list">
                
                {/* Status Item 1: Location Sharing */}
                <div className="broadcast-item">
                  <div className="broadcast-icon-wrap">
                    <Radio size={14} className="text-emerald-400" />
                  </div>
                  <div>
                    <span className="broadcast-label">Live Location Link</span>
                    <span className="broadcast-val">Real-time GPS map shared automatically</span>
                  </div>
                </div>

                {/* Status Item 2: Trusted Contacts */}
                <div className="broadcast-item">
                  <div className="broadcast-icon-wrap">
                    <Users size={14} className="text-violet-400" />
                  </div>
                  <div>
                    <span className="broadcast-label">Trusted Circle Alert</span>
                    <span className="broadcast-val">3 emergency contacts notified together</span>
                  </div>
                </div>

                {/* Status Item 3: Acoustic Deterrence */}
                <div className="broadcast-item">
                  <div className="broadcast-icon-wrap">
                    <Volume2 size={14} className="text-amber-400" />
                  </div>
                  <div>
                    <span className="broadcast-label">105dB Deterrent Siren</span>
                    <span className="broadcast-val">Loud alarm draws nearby help &amp; deters threats</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Response Timeline: 6 Clear Stages */}
            <div className="emergency-timeline-section">
              <span className="timeline-title">WHAT HAPPENS SECOND BY SECOND</span>
              
              <div className="timeline-step-list">
                
                {/* Step 1 */}
                <div className="timeline-step done">
                  <div className="step-marker"><CheckCircle2 size={12} /></div>
                  <div className="step-content">
                    <span className="step-time">0.0s</span>
                    <span className="step-text">Grab &amp; sudden jolt sensed on wrist</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="timeline-step done">
                  <div className="step-marker"><CheckCircle2 size={12} /></div>
                  <div className="step-content">
                    <span className="step-time">1.2s</span>
                    <span className="step-text">15s double-check passes — 45s cancel timer begins</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className={`timeline-step ${countdown === 0 ? 'done' : 'active'}`}>
                  <div className="step-marker">{countdown === 0 ? <CheckCircle2 size={12} /> : '3'}</div>
                  <div className="step-content">
                    <span className="step-time">45s</span>
                    <span className="step-text">No cancel — SOS alert &amp; coordinates sent</span>
                  </div>
                </div>

                {/* Step 4 */}
                <div className={`timeline-step ${countdown === 0 ? 'done' : 'pending'}`}>
                  <div className="step-marker">4</div>
                  <div className="step-content">
                    <span className="step-time">46s</span>
                    <span className="step-text">Live map link reaches your 3 trusted contacts</span>
                  </div>
                </div>

                {/* Step 5 */}
                <div className={`timeline-step ${countdown === 0 ? 'done' : 'pending'}`}>
                  <div className="step-marker">5</div>
                  <div className="step-content">
                    <span className="step-time">47s</span>
                    <span className="step-text">Watch pulses guide you toward nearest Safe Haven</span>
                  </div>
                </div>

                {/* Step 6 (Conceptual integration) */}
                <div className="timeline-step conceptual">
                  <div className="step-marker">Next</div>
                  <div className="step-content">
                    <span className="step-time">Future</span>
                    <span className="step-text">Direct emergency responder dispatch (Planned)</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Mandatory Demonstration Safety Notice */}
            <div className="safety-simulation-footer">
              <span className="footer-warning-pill">DEMO ONLY</span>
              <p>
                Interactive preview only — does not dial 911 or send real GPS alerts outside your browser.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
