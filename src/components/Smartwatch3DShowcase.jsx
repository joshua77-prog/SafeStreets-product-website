import React, { useState, useEffect, useRef } from 'react';
import '../styles/smartwatch3d.css';
import { 
  ShieldCheck, 
  Compass, 
  Navigation, 
  AlertOctagon, 
  Activity, 
  Zap, 
  Clock, 
  Battery, 
  RotateCcw, 
  Maximize2,
  MapPin
} from 'lucide-react';

/**
 * Smartwatch3DShowcase
 * 
 * Premium Vizcom-inspired 3D-style smartwatch showcase.
 * Employs CSS 3D transforms, perspective, layered contact/penumbra shadows,
 * purple studio lighting, dynamic specular crystal reflections,
 * and high-resolution Retina product rendering.
 * 
 * Features 3 animated OLED watch display states:
 * 1. Standby / Normal Watch Face (Clock, ECG heartbeat, battery, satellite lock)
 * 2. Safe Route / Fast Route Navigation HUD (Vector route map, turn-by-turn guidance, safety score)
 * 3. Crimson SOS Emergency Interface (Distress countdown, live GPS telemetry, pulse rings)
 * 
 * All screen elements and indicators are sub-pixel locked to the watch display anchor.
 */
export default function Smartwatch3DShowcase({
  cameraRigRef,
  watchChassisRef,
  shadowRef,
  sosGlowRef,
  screenStandbyRef,
  screenRouteRef,
  screenSosRef,
  displayMode = 'standby', // 'standby' | 'route' | 'sos'
  selectedRoute = 0, // 0: safe, 1: fast
  onToggleRoute,
  onChangeDisplayMode,
  isCloseUp = false,
  onToggleCloseUp
}) {
  // User overrides via interactive studio controls (if clicked)
  const [userMode, setUserMode] = useState(null);
  const [userRoute, setUserRoute] = useState(null);
  const [sosCountdown, setSosCountdown] = useState(42);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Active mode is either user's direct click selection or scroll-driven prop
  const activeMode = userMode ?? displayMode;
  const activeRoute = userRoute ?? selectedRoute;

  // SOS countdown simulation when in SOS mode
  useEffect(() => {
    let timer;
    if (activeMode === 'sos') {
      timer = setInterval(() => {
        setSosCountdown((prev) => (prev > 1 ? prev - 1 : 45));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeMode]);

  // Interactive 3D mouse parallax on desktop (subtle physical response)
  const handleMouseMove = (e) => {
    if (window.innerWidth < 768 || isCloseUp) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseParallax({
      x: normX * 3, // ±1.5 deg max subtle parallax
      y: -normY * 3,
    });
  };

  const handleMouseLeave = () => {
    setMouseParallax({ x: 0, y: 0 });
  };

  const handleModeChange = (mode) => {
    setUserMode(mode);
    if (onChangeDisplayMode) {
      onChangeDisplayMode(mode);
    }
  };

  const handleRouteChange = (routeIdx) => {
    setUserRoute(routeIdx);
    if (onToggleRoute) {
      onToggleRoute(routeIdx);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="smartwatch-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* =================================================================== */}
      {/* STUDIO LIGHTING RIG (VIZCOM-INSPIRED PURPLE PRODUCT STUDIO)         */}
      {/* =================================================================== */}
      <div className="studio-light-rig" aria-hidden="true">
        {/* Top-Center Key Light (Soft cool studio white) */}
        <div className="studio-key-light" />

        {/* Ambient Deep Obsidian Studio Backdrop */}
        <div className="studio-ambient-vignette" />

        {/* Studio Violet Rim Light (Focused on the metallic chamfer edges) */}
        <div className="studio-purple-rim-right" />
        <div className="studio-purple-rim-left" />

        {/* Studio Ground Plane Horizon Grid */}
        <div className="studio-floor-grid" />
      </div>

      {/* =================================================================== */}
      {/* 3D CAMERA RIG (Animated by GSAP ScrollTrigger)                       */}
      {/* =================================================================== */}
      <div 
        ref={cameraRigRef} 
        className={`smartwatch-camera-rig ${isCloseUp ? 'camera-closeup' : ''}`}
      >
        {/* ================================================================= */}
        {/* LAYERED REALISTIC GROUND SHADOW (3D perspective floor plane)       */}
        {/* ================================================================= */}
        <div ref={shadowRef} className="smartwatch-ground-shadow" aria-hidden="true">
          {/* Dense contact shadow directly underneath the chassis */}
          <div className="shadow-contact-core" />
          {/* Soft diffuse studio penumbra with faint purple ambient bounce */}
          <div className="shadow-diffuse-penumbra" />
          {/* Floor purple bounce highlight */}
          <div className="shadow-violet-bounce" />
        </div>

        {/* ================================================================= */}
        {/* FLOATING WATCH CHASSIS (CSS 3D Transforms, Depth & Angle)          */}
        {/* ================================================================= */}
        <div 
          ref={watchChassisRef}
          className="smartwatch-floating-chassis"
          style={{
            transform: !isCloseUp && (mouseParallax.x || mouseParallax.y)
              ? `rotateY(${mouseParallax.x}deg) rotateX(${mouseParallax.y}deg)`
              : undefined,
          }}
        >
          {/* High-Resolution Retina Product Asset (2752x1536 Macro) */}
          <div className="smartwatch-asset-container">
            <img
              src="/assets/wearable-macro-2k.jpg"
              srcSet="/assets/wearable-macro-2k.jpg 2752w, /assets/wearable-macro.jpg 1376w"
              sizes="(max-width: 768px) 96vw, (max-width: 1200px) 90vw, 1100px"
              alt="Safe Streets Intelligent Wearable Smartwatch floating in 3D studio"
              className="smartwatch-retina-asset"
              loading="eager"
              onError={(e) => {
                // Graceful fallback to 1k macro if 2k fails
                e.currentTarget.src = "/assets/wearable-macro.jpg";
              }}
            />
          </div>

          {/* =============================================================== */}
          {/* 3D WATCH FACE SURFACE ANCHOR (SUB-PIXEL PRECISION LOCK)          */}
          {/* Center: 46.88% X, 44.25% Y | Width: 21.6% | Angle: -6.5deg       */}
          {/* All interfaces & indicators are mathematically pinned here!      */}
          {/* =============================================================== */}
          <div className="smartwatch-surface-anchor">
            
            {/* Ambient Crimson Emergency Bloom (Active in SOS State) */}
            <div 
              ref={sosGlowRef} 
              className={`watch-sos-studio-bloom ${activeMode === 'sos' ? 'active' : ''}`}
            />

            {/* OLED Glass Face Bezel Rim */}
            <div className="watch-oled-glass-rim">

              {/* ----------------------------------------------------------- */}
              {/* INTERFACE 1: NORMAL STANDBY OLED WATCH FACE                  */}
              {/* ----------------------------------------------------------- */}
              <div 
                ref={screenStandbyRef}
                className={`watch-screen-layer screen-standby ${activeMode === 'standby' ? 'active' : ''}`}
              >
                {/* Micro Bezel Ticks */}
                <div className="oled-bezel-ticks" aria-hidden="true">
                  <span className="tick-mark t-12" />
                  <span className="tick-mark t-3" />
                  <span className="tick-mark t-6" />
                  <span className="tick-mark t-9" />
                </div>

                {/* Top Status Bar: GPS & Battery */}
                <div className="oled-top-bar">
                  <div className="oled-status-item text-emerald-400">
                    <span className="oled-dot bg-emerald-400 pulse" />
                    <span className="oled-mono-stat">GPS LOCK</span>
                  </div>
                  <div className="oled-brand-crest">
                    <ShieldCheck size={11} className="text-violet-400" />
                  </div>
                  <div className="oled-status-item text-violet-300">
                    <span className="oled-mono-stat">94%</span>
                    <Battery size={10} className="text-violet-400" />
                  </div>
                </div>

                {/* Main Digital Clock Face */}
                <div className="oled-clock-center">
                  <div className="oled-time-display">
                    <span className="oled-time-digits">22:42</span>
                    <span className="oled-seconds-digits">:18</span>
                  </div>
                  <div className="oled-date-line">MON 24 OCT</div>
                </div>

                {/* Central Status Pill */}
                <div className="oled-shield-badge">
                  <span className="oled-badge-indicator" />
                  <span>SHIELD ACTIVE // SAFE MESH</span>
                </div>

                {/* Bottom Biometric Telemetry */}
                <div className="oled-bottom-telemetry">
                  {/* ECG Heart Rate */}
                  <div className="oled-stat-cell">
                    <div className="oled-stat-header">
                      <Activity size={10} className="text-violet-400 animate-pulse" />
                      <span>72 BPM</span>
                    </div>
                    {/* SVG ECG Waveform */}
                    <svg viewBox="0 0 54 14" className="oled-ecg-svg" aria-hidden="true">
                      <path 
                        d="M 0 7 L 12 7 L 16 2 L 20 12 L 24 4 L 28 9 L 32 7 L 54 7" 
                        fill="none" 
                        stroke="#a78bfa" 
                        strokeWidth="1.3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                      />
                    </svg>
                  </div>

                  {/* Pressure Baseline */}
                  <div className="oled-stat-cell text-right">
                    <div className="oled-stat-header justify-end">
                      <Zap size={10} className="text-emerald-400" />
                      <span>FSR NOMINAL</span>
                    </div>
                    <span className="oled-mono-substat">420 ADC • 0.8g</span>
                  </div>
                </div>
              </div>

              {/* ----------------------------------------------------------- */}
              {/* INTERFACE 2: SAFE ROUTE / FAST ROUTE NAVIGATION HUD          */}
              {/* ----------------------------------------------------------- */}
              <div 
                ref={screenRouteRef}
                className={`watch-screen-layer screen-route ${activeMode === 'route' ? 'active' : ''}`}
              >
                {/* Navigation Header */}
                <div className="oled-route-header">
                  <div className="oled-bearing">
                    <Compass size={11} className="text-violet-400" />
                    <span>042° NE</span>
                  </div>
                  <div className={`oled-safety-pill ${activeRoute === 0 ? 'safe-pill' : 'fast-pill'}`}>
                    <span>{activeRoute === 0 ? '98% SAFE CORRIDOR' : '74% FAST ROUTE'}</span>
                  </div>
                </div>

                {/* Turn-by-Turn Instruction Banner */}
                <div className="oled-turn-banner">
                  <div className="oled-turn-icon-wrap">
                    <Navigation size={13} className="text-emerald-400 transform -rotate-45" />
                  </div>
                  <div className="oled-turn-text">
                    <span className="turn-distance">IN 120M</span>
                    <span className="turn-street">TURN LEFT • WELL-LIT AVE</span>
                  </div>
                </div>

                {/* OLED Vector Map Canvas */}
                <div className="oled-mini-map-wrap">
                  <svg viewBox="0 0 100 68" className="oled-map-svg" aria-hidden="true">
                    {/* City Grid Background */}
                    <line x1="10" y1="20" x2="90" y2="20" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />
                    <line x1="10" y1="44" x2="90" y2="44" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />
                    <line x1="30" y1="5" x2="30" y2="65" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />
                    <line x1="68" y1="5" x2="68" y2="65" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />

                    {/* Unlit/Fast Route (Dashed Amber) */}
                    <path
                      d="M 18 56 Q 45 48, 82 14"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="2"
                      strokeDasharray="3 2"
                      opacity={activeRoute === 1 ? '1' : '0.35'}
                    />

                    {/* Verified Safe Route (Glow Emerald Gradient) */}
                    <path
                      className="oled-safe-path"
                      d="M 18 56 C 28 32, 54 36, 82 14"
                      fill="none"
                      stroke={activeRoute === 0 ? '#34D399' : '#64748B'}
                      strokeWidth={activeRoute === 0 ? '3.2' : '1.8'}
                      strokeLinecap="round"
                    />

                    {/* Origin Dot (Current User Position) */}
                    <circle cx="18" cy="56" r="3.2" fill="#8B5CF6" />
                    <circle cx="18" cy="56" r="5.5" fill="none" stroke="#A78BFA" strokeWidth="1" opacity="0.8" />

                    {/* Safe Haven Waypoint Icon */}
                    <circle cx="48" cy="34" r="2.8" fill="#10B981" />
                    <circle cx="48" cy="34" r="5" fill="none" stroke="#10B981" strokeWidth="0.8" strokeDasharray="1.5 1.5" />

                    {/* Destination Marker */}
                    <circle cx="82" cy="14" r="3.5" fill={activeRoute === 0 ? '#10B981' : '#F59E0B'} />
                  </svg>
                </div>

                {/* Dual Route Toggle Buttons right on the watch face */}
                <div className="oled-route-selector-bar">
                  <button
                    type="button"
                    onClick={() => handleRouteChange(0)}
                    className={`oled-route-toggle-btn ${activeRoute === 0 ? 'active safe' : ''}`}
                    title="Switch to Safe Route"
                  >
                    <span>SAFE (98%)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRouteChange(1)}
                    className={`oled-route-toggle-btn ${activeRoute === 1 ? 'active fast' : ''}`}
                    title="Switch to Fast Route"
                  >
                    <span>FAST (74%)</span>
                  </button>
                </div>

                {/* Bottom Route Metrics */}
                <div className="oled-route-bottom-meta">
                  <span>0.8 KM</span>
                  <span className="oled-dot-sep">•</span>
                  <span>11 MIN</span>
                  <span className="oled-dot-sep">•</span>
                  <span className="text-emerald-400">3 HAVENS</span>
                </div>
              </div>

              {/* ----------------------------------------------------------- */}
              {/* INTERFACE 3: CRIMSON EMERGENCY SOS INTERFACE                */}
              {/* ----------------------------------------------------------- */}
              <div 
                ref={screenSosRef}
                className={`watch-screen-layer screen-sos ${activeMode === 'sos' ? 'active' : ''}`}
              >
                {/* Emergency Header */}
                <div className="oled-sos-header">
                  <div className="oled-sos-icon-wrap">
                    <AlertOctagon size={13} className="text-white" />
                  </div>
                  <div className="oled-sos-badge">EMERGENCY SOS</div>
                </div>

                {/* 45s Countdown Circular Dial */}
                <div className="oled-sos-countdown-dial">
                  <svg viewBox="0 0 60 60" className="oled-countdown-svg" aria-hidden="true">
                    <circle cx="30" cy="30" r="26" fill="rgba(239, 68, 68, 0.18)" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="2" />
                    <circle 
                      cx="30" 
                      cy="30" 
                      r="26" 
                      fill="none" 
                      stroke="#EF4444" 
                      strokeWidth="2.8"
                      strokeDasharray="163"
                      strokeDashoffset={163 - (163 * (sosCountdown / 45))}
                      strokeLinecap="round"
                      transform="rotate(-90 30 30)"
                    />
                  </svg>
                  <div className="oled-countdown-number-box">
                    <span className="countdown-val">{sosCountdown}s</span>
                    <span className="countdown-lbl">CANCEL</span>
                  </div>
                </div>

                {/* Live GPS Emergency Telemetry */}
                <div className="oled-sos-telemetry-box">
                  <div className="oled-sos-coord-row">
                    <MapPin size={9} className="text-red-400" />
                    <span>37.7749° N, 122.4194° W</span>
                  </div>
                  <div className="oled-sos-trigger-row">
                    <span className="trigger-tag">FSR GRIP: 2,180 ADC</span>
                    <span className="trigger-tag">GYRO: 4.2G</span>
                  </div>
                  <div className="oled-sos-dispatch-status">
                    <span className="oled-live-pulse-dot" />
                    <span>ENCRYPTED MESH DISPATCH</span>
                  </div>
                </div>

                {/* Cancellation Hold Button */}
                <button
                  type="button"
                  onClick={() => setSosCountdown(45)}
                  className="oled-sos-cancel-btn"
                  title="Press to simulate disarming distress countdown"
                >
                  <RotateCcw size={10} />
                  <span>RESET 45S TIMER</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* VIZCOM-GRADE INTERACTIVE STUDIO CONTROLLER PILL                    */}
      {/* Allows visitors to explore all 3 display modes & camera zoom at will */}
      {/* =================================================================== */}
      <aside className="smartwatch-studio-controls" aria-label="Smartwatch showcase interactive controls">
        <div className="studio-controls-panel">
          
          {/* Display Mode Switcher */}
          <div className="control-group">
            <span className="control-group-label">WATCH DISPLAY:</span>
            <div className="control-pill-buttons" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'standby'}
                onClick={() => handleModeChange('standby')}
                className={`studio-tab-btn ${activeMode === 'standby' ? 'active' : ''}`}
                id="tab-watch-standby"
              >
                <Clock size={12} />
                <span>Standby OLED</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'route'}
                onClick={() => handleModeChange('route')}
                className={`studio-tab-btn ${activeMode === 'route' ? 'active' : ''}`}
                id="tab-watch-route"
              >
                <Navigation size={12} />
                <span>Safe Route HUD</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'sos'}
                onClick={() => handleModeChange('sos')}
                className={`studio-tab-btn sos-tab ${activeMode === 'sos' ? 'active' : ''}`}
                id="tab-watch-sos"
              >
                <AlertOctagon size={12} />
                <span>Distress SOS</span>
              </button>
            </div>
          </div>

          {/* Quick Perspective / Camera Zoom Toggle */}
          {onToggleCloseUp && (
            <div className="control-group">
              <span className="control-group-label">CAMERA:</span>
              <button
                type="button"
                onClick={onToggleCloseUp}
                className={`studio-camera-toggle-btn ${isCloseUp ? 'active' : ''}`}
                title="Toggle sharp macro close-up view"
              >
                <Maximize2 size={12} />
                <span>{isCloseUp ? '3/4 Studio Angle' : 'Sharp Macro Close-Up'}</span>
              </button>
            </div>
          )}

          {/* Route Mode Switcher (Visible in route mode) */}
          {activeMode === 'route' && (
            <div className="control-group route-quick-toggle">
              <span className="control-group-label">PATH:</span>
              <button
                type="button"
                onClick={() => handleRouteChange(0)}
                className={`studio-route-btn ${activeRoute === 0 ? 'active-safe' : ''}`}
              >
                <ShieldCheck size={11} />
                <span>Safe (98%)</span>
              </button>
              <button
                type="button"
                onClick={() => handleRouteChange(1)}
                className={`studio-route-btn ${activeRoute === 1 ? 'active-fast' : ''}`}
              >
                <Zap size={11} />
                <span>Fast (74%)</span>
              </button>
            </div>
          )}

        </div>
      </aside>
    </div>
  );
}
