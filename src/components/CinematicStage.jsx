import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Radio, 
  BellRing, 
  Activity, 
  ChevronDown, 
  ArrowRight,
  Compass,
  Navigation,
  AlertOctagon,
  Sparkles,
  ShieldCheck,
  Check,
  Play,
  Film
} from 'lucide-react';
import SafeRouteMap from './SafeRouteMap';
import SosInterface from './SosInterface';
import AutomaticSosSection from './AutomaticSosSection';
import Smartwatch3DShowcase from './Smartwatch3DShowcase';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicStage() {
  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  
  // Scene 1 refs (Hero Scene)
  const heroLayerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroVignetteRef = useRef(null);
  const heroRimLightRef = useRef(null);
  const scrollPromptRef = useRef(null);

  // Scene 2 & 3 refs (Vizcom-Inspired 3D Smartwatch Showcase)
  const productLayerRef = useRef(null);
  const productHeaderRef = useRef(null);
  const cameraRigRef = useRef(null);
  const watchChassisRef = useRef(null);
  const shadowRef = useRef(null);
  const screenStandbyRef = useRef(null);
  const screenRouteRef = useRef(null);
  const screenSosRef = useRef(null);

  // Scene 4 refs (Red Emergency States)
  const watchSosGlowRef = useRef(null);

  // Smartwatch Interactive Display & Camera State
  const [watchDisplayMode, setWatchDisplayMode] = useState('standby'); // 'standby' | 'route' | 'sos'
  const [isCloseUp, setIsCloseUp] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(0); // 0: safe, 1: fast

  // Annotation card refs
  const annoGpsRef = useRef(null);
  const annoSosRef = useRef(null);
  const annoSensorsRef = useRef(null);
  const annoHapticsRef = useRef(null);

  // Scene 3 refs (Safe Route Map)
  const mapLayerRef = useRef(null);

  // Scene 4 refs (Manual SOS Interface)
  const sosLayerRef = useRef(null);

  // Scene 5 refs (New Dedicated Automatic SOS Protocol Section)
  const autoSosLayerRef = useRef(null);
  const [autoSosScrollStep, setAutoSosScrollStep] = useState(0);

  // Scene 6 refs (Final Safe Arrival Resolution)
  const safeArrivalLayerRef = useRef(null);
  const safeArrivalWrapperRef = useRef(null);
  const safeArrivalContentRef = useRef(null);

  // Interactive Stage tracking (0: Hero, 1: Macro Reveal, 2: Map, 3: Manual SOS, 4: Auto SOS, 5: Safe Arrival)
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    // Calibrated scroll distance: 5000px touch mobile vs 8000px desktop wheel for natural pacing
    const scrollDistance = isMobile ? '+=5000' : '+=8000';

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      // Create master scrub timeline pinned to container
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: viewportRef.current,
          start: 'top top',
          end: scrollDistance,
          scrub: prefersReducedMotion ? false : 1.0,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.16) {
              setActiveStage(0); // Stage 0: Hero Journey (0.00 -> 0.16)
              setWatchDisplayMode('standby');
              setIsCloseUp(false);
            } else if (p < 0.36) {
              setActiveStage(1); // Stage 1: 3D Smartwatch Showcase & Hardware Annotations (0.16 -> 0.36)
              if (p < 0.28) {
                setWatchDisplayMode('standby');
                setIsCloseUp(false);
              } else {
                setWatchDisplayMode('route');
                setIsCloseUp(true);
              }
            } else if (p < 0.54) {
              setActiveStage(2); // Stage 2: Safe Route Map & Route Comparison (0.36 -> 0.54)
              setWatchDisplayMode('route');
              setIsCloseUp(true);
            } else if (p < 0.74) {
              setActiveStage(3); // Stage 3: Manual SOS Activation (0.54 -> 0.74)
              setWatchDisplayMode('sos');
              setIsCloseUp(true);
            } else if (p < 0.90) {
              setActiveStage(4); // Stage 4: Automatic SOS Protocol (0.74 -> 0.90)
              // Map p (0.74 -> 0.88) to 5 simulation steps (0..4)
              const subProgress = Math.min(1, Math.max(0, (p - 0.74) / 0.14));
              const step = Math.min(4, Math.floor(subProgress * 5));
              setAutoSosScrollStep(step);
            } else {
              setActiveStage(5); // Stage 5: Confident Safe Arrival (0.90 -> 1.00)
            }
          },
        },
      });

      if (prefersReducedMotion) {
        // Reduced Motion static fallback: gentle sequential fades without 3D camera zooming
        masterTl
          .to(heroContentRef.current, { opacity: 0, duration: 1 })
          .to(heroLayerRef.current, { opacity: 0, duration: 1 })
          .to(productLayerRef.current, { opacity: 1, duration: 1 }, '-=0.5')
          .to([annoGpsRef.current, annoSosRef.current, annoSensorsRef.current, annoHapticsRef.current], {
            opacity: 1,
            y: 0,
            stagger: 0.2,
            duration: 1,
          })
          .to([annoGpsRef.current, annoSosRef.current, annoSensorsRef.current, annoHapticsRef.current], {
            opacity: 0,
            duration: 1,
          })
          .to(mapLayerRef.current, { opacity: 1, duration: 1 })
          .to(mapLayerRef.current, { opacity: 0, duration: 1 })
          .to(sosLayerRef.current, { opacity: 1, duration: 1 })
          .to(sosLayerRef.current, { opacity: 0, duration: 1 })
          .to(autoSosLayerRef.current, { opacity: 1, duration: 1 })
          .to(autoSosLayerRef.current, { opacity: 0, duration: 1 })
          .to(safeArrivalLayerRef.current, { opacity: 1, duration: 1 });
        return;
      }

      // ====================================================================
      // MASTER VIZCOM-STYLE CINEMATIC SCRUB TIMELINE (Calibrated 6-Act Odyssey)
      // ====================================================================

      masterTl
        // ------------------------------------------------------------------
        // ACT 1: Hero Scene subtle drift & text fadeout (0.00 -> 0.16)
        // ------------------------------------------------------------------
        .addLabel('heroStart', 0)
        .to(heroContentRef.current, {
          x: -70,
          opacity: 0,
          ease: 'power2.in',
          duration: 0.08,
        }, 'heroStart+=0.06')
        .to(scrollPromptRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.06,
        }, 'heroStart+=0.04')

        // Camera Push-In toward the character's wrist (0.06 -> 0.16)
        .addLabel('wristZoom', 0.06)
        .to(heroWrapperRef.current, {
          scale: 1.95,
          xPercent: -3,
          yPercent: -5,
          ease: 'power2.inOut',
          duration: 0.10,
        }, 'wristZoom')
        .to(heroVignetteRef.current, {
          opacity: 0.85,
          ease: 'power2.in',
          duration: 0.08,
        }, 'wristZoom+=0.02')
        .to(heroRimLightRef.current, {
          opacity: 1,
          scale: 1.25,
          ease: 'power2.out',
          duration: 0.08,
        }, 'wristZoom+=0.02')

        // ------------------------------------------------------------------
        // ACT 2: Seamless Cross-Fade into 3D Floating Smartwatch Reveal (0.16 -> 0.36)
        // ------------------------------------------------------------------
        .addLabel('macroReveal', 0.16)
        .to(heroLayerRef.current, {
          opacity: 0,
          duration: 0.05,
          ease: 'power1.inOut',
        }, 'macroReveal')
        .fromTo(productLayerRef.current, 
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.05, ease: 'power2.out' }, 
          'macroReveal'
        )
        // Ensure starting three-quarter scale
        .fromTo(cameraRigRef.current,
          { scale: 0.94 },
          { scale: 1, duration: 0.05, ease: 'power2.out' },
          'macroReveal'
        )

        // Hardware Feature Annotations (Fade in at 0.20, hold readable until 0.28)
        .addLabel('annotations', 0.20)
        .fromTo(annoGpsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' },
          'annotations'
        )
        .fromTo(annoSosRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' },
          'annotations+=0.01'
        )
        .fromTo(annoSensorsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' },
          'annotations+=0.02'
        )
        .fromTo(annoHapticsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' },
          'annotations+=0.03'
        )

        // ------------------------------------------------------------------
        // ACT 2B: Sharp Close-Up Transition & Route Interface Morph (0.28 -> 0.36)
        // Approaching the watch! Camera zooms in sharply into the watch display,
        // specular light sweep glides across the sapphire crystal, and the
        // display animates from normal screen to Safe Route / Fast Route interface!
        // ------------------------------------------------------------------
        .addLabel('closeUpApproach', 0.28)
        .to([annoGpsRef.current, annoSosRef.current, annoSensorsRef.current, annoHapticsRef.current], {
          opacity: 0,
          y: -15,
          stagger: 0.004,
          duration: 0.02,
          ease: 'power2.in',
        }, 'closeUpApproach')
        .to(productHeaderRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.025,
          ease: 'power2.in',
        }, 'closeUpApproach')
        // Sharp Macro Camera Push-In toward OLED Display (46.95% X, 44.40% Y)
        .to(cameraRigRef.current, {
          scale: isMobile ? 1.45 : 1.85,
          transformOrigin: '46.95% 44.40%',
          duration: 0.055,
          ease: 'power2.inOut',
        }, 'closeUpApproach')
        // Watch Display Morphs: Standby fades out cleanly before Route HUD fades in
        .to(screenStandbyRef.current, {
          opacity: 0,
          scale: 0.92,
          duration: 0.02,
          ease: 'power2.in',
        }, 'closeUpApproach')
        .fromTo(screenRouteRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.03, ease: 'power2.out' },
          'closeUpApproach+=0.02'
        )

        // ------------------------------------------------------------------
        // ACT 3: Display Expansion into Navigation Map (0.36 -> 0.54)
        // ------------------------------------------------------------------
        .addLabel('mapExpansion', 0.36)
        .to(productLayerRef.current, {
          opacity: 0,
          duration: 0.04,
          ease: 'power2.in',
        }, 'mapExpansion')
        .fromTo(mapLayerRef.current,
          { opacity: 0, scale: 0.92, y: 20, filter: 'brightness(1.4)' },
          { opacity: 1, scale: 1, y: 0, filter: 'brightness(1)', duration: 0.05, ease: 'power3.out' },
          'mapExpansion+=0.01'
        )
        .fromTo('.map-path-safe',
          { strokeDashoffset: 1200, strokeDasharray: 1200, opacity: 1 },
          { strokeDashoffset: 0, duration: 0.05, ease: 'power2.out' },
          'mapExpansion+=0.03'
        )
        .fromTo('.map-path-fast',
          { strokeDashoffset: 1000, strokeDasharray: 1000, opacity: 1 },
          { strokeDashoffset: 0, duration: 0.05, ease: 'power2.out' },
          'mapExpansion+=0.04'
        )

        // Map Collapses back to Watch Close-Up (0.50 -> 0.54)
        .addLabel('mapCollapse', 0.50)
        .to(mapLayerRef.current, {
          opacity: 0,
          scale: 0.92,
          y: 15,
          duration: 0.04,
          ease: 'power2.in',
        }, 'mapCollapse')
        .to(productLayerRef.current, {
          opacity: 1,
          duration: 0.04,
          ease: 'power2.out',
        }, 'mapCollapse+=0.01')

        // ------------------------------------------------------------------
        // ACT 4: Watch Display Shifts to Crimson Emergency State (0.54 -> 0.74)
        // ------------------------------------------------------------------
        .addLabel('sosTrigger', 0.54)
        // Morph watch display from Route to Crimson SOS Interface
        .to(screenRouteRef.current, {
          opacity: 0,
          scale: 0.94,
          duration: 0.03,
        }, 'sosTrigger')
        .fromTo(screenSosRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.04, ease: 'back.out(1.2)' },
          'sosTrigger+=0.01'
        )
        .fromTo(watchSosGlowRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 0.95, scale: 1.15, duration: 0.04, ease: 'power2.out' },
          'sosTrigger'
        )

        // Floating Manual Emergency Alert Card Slide-In (0.59 -> 0.70 interactive hold)
        .addLabel('sosCardReveal', 0.59)
        .to(productLayerRef.current, {
          opacity: 0,
          duration: 0.03,
          ease: 'power2.in',
        }, 'sosCardReveal')
        .fromTo(sosLayerRef.current,
          { opacity: 0, scale: 0.94, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.04, ease: 'power3.out' },
          'sosCardReveal+=0.01'
        )

        // Manual SOS layer fades out (0.70 -> 0.74)
        .addLabel('sosCollapse', 0.70)
        .to(sosLayerRef.current, {
          opacity: 0,
          scale: 0.94,
          y: -15,
          duration: 0.04,
          ease: 'power2.in',
        }, 'sosCollapse')

        // ------------------------------------------------------------------
        // ACT 5: Dedicated Automatic SOS Section Reveal (0.74 -> 0.89)
        // ------------------------------------------------------------------
        .addLabel('autoSosReveal', 0.74)
        .fromTo(autoSosLayerRef.current,
          { opacity: 0, scale: 0.94, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.04, ease: 'power3.out' },
          'autoSosReveal'
        )

        // Automatic SOS layer fades out (0.85 -> 0.89)
        .addLabel('autoSosCollapse', 0.85)
        .to(autoSosLayerRef.current, {
          opacity: 0,
          scale: 0.94,
          y: -15,
          duration: 0.035,
          ease: 'power2.in',
        }, 'autoSosCollapse')

        // ------------------------------------------------------------------
        // ACT 6: Full Safe Arrival Resolution Scene (0.885 -> 1.00)
        // ------------------------------------------------------------------
        .addLabel('safeArrivalScene', 0.885)
        .fromTo(safeArrivalLayerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.04, ease: 'power2.out' },
          'safeArrivalScene'
        )
        .fromTo(safeArrivalWrapperRef.current,
          { scale: 1.06, xPercent: -2 },
          { scale: 1, xPercent: 0, duration: 0.045, ease: 'power2.out' },
          'safeArrivalScene'
        )
        .fromTo(safeArrivalContentRef.current,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.04, ease: 'power3.out' },
          'safeArrivalScene+=0.005'
        )
        // Hold final arrival scene cleanly until timeline end (1.00)
        .to({}, { duration: 0.06 }, 0.94);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleToggleCloseUp = () => {
    setIsCloseUp(prev => {
      const next = !prev;
      if (cameraRigRef.current) {
        gsap.to(cameraRigRef.current, {
          scale: next ? (window.innerWidth < 768 ? 1.45 : 1.85) : 1,
          transformOrigin: '46.95% 44.40%',
          duration: 0.6,
          ease: 'power2.inOut',
        });
      }
      if (productHeaderRef.current) {
        gsap.to(productHeaderRef.current, {
          opacity: next ? 0 : 1,
          y: next ? -12 : 0,
          duration: 0.4,
          ease: 'power2.inOut',
        });
      }
      return next;
    });
  };

  const handleChangeDisplayMode = (mode) => {
    setWatchDisplayMode(mode);
    if (screenStandbyRef.current && screenRouteRef.current && screenSosRef.current) {
      gsap.to(screenStandbyRef.current, {
        opacity: mode === 'standby' ? 1 : 0,
        scale: mode === 'standby' ? 1 : 0.94,
        duration: 0.35,
      });
      gsap.to(screenRouteRef.current, {
        opacity: mode === 'route' ? 1 : 0,
        scale: mode === 'route' ? 1 : 0.94,
        duration: 0.35,
      });
      gsap.to(screenSosRef.current, {
        opacity: mode === 'sos' ? 1 : 0,
        scale: mode === 'sos' ? 1 : 0.94,
        duration: 0.35,
      });
    }
  };

  const handleToggleRoute = (routeIdx) => {
    setSelectedRoute(routeIdx);
  };

  // Scrub dot click navigation across all 6 stages (responsive calculation)
  const jumpToStage = (stageIdx) => {
    if (!containerRef.current) return;
    const isMobile = window.innerWidth < 768;
    const totalDistance = isMobile ? 5000 : 8000;
    const containerTop = containerRef.current.offsetTop;
    
    // Proportional progress points for the 6 narrative acts (dead center of each scene's hold window):
    const progressMap = [0, 0.26, 0.46, 0.65, 0.82, 0.95];
    const targetProgress = progressMap[stageIdx] ?? 0;
    const scrollTarget = containerTop + (targetProgress * totalDistance);

    if (window.__lenis && window.__lenis.scrollTo) {
      window.__lenis.scrollTo(scrollTarget, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth',
      });
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="cinematic-master">
      <div ref={viewportRef} className="cinematic-viewport">
        
        {/* ================================================================= */}
        {/* LAYER 1: HERO SCENE (Woman Walking in Urban Dusk)                  */}
        {/* ================================================================= */}
        <div ref={heroLayerRef} className={`hero-layer ${activeStage === 0 ? 'interactive active' : ''}`}>
          <div ref={heroWrapperRef} className="hero-image-wrapper">
            <img
              src="/assets/hero-woman-urban.jpg"
              alt="Confident woman walking securely through nighttime city wearing Safe Streets smartband"
              className="hero-bg-img"
              loading="eager"
            />
          </div>

          {/* Atmospheric Lighting Overlays */}
          <div className="hero-gradient-overlay" />
          <div ref={heroVignetteRef} className="hero-vignette-darken" />
          
          {/* Violet Rim Light Bloom focused on the wrist */}
          <div
            ref={heroRimLightRef}
            style={{
              position: 'absolute',
              top: '68%',
              left: '57%',
              transform: 'translate(-50%, -50%)',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(167, 139, 250, 0.45) 0%, rgba(139, 92, 246, 0.15) 50%, transparent 75%)',
              filter: 'blur(30px)',
              pointerEvents: 'none',
              opacity: 0,
              willChange: 'opacity, transform',
            }}
          />

          {/* Left-Aligned Hero Content */}
          <div ref={heroContentRef} className="hero-content">
            <div className="hero-text-box">
              {/* Telemetry Status Pill */}
              <div className="hero-status-pill">
                <span className="status-dot" />
                <span>SMART SAFETY WEARABLE • ALWAYS WATCHING</span>
              </div>

              {/* Main Headline */}
              <h1 className="hero-title">
                A SAFER JOURNEY.<br />
                <span className="hero-title-accent">FOR EVERY HER.</span>
              </h1>

              {/* Supporting Text */}
              <p className="hero-description">
                Safer lit routes. Hands-free emergency SOS. Instant help for your trusted circle when every second counts.
              </p>

              {/* CTA Group */}
              <div className="hero-cta-group">
                <button
                  onClick={() => jumpToStage(1)}
                  className="btn-primary"
                  id="hero-discover-btn"
                >
                  <span>Discover the Technology</span>
                  <ArrowRight size={17} />
                </button>
                <button
                  onClick={() => jumpToStage(2)}
                  className="btn-secondary"
                  id="hero-map-btn"
                >
                  <Navigation size={16} />
                  <span>Interactive Safe Routes</span>
                </button>
                <button
                  onClick={() => jumpToStage(3)}
                  className="btn-secondary"
                  style={{ borderColor: 'rgba(239, 68, 68, 0.35)', color: '#FCA5A5' }}
                  id="hero-sos-btn"
                >
                  <AlertOctagon size={16} />
                  <span>Intelligent SOS Demo</span>
                </button>
                <button
                  onClick={() => scrollToSection('cinematic-showcase')}
                  className="btn-secondary"
                  style={{ borderColor: 'rgba(167, 139, 250, 0.4)', color: '#C4B5FD' }}
                  id="hero-film-btn"
                >
                  <Play size={15} fill="currentColor" />
                  <span>Watch Incident Film</span>
                </button>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Scroll Indicator */}
          <div ref={scrollPromptRef} className="hero-scroll-indicator">
            <div className="scroll-track-line">
              <div className="scroll-track-pulse" />
            </div>
            <span>Scroll to explore wrist wearable</span>
            <ChevronDown size={14} className="text-violet-400" />
          </div>
        </div>

        {/* ================================================================= */}
        {/* LAYER 2: PRODUCT REVEAL (8K Studio Macro Reveal)                  */}
        {/* ================================================================= */}
        <div ref={productLayerRef} className={`product-reveal-layer ${activeStage === 1 ? 'interactive active' : ''}`}>
          <div className="product-stage-container">
            
            {/* Subtle Hardware Architecture Narrative Header (Stage 2) */}
            <div ref={productHeaderRef} className="product-header-badge">
              <div className="product-header-top-row">
                <span className="product-badge-pill">
                  <span className="badge-pulse-dot" />
                  <span>02 // WEARABLE ARCHITECTURE</span>
                </span>
                <button 
                  onClick={() => scrollToSection('cinematic-showcase')}
                  className="badge-film-link"
                  id="stage2-film-link"
                >
                  <Film size={12} />
                  <span>Watch Real Incident Scenario</span>
                </button>
              </div>
              <h2 className="product-title-subtle">
                DISCREET HARDWARE. <span className="text-gradient-violet">CONTINUOUS VIGILANCE.</span>
              </h2>
            </div>

            {/* Vizcom-Inspired Floating 3D Smartwatch Presentation */}
            <Smartwatch3DShowcase
              cameraRigRef={cameraRigRef}
              watchChassisRef={watchChassisRef}
              shadowRef={shadowRef}
              sosGlowRef={watchSosGlowRef}
              screenStandbyRef={screenStandbyRef}
              screenRouteRef={screenRouteRef}
              screenSosRef={screenSosRef}
              displayMode={watchDisplayMode}
              selectedRoute={selectedRoute}
              onToggleRoute={handleToggleRoute}
              onChangeDisplayMode={handleChangeDisplayMode}
              isCloseUp={isCloseUp}
              onToggleCloseUp={handleToggleCloseUp}
            />

            {/* Hardware Feature Annotations (Stage 2) */}
            <div className="annotations-overlay">
              
              {/* 1. GPS Connectivity (Top-Right) */}
              <div ref={annoGpsRef} className="annotation-card anno-top-right">
                <div className="annotation-header">
                  <div className="annotation-icon-wrap">
                    <Compass size={17} />
                  </div>
                  <span className="annotation-title">Live GPS Tracking</span>
                  <span className="annotation-badge">TinyGPS++</span>
                </div>
                <p className="annotation-body">
                  Locks your live location fast and saves your route offline when signal drops.
                </p>
              </div>

              {/* 2. Intelligent SOS Activation (Mid-Right) */}
              <div ref={annoSosRef} className="annotation-card anno-mid-right">
                <div className="annotation-header">
                  <div className="annotation-icon-wrap" style={{ background: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.35)', color: '#ef4444' }}>
                    <BellRing size={17} />
                  </div>
                  <span className="annotation-title">Instant &amp; Auto SOS</span>
                  <span className="annotation-badge" style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                    2s + Auto
                  </span>
                </div>
                <p className="annotation-body">
                  Hold the side button or let sensors auto-trigger with a 45s safety cancel timer.
                </p>
              </div>

              {/* 3. Movement & Pressure Sensing (Bottom-Left) */}
              <div ref={annoSensorsRef} className="annotation-card anno-bottom-left">
                <div className="annotation-header">
                  <div className="annotation-icon-wrap">
                    <Activity size={17} />
                  </div>
                  <span className="annotation-title">Grab &amp; Jolt Sensing</span>
                  <span className="annotation-badge">MPU + FSR</span>
                </div>
                <p className="annotation-body">
                  Checks sudden wrist grip pressure alongside violent jolts inside a 15s window.
                </p>
              </div>

              {/* 4. Safety Notifications & Haptics (Top-Left) */}
              <div ref={annoHapticsRef} className="annotation-card anno-top-left">
                <div className="annotation-header">
                  <div className="annotation-icon-wrap">
                    <Radio size={17} />
                  </div>
                  <span className="annotation-title">Haptic Alerts &amp; Siren</span>
                  <span className="annotation-badge">On-Wrist</span>
                </div>
                <p className="annotation-body">
                  Buzzes gently if you wander off your Safe Route, backed by a 105dB deterrent alarm.
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* ================================================================= */}
        {/* LAYER 3: SAFE ROUTE MAP TRANSFORMATION (Phase 3 Nav HUD)          */}
        {/* ================================================================= */}
        <div ref={mapLayerRef} className={`map-layer ${activeStage === 2 ? 'interactive active' : ''}`}>
          <SafeRouteMap isVisible={activeStage === 2} />
        </div>

        {/* ================================================================= */}
        {/* LAYER 4: INTELLIGENT SOS EMERGENCY INTERFACE (Phase 4 Manual SOS) */}
        {/* ================================================================= */}
        <div ref={sosLayerRef} className={`sos-layer ${activeStage === 3 ? 'interactive active' : ''}`}>
          <SosInterface isVisible={activeStage === 3} />
        </div>

        {/* ================================================================= */}
        {/* LAYER 5: DEDICATED AUTOMATIC SOS PROTOCOL (Phase 5 Auto SOS)       */}
        {/* ================================================================= */}
        <div ref={autoSosLayerRef} className={`auto-sos-layer ${activeStage === 4 ? 'interactive active' : ''}`}>
          <AutomaticSosSection isVisible={activeStage === 4} scrollStep={autoSosScrollStep} />
        </div>

        {/* ================================================================= */}
        {/* LAYER 6: CONFIDENT SAFE ARRIVAL RESOLUTION (Phase 6 Grand Finale)  */}
        {/* ================================================================= */}
        <div ref={safeArrivalLayerRef} className={`safe-arrival-layer ${activeStage === 5 ? 'interactive active' : ''}`}>
          <div ref={safeArrivalWrapperRef} className="safe-arrival-img-wrapper">
            <img
              src="/assets/safe-arrival-woman.jpg"
              alt="Woman arriving safely and confidently at well-lit destination plaza wearing Safe Streets wearable"
              className="safe-arrival-bg-img"
              loading="eager"
            />
          </div>

          {/* Warm Ambient Destination Plaza Overlay */}
          <div className="safe-arrival-overlay" />

          {/* Left-Aligned Safe Arrival Resolution Content */}
          <div ref={safeArrivalContentRef} className="safe-arrival-content">
            <div className="safe-arrival-text-box">
              
              {/* Safe Status Pill */}
              <div className="safe-arrival-pill">
                <span className="safe-dot" />
                <span>JOURNEY COMPLETED SAFELY • SAFE HAVEN REACHED</span>
              </div>

              {/* Final Headline */}
              <h2 className="safe-arrival-title">
                SAFETY SHOULD <br />
                <span className="text-gradient-emerald">MOVE WITH YOU.</span>
              </h2>

              {/* Supporting Text */}
              <p className="safe-arrival-description">
                Move with total freedom. Smarter lit routes, discreet sensors, and nearby Safe Havens stay with you — right to your door.
              </p>

              {/* CTA Group connecting to valid sections */}
              <div className="safe-arrival-cta-group">
                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className="btn-primary"
                  id="arrival-explore-btn"
                >
                  <Sparkles size={17} />
                  <span>Explore Safe Streets</span>
                </button>
                <button
                  onClick={() => scrollToSection('tech-specs')}
                  className="btn-secondary"
                  id="arrival-tech-btn"
                >
                  <ShieldCheck size={16} />
                  <span>Discover How It Works</span>
                </button>
                <button
                  onClick={() => scrollToSection('pre-order')}
                  className="btn-secondary"
                  style={{ borderColor: 'rgba(16, 185, 129, 0.4)', color: '#A7F3D0' }}
                  id="arrival-preorder-btn"
                >
                  <Check size={16} />
                  <span>Reserve Early Access</span>
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* INTERACTIVE STAGE PROGRESS SCRUBBER (Right Side - 6 Acts)          */}
        {/* ================================================================= */}
        <nav className="stage-progress-nav" aria-label="Cinematic scroll stages">
          <div className="stage-progress-track" aria-hidden="true">
            <div 
              className="stage-progress-fill" 
              style={{ height: `${(activeStage / 5) * 100}%` }} 
            />
          </div>
          <button
            onClick={() => jumpToStage(0)}
            className={`progress-nav-item ${activeStage === 0 ? 'active' : ''}`}
            title="Stage 1: Hero"
            aria-label="Navigate to Stage 1: Hero Journey"
          >
            <span className="nav-item-label">01 // Hero Journey</span>
            <span className="nav-item-dot" />
          </button>
          <button
            onClick={() => jumpToStage(1)}
            className={`progress-nav-item ${activeStage === 1 ? 'active' : ''}`}
            title="Stage 2: Product Reveal"
            aria-label="Navigate to Stage 2: Wearable Architecture"
          >
            <span className="nav-item-label">02 // Wearable Architecture</span>
            <span className="nav-item-dot" />
          </button>
          <button
            onClick={() => jumpToStage(2)}
            className={`progress-nav-item ${activeStage === 2 ? 'active' : ''}`}
            title="Stage 3: Safe-Route Map"
            aria-label="Navigate to Stage 3: Safe-Route Map"
          >
            <span className="nav-item-label">03 // Safe-Route Map</span>
            <span className="nav-item-dot" />
          </button>
          <button
            onClick={() => jumpToStage(3)}
            className={`progress-nav-item ${activeStage === 3 ? 'active' : ''}`}
            title="Stage 4: Manual SOS"
            aria-label="Navigate to Stage 4: Manual SOS Activation"
          >
            <span className="nav-item-label">04 // Manual SOS Activation</span>
            <span className="nav-item-dot" style={activeStage === 3 ? { background: '#EF4444', boxShadow: '0 0 12px #EF4444' } : {}} />
          </button>
          <button
            onClick={() => jumpToStage(4)}
            className={`progress-nav-item ${activeStage === 4 ? 'active' : ''}`}
            title="Stage 5: Automatic SOS Protocol"
            aria-label="Navigate to Stage 5: Automatic SOS Protocol"
          >
            <span className="nav-item-label">05 // Automatic SOS Protocol</span>
            <span className="nav-item-dot" style={activeStage === 4 ? { background: '#F59E0B', boxShadow: '0 0 12px #F59E0B' } : {}} />
          </button>
          <button
            onClick={() => jumpToStage(5)}
            className={`progress-nav-item ${activeStage === 5 ? 'active' : ''}`}
            title="Stage 6: Confident Safe Arrival"
            aria-label="Navigate to Stage 6: Confident Safe Arrival"
          >
            <span className="nav-item-label">06 // Confident Arrival</span>
            <span className="nav-item-dot" style={activeStage === 5 ? { background: '#10B981', boxShadow: '0 0 12px #10B981' } : {}} />
          </button>
        </nav>

      </div>
    </div>
  );
}
