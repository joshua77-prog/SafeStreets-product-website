import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2, 
  ArrowRight, 
  Shield, 
  Radio, 
  Sparkles, 
  Activity, 
  AlertCircle
} from 'lucide-react';

export default function CinematicVideoSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Playback & State
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [countdown, setCountdown] = useState(5);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => 
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  // Internal refs to eliminate duplicate timers and closure race conditions
  const timerRef = useRef(null);
  const countdownIntervalRef = useRef(null);
  const hasStartedRef = useRef(false);
  const isInViewRef = useRef(false);

  // 10-second Narrative Chapter Milestones extracted directly from video content
  const chapters = [
    { time: 0, title: "Wrist Grab Distressed", label: "01 // Biometric Grip Spike" },
    { time: 3.2, title: "App Emergency Alert", label: "02 // Live Telemetry Sync" },
    { time: 6.2, title: "Authorized Police Integration", label: "03 // Immediate Dispatch" },
    { time: 8.5, title: "Full System Architecture", label: "04 // End-to-End Shield" },
  ];

  // Start playback securely with graceful error recovery
  const startVideoPlayback = useCallback(() => {
    if (!videoRef.current) return;
    
    // Always guarantee muted on initial play to satisfy browser autoplay security policies
    videoRef.current.muted = true;
    setIsMuted(true);

    const playPromise = videoRef.current.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          hasStartedRef.current = true;
          setIsCountingDown(false);
          setHasError(false);
        })
        .catch((err) => {
          console.warn('Autoplay prevented or video load failed:', err);
          setIsPlaying(false);
          setIsCountingDown(false);
        });
    }
  }, []);

  // Cancel any pending 5-second countdown timer cleanly
  const cancelPendingTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    setIsCountingDown(false);
    setCountdown(5);
  }, []);

  // Pause playback safely
  const pauseVideoPlayback = useCallback(() => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  // Listen for prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Main 5-Second Viewport Visibility Observer
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio;
          const isSufficientlyVisible = entry.isIntersecting && ratio >= 0.45;

          if (isSufficientlyVisible) {
            isInViewRef.current = true;

            // If user prefers reduced motion, do not automatically start countdown
            if (prefersReducedMotion) {
              return;
            }

            // If playback hasn't started yet and no timer is running, initiate 5s visibility countdown
            if (!hasStartedRef.current) {
              if (!timerRef.current) {
                setIsCountingDown(true);
                setCountdown(5);

                // Tick countdown each second
                let currentTick = 5;
                countdownIntervalRef.current = setInterval(() => {
                  currentTick -= 1;
                  setCountdown(Math.max(0, currentTick));
                  if (currentTick <= 0 && countdownIntervalRef.current) {
                    clearInterval(countdownIntervalRef.current);
                    countdownIntervalRef.current = null;
                  }
                }, 1000);

                // 5-second timeout fires playback
                timerRef.current = setTimeout(() => {
                  startVideoPlayback();
                  timerRef.current = null;
                }, 5000);
              }
            } else {
              // Video was already initiated before; resume playback upon scrolling back into view
              if (videoRef.current && videoRef.current.paused) {
                videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
              }
            }
          } else if (ratio < 0.20 || !entry.isIntersecting) {
            isInViewRef.current = false;

            // If the section leaves viewport before 5 continuous seconds elapse, cancel pending timer!
            if (!hasStartedRef.current) {
              cancelPendingTimer();
            } else {
              // Pause playback when section is sufficiently far outside the viewport
              pauseVideoPlayback();
            }
          }
        });
      },
      {
        threshold: [0, 0.2, 0.45, 0.7, 1.0],
      }
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      cancelPendingTimer();
    };
  }, [cancelPendingTimer, startVideoPlayback, pauseVideoPlayback, prefersReducedMotion]);

  // Handle Tab / Window Visibility Changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Tab is hidden: pause video immediately
        pauseVideoPlayback();
      } else {
        // Tab is visible again: if section is currently in view and was previously started, resume
        if (isInViewRef.current && hasStartedRef.current && videoRef.current) {
          videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [pauseVideoPlayback]);

  // Video Time & Progress Updates
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 10;
    setCurrentTime(cur);
    setDuration(dur);
    setVideoProgress((cur / dur) * 100);

    // Determine active narrative chapter
    let currentChap = 0;
    for (let i = chapters.length - 1; i >= 0; i--) {
      if (cur >= chapters[i].time) {
        currentChap = i;
        break;
      }
    }
    setActiveChapter(currentChap);
  };

  // Toggle Play / Pause manually (overrides countdown immediately)
  const togglePlayPause = () => {
    if (!videoRef.current) return;
    cancelPendingTimer();

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => {
          setIsPlaying(true);
          hasStartedRef.current = true;
        })
        .catch((err) => {
          console.warn('Playback error:', err);
          setHasError(true);
        });
    }
  };

  // Toggle Mute / Unmute
  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  // Jump to specific chapter timestamp
  const seekToChapter = (time) => {
    if (!videoRef.current) return;
    cancelPendingTimer();
    videoRef.current.currentTime = time;
    if (!isPlaying) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        hasStartedRef.current = true;
      }).catch(() => {});
    }
  };

  // Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Smooth scroll to target section
  const scrollToWearable = () => {
    const isMobile = window.innerWidth < 768;
    const totalDistance = isMobile ? 5000 : 8000;
    const targetScroll = totalDistance * 0.26;
    if (window.__lenis && window.__lenis.scrollTo) {
      window.__lenis.scrollTo(targetScroll, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    }
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      if (window.__lenis && window.__lenis.scrollTo) {
        window.__lenis.scrollTo(el, { duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section 
      id="cinematic-showcase" 
      ref={sectionRef} 
      className="cinematic-video-section"
      aria-label="Safe Streets Field Scenario Film Demonstration"
    >
      <div className="cinematic-video-inner">

        {/* Section Header */}
        <div className="cinematic-video-header">
          <div className="cinematic-badge-group">
            <span className="cinematic-live-badge">
              <span className="live-radar-dot" />
              <span>REAL-WORLD INCIDENT FIELD SCENARIO</span>
            </span>
            <span className="cinematic-specs-badge">
              10s CINEMATIC DEMONSTRATION // 720P HD
            </span>
          </div>

          <h2 className="cinematic-video-title">
            REAL-TIME PROTECTION. <br />
            <span className="text-gradient-violet">FROM THREAT TO INTERVENTION.</span>
          </h2>

          <p className="cinematic-video-description">
            Experience how Safe Streets coordinates biomechanical sensor intelligence, instant cellular distress alerts, 
            and authorized safe-zone guidance the moment an unexpected confrontation occurs.
          </p>
        </div>

        {/* Main Video Cinema Container */}
        <div ref={containerRef} className="cinematic-player-wrapper">
          
          {/* Subtle Ambient Violet Glow Backdrop */}
          <div className="player-ambient-glow" />

          {/* Video Container Frame with 16:9 Aspect Ratio */}
          <div className="player-viewport">
            
            {/* HTML5 Video Element with muted autoplay, playsInline, loop */}
            <video
              ref={videoRef}
              className="cinematic-video-element"
              playsInline
              muted={isMuted}
              loop
              preload="metadata"
              poster="/assets/safe-streets-video-poster.jpg"
              onTimeUpdate={handleTimeUpdate}
              onError={() => setHasError(true)}
              aria-label="Live-action Safe Streets incident response scenario video"
            >
              <source src="/assets/safe-streets-video.mp4" type="video/mp4" />
              <source src="/assets/safe streets video.mp4" type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>

            {/* Cinematic Gradient Vignette Overlays (Blends naturally into dark theme) */}
            <div className="video-edge-vignette" />
            <div className="video-bottom-gradient" />

            {/* Top Telemetry HUD Overlay */}
            <div className="video-telemetry-hud">
              <div className="hud-badge-item">
                <span className={`hud-dot ${isPlaying ? 'live' : 'standby'}`} />
                <span>{isPlaying ? 'PLAYBACK ACTIVE' : isCountingDown ? `AUTO-START IN ${countdown}S` : 'READY'}</span>
              </div>
              <div className="hud-badge-item hidden-mobile">
                <Radio size={12} className="text-violet-400" />
                <span>FORENSIC PROTOCOL FEED</span>
              </div>
              <div className="hud-badge-item">
                <Activity size={12} className="text-emerald-400" />
                <span>ESP32 MOTION HOOK</span>
              </div>
            </div>

            {/* 5-Second Visibility Timer Notification Pill */}
            {isCountingDown && !isPlaying && (
              <div className="video-countdown-overlay" role="status" aria-live="polite">
                <div className="countdown-card">
                  <div className="countdown-ring-wrap">
                    <svg viewBox="0 0 36 36" className="countdown-svg">
                      <path
                        className="countdown-bg-ring"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="countdown-progress-ring"
                        strokeDasharray={`${((5 - countdown) / 5) * 100}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="countdown-number">{countdown}</span>
                  </div>
                  <div className="countdown-text">
                    <strong>Starting cinematic playback in {countdown}s</strong>
                    <span>Scroll to explore or click Play Now to begin immediately</span>
                  </div>
                  <button 
                    onClick={startVideoPlayback}
                    className="countdown-play-btn"
                    type="button"
                    id="video-countdown-play-btn"
                  >
                    <Play size={14} fill="currentColor" />
                    <span>Play Now</span>
                  </button>
                </div>
              </div>
            )}

            {/* Fallback Overlay if Error Occurs */}
            {hasError && (
              <div className="video-fallback-card">
                <AlertCircle size={28} className="text-amber-400" />
                <h3>Cinematic Video Stream Standby</h3>
                <p>Playback was restricted by browser permissions. Click below to initialize playback.</p>
                <button 
                  onClick={togglePlayPause}
                  className="btn-primary"
                  style={{ marginTop: '0.75rem', padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
                >
                  <Play size={15} fill="currentColor" />
                  <span>Start Playback</span>
                </button>
              </div>
            )}

            {/* Centered Play Button when Paused & Not Counting Down */}
            {!isPlaying && !isCountingDown && (
              <button 
                onClick={togglePlayPause}
                className="center-play-button"
                aria-label="Play Safe Streets Scenario Video"
                id="video-center-play-trigger"
              >
                <div className="play-pulse-ring" />
                <Play size={28} fill="currentColor" style={{ marginLeft: '4px' }} />
              </button>
            )}

            {/* Bottom Controls Bar */}
            <div className="video-controls-bar">
              {/* Scrub Progress Bar */}
              <div 
                className="progress-scrub-track"
                onClick={(e) => {
                  if (!videoRef.current) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const pct = Math.max(0, Math.min(1, clickX / rect.width));
                  videoRef.current.currentTime = pct * (videoRef.current.duration || 10);
                }}
                role="slider"
                aria-label="Video scrubber"
                aria-valuenow={Math.round(videoProgress)}
                aria-valuemin="0"
                aria-valuemax="100"
                tabIndex={0}
              >
                <div 
                  className="progress-scrub-fill"
                  style={{ width: `${videoProgress}%` }}
                />
                <div 
                  className="progress-scrub-thumb"
                  style={{ left: `${videoProgress}%` }}
                />
              </div>

              {/* Lower Row Controls */}
              <div className="controls-lower-row">
                <div className="controls-left-group">
                  {/* Play / Pause Toggle */}
                  <button 
                    onClick={togglePlayPause}
                    className="control-icon-btn"
                    title={isPlaying ? 'Pause Scenario' : 'Play Scenario'}
                    aria-label={isPlaying ? 'Pause Scenario' : 'Play Scenario'}
                    id="video-control-play-pause"
                  >
                    {isPlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}
                  </button>

                  {/* Audio Mute / Unmute Toggle */}
                  <button 
                    onClick={toggleMute}
                    className="control-icon-btn"
                    title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                    aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                    id="video-control-mute-toggle"
                  >
                    {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                  </button>

                  {/* Time Code */}
                  <span className="control-time-code">
                    00:{Math.floor(currentTime).toString().padStart(2, '0')} / 00:{Math.floor(duration).toString().padStart(2, '0')}
                  </span>
                </div>

                {/* Chapter Breadcrumb Tag */}
                <div className="controls-center-tag hidden-mobile">
                  <span className="chapter-pulse-dot" />
                  <span className="chapter-label-text">
                    {chapters[activeChapter]?.title || "Incident Scenario"}
                  </span>
                </div>

                <div className="controls-right-group">
                  {/* Fullscreen Button */}
                  <button 
                    onClick={toggleFullscreen}
                    className="control-icon-btn"
                    title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
                    aria-label={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
                    id="video-control-fullscreen"
                  >
                    {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive Chapter Timeline Selector */}
          <div className="video-chapter-selector" role="tablist" aria-label="Scenario chapters">
            {chapters.map((chap, idx) => (
              <button
                key={idx}
                onClick={() => seekToChapter(chap.time)}
                className={`chapter-card-btn ${activeChapter === idx ? 'active' : ''}`}
                role="tab"
                aria-selected={activeChapter === idx}
                id={`chapter-tab-${idx}`}
              >
                <div className="chapter-top-line">
                  <span className="chapter-index">{chap.label}</span>
                  <span className="chapter-time">00:{Math.floor(chap.time).toString().padStart(2, '0')}</span>
                </div>
                <div className="chapter-name">{chap.title}</div>
              </button>
            ))}
          </div>

        </div>

        {/* Section Call to Action & Transition to Sharp 2K Wearable Reveal */}
        <div className="cinematic-action-card">
          <div className="action-card-text">
            <div className="action-tag">
              <Sparkles size={13} className="text-violet-400" />
              <span>FORENSIC WEARABLE ARCHITECTURE</span>
            </div>
            <h3 className="action-headline">
              FROM SCENARIO TO SUB-MILLIMETER HARDWARE
            </h3>
            <p className="action-subtext">
              Inspect the high-resolution 2K macro engineering of the Safe Streets smartband. 
              Explore its piezoresistive FSR pressure sensor, MPU-6050 6-axis struggle kinematics, and directional haptics.
            </p>
          </div>

          <div className="action-card-buttons">
            <button
              onClick={scrollToWearable}
              className="btn-primary"
              id="cta-transition-wearable"
            >
              <span>Explore 2K Wearable Close-Up</span>
              <ArrowRight size={17} />
            </button>
            <button
              onClick={scrollToHowItWorks}
              className="btn-secondary"
              id="cta-how-it-works"
            >
              <Shield size={16} />
              <span>How Safe Streets Works</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
