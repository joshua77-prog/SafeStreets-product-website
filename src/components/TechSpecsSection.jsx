import React from 'react';
import { 
  Cpu, 
  Activity, 
  Compass, 
  Radio, 
  Volume2, 
  Layers, 
  CheckCircle2,
  Clock,
  Zap
} from 'lucide-react';

export default function TechSpecsSection() {
  const hardwareFeatures = [
    {
      icon: <Cpu className="text-violet-400" size={24} />,
      title: "ESP32 Brain Inside",
      subtitle: "Dual-Core Low-Power Chip",
      description: "Runs real-time safety checks locally on your wrist with encrypted wireless alerts and fail-safe protection.",
      badge: "Firmware v2.4",
      highlight: "240 MHz Clock"
    },
    {
      icon: <Activity className="text-violet-400" size={24} />,
      title: "MPU-6050 Motion Sensor",
      subtitle: "6-Axis Struggle Detection",
      description: "Tracks speed and tilt constantly — flagging sudden violent jerks above 68.0 m/s².",
      badge: "Motion Guard",
      highlight: "68.0 m/s² Trigger"
    },
    {
      icon: <Zap className="text-violet-400" size={24} />,
      title: "FSR Grip Pressure Sensor",
      subtitle: "Forced Grab Detection",
      description: "Calibrated to 1,900 ADC so forceful wrist grabbing triggers help while everyday bumps don't.",
      badge: "Pin 34 Sensor",
      highlight: "1,900 ADC Grip"
    },
    {
      icon: <Compass className="text-violet-400" size={24} />,
      title: "TinyGPS++ Live Tracker",
      subtitle: "Pinpoint Location + Offline Queue",
      description: "Continuously locks satellite coordinates and caches telemetry safely if cellular coverage drops.",
      badge: "High Precision",
      highlight: "UART RX16 / TX17"
    },
    {
      icon: <Radio className="text-violet-400" size={24} />,
      title: "Silent Wrist Haptics",
      subtitle: "Hands-Free Turn & Path Buzzes",
      description: "Sends crisp, quiet vibration pulses whenever you wander away from your chosen Safe Route.",
      badge: "GPIO 25 Motor",
      highlight: "Quiet Alerts"
    },
    {
      icon: <Volume2 className="text-violet-400" size={24} />,
      title: "105dB Deterrent Siren",
      subtitle: "High-Decibel Emergency Alarm",
      description: "Sounds a loud pulsing alarm when SOS confirms — deterring attackers and calling nearby attention.",
      badge: "GPIO 26 Buzzer",
      highlight: "105 dB Output"
    }
  ];

  return (
    <section id="tech-specs" className="tech-overview-section">
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 4rem auto' }}>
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
            <Layers size={14} />
            <span>AUTHENTIC HARDWARE ARCHITECTURE</span>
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
            ENGINEERED FOR THE UNEXPECTED.
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.08rem', lineHeight: 1.55 }}>
            Lightweight enough for everyday wear, smart enough to double-check every signal so real danger never slips past and false alarms stay out.
          </p>
        </div>

        {/* Dual-Sensor Correlation Feature Spotlight */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(21, 15, 38, 0.8) 0%, rgba(13, 8, 24, 0.95) 100%)',
            border: '1px solid rgba(167, 139, 250, 0.25)',
            borderRadius: '24px',
            padding: '2.8rem 3.5vw',
            marginBottom: '4rem',
            boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--emerald-safe)',
                background: 'rgba(16, 185, 129, 0.1)',
                padding: '0.3rem 0.8rem',
                borderRadius: '6px',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                marginBottom: '1rem',
              }}
            >
              <Clock size={13} />
              <span>15-SECOND EVIDENCE WINDOW</span>
            </div>
            <h3 style={{ fontSize: '1.9rem', marginBottom: '1rem', lineHeight: 1.25 }}>
              Two Signals Agree — Zero Guesswork
            </h3>
            <p style={{ color: '#94a3b8', lineHeight: 1.6, fontSize: '0.98rem', marginBottom: '1.5rem' }}>
              Simple panic buttons fail if you can't press them. Inside a 15-second check window, Safe Streets confirms true distress only when a tight wrist grab (<strong>&gt;1,900 ADC</strong>) happens with sudden violent motion (<strong>&gt;68.0 m/s²</strong>).
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0', fontSize: '0.9rem' }}>
                <CheckCircle2 size={16} color="#10B981" />
                <span>Won't misfire while running, dancing, or commuting</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0', fontSize: '0.9rem' }}>
                <CheckCircle2 size={16} color="#10B981" />
                <span>45-second one-tap cancel timer right on wrist &amp; phone</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0', fontSize: '0.9rem' }}>
                <CheckCircle2 size={16} color="#10B981" />
                <span>Sends instant GPS location &amp; trigger reason via /api/hardware/sos</span>
              </div>
            </div>
          </div>

          {/* Forensic Telemetry Code Block Mockup */}
          <div
            style={{
              background: '#07040d',
              border: '1px solid rgba(167, 139, 250, 0.2)',
              borderRadius: '16px',
              padding: '1.8rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              lineHeight: 1.6,
              color: '#c4b5fd',
              boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.8)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
              </div>
              <span style={{ color: '#64748b', fontSize: '0.72rem' }}>ESP32_TELEMETRY.json</span>
            </div>
            <pre style={{ margin: 0, overflowX: 'auto' }}>
{`{
  "deviceId": "ESP32-SAFE-STREETS",
  "event": "SOS_TRIGGERED",
  "reason": "FSR_GRIP + MPU_MOTION_SPIKE",
  "evidenceWindowMs": 15000,
  "fsrValue": 2180,
  "mpuAcceleration": 74.32,
  "gpsAvailable": true,
  "latitude": 12.971598,
  "longitude": 77.594562,
  "countdownActive": true,
  "graceSecondsRemaining": 45
}`}
            </pre>
          </div>
        </div>

        {/* 6 Grid Hardware Features */}
        <div className="tech-grid">
          {hardwareFeatures.map((feat, idx) => (
            <div key={idx} className="tech-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(139, 92, 246, 0.12)',
                    border: '1px solid rgba(167, 139, 250, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {feat.icon}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--violet-bright)',
                    background: 'rgba(139, 92, 246, 0.15)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(167, 139, 250, 0.25)',
                  }}
                >
                  {feat.badge}
                </span>
              </div>

              <h4 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                {feat.title}
              </h4>
              <h5 style={{ fontSize: '0.82rem', color: 'var(--violet-bright)', fontWeight: 500, marginBottom: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {feat.subtitle}
              </h5>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.55 }}>
                {feat.description}
              </p>

              <div
                style={{
                  marginTop: '1.25rem',
                  paddingTop: '0.9rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--emerald-safe)',
                }}
              >
                <span>SPEC:</span>
                <span style={{ fontWeight: 600 }}>{feat.highlight}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
