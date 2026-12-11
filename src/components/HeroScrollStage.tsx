import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../config/site';
import { HERO_COPY, KEY_METRICS } from '../data/portfolio';
import './HeroScrollStage.css';

const TOTAL = 96;

interface HeroScrollStageProps {
  onOpenContact: () => void;
}

export function HeroScrollStage({ onOpenContact }: HeroScrollStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const frameReadoutRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images: Array<HTMLImageElement | undefined> = new Array(TOTAL);
    const featherCanvas = document.createElement('canvas');
    const featherCtx = featherCanvas.getContext('2d');
    let current = -1;
    let raf = 0;
    let isDisposed = false;
    // CSS px from the stage top down to the bottom of the fixed chrome (navbar +
    // quick-nav). The phone portrait is pinned just beneath this, filling the
    // whole width as a full-bleed backdrop (measured in resize()).
    let portraitTopCss = 122;

    function drawFrame(index: number, force = false) {
      if (isDisposed || !ctx || !canvas) return;

      let targetIndex = index;
      if (!images[targetIndex]) {
        // Display the closest already-loaded frame while the requested one loads.
        let nearest = -1;
        let distance = Infinity;
        for (let j = 0; j < TOTAL; j++) {
          if (images[j] && Math.abs(j - targetIndex) < distance) {
            nearest = j;
            distance = Math.abs(j - targetIndex);
          }
        }
        if (nearest < 0) return;
        targetIndex = nearest;
      }

      if (!force && targetIndex === current && images[targetIndex]) return;
      current = targetIndex;

      const img = images[targetIndex];
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const progress = targetIndex / (TOTAL - 1);
      // Match the warm crimson studio smoke that blooms across the frames.
      const glow = Math.min(1, Math.max(0, (progress - 0.1) / 0.4));

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, cw, ch);

      const bgGrad = ctx.createRadialGradient(
        cw * 0.5,
        ch * 0.42,
        Math.max(cw, ch) * 0.04,
        cw * 0.5,
        ch * 0.48,
        Math.max(cw, ch) * 0.68
      );
      const rInner = Math.round(18 + glow * 72);
      const gInner = Math.round(16 + glow * 10);
      const bInner = Math.round(16 + glow * 7);
      const rMid = Math.round(10 + glow * 34);
      const gMid = Math.round(10 + glow * 5);
      const bMid = Math.round(10 + glow * 4);
      bgGrad.addColorStop(0, `rgb(${rInner}, ${gInner}, ${bInner})`);
      bgGrad.addColorStop(0.48, `rgb(${rMid}, ${gMid}, ${bMid})`);
      bgGrad.addColorStop(1, '#050505');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cw, ch);

      const isCompact = window.innerWidth <= 640;
      const fitScale = Math.min(cw / img.width, ch / img.height);
      const dpr = cw / window.innerWidth;
      // Phones: the portrait is a full-bleed backdrop — it fills the entire width
      // and the space beneath the fixed chrome (navbar + quick-nav, measured in
      // resize()), cropping a little off the sides/bottom if needed. The copy is
      // stacked over its lower half, so the face at the top stays fully clear.
      const topPx = portraitTopCss * dpr;
      const regionH = Math.max(1, ch - topPx);
      const scale = isCompact ? Math.max(cw / img.width, regionH / img.height) : fitScale;
      const dw = Math.round(img.width * scale);
      const dh = Math.round(img.height * scale);
      const dx = Math.round((cw - dw) / 2);
      const dy = isCompact ? Math.round(topPx) : Math.round((ch - dh) / 2);

      // Feather the portrait edges into the studio glow. The horizontal feather
      // only runs when the frame sits inside the canvas (dx > 0); the vertical
      // feather keeps the top edge soft (but stays above the head) and melts the
      // torso into the dark bottom where the copy sits.
      const featherTopY = isCompact ? 0.05 : 0;
      const featherBottomY = isCompact ? 0.14 : 0;
      const featherH = dx > 8;
      if (featherCtx && dw > 0 && dh > 0 && (featherH || featherTopY > 0)) {
        if (featherCanvas.width !== dw || featherCanvas.height !== dh) {
          featherCanvas.width = dw;
          featherCanvas.height = dh;
        }
        featherCtx.globalCompositeOperation = 'source-over';
        featherCtx.clearRect(0, 0, dw, dh);
        featherCtx.drawImage(img, 0, 0, dw, dh);

        featherCtx.globalCompositeOperation = 'destination-in';
        if (featherH) {
          const featherX = 0.14;
          const edgeMaskH = featherCtx.createLinearGradient(0, 0, dw, 0);
          edgeMaskH.addColorStop(0, 'rgba(0, 0, 0, 0)');
          edgeMaskH.addColorStop(featherX, 'rgba(0, 0, 0, 1)');
          edgeMaskH.addColorStop(1 - featherX, 'rgba(0, 0, 0, 1)');
          edgeMaskH.addColorStop(1, 'rgba(0, 0, 0, 0)');
          featherCtx.fillStyle = edgeMaskH;
          featherCtx.fillRect(0, 0, dw, dh);
        }

        if (featherTopY > 0 || featherBottomY > 0) {
          const edgeMaskV = featherCtx.createLinearGradient(0, 0, 0, dh);
          edgeMaskV.addColorStop(0, 'rgba(0, 0, 0, 0)');
          edgeMaskV.addColorStop(featherTopY, 'rgba(0, 0, 0, 1)');
          edgeMaskV.addColorStop(1 - featherBottomY, 'rgba(0, 0, 0, 1)');
          edgeMaskV.addColorStop(1, 'rgba(0, 0, 0, 0)');
          featherCtx.fillStyle = edgeMaskV;
          featherCtx.fillRect(0, 0, dw, dh);
        }

        ctx.drawImage(featherCanvas, dx, dy);
      } else {
        ctx.drawImage(img, dx, dy, dw, dh);
      }
    }

    function loadFrame(i: number) {
      if (images[i] || isDisposed) return;
      const img = new Image();
      img.src = `${import.meta.env.BASE_URL}frames/frame_${String(i).padStart(4, '0')}.jpg`;
      img.onload = () => {
        if (isDisposed) return;
        images[i] = img;
        if (current < 0 || Math.abs(i - current) <= 2) {
          drawFrame(current < 0 ? i : current, true);
        }
      };
      img.onerror = () => {
        console.warn('Could not load frame', i);
      };
    }

    // Preload all sequence frames immediately, preserving the original loader behavior.
    for (let i = 0; i < TOTAL; i++) {
      loadFrame(i);
    }

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

      // The phone portrait is a full-bleed backdrop pinned beneath the fixed
      // chrome (navbar + quick-nav), so measure the chrome's bottom edge and pin
      // the portrait just below it — whatever the device width.
      const stage = canvas.parentElement;
      const quickNav = document.querySelector<HTMLElement>('.quick-nav');
      if (stage && quickNav && getComputedStyle(quickNav).display !== 'none') {
        const stageRect = stage.getBoundingClientRect();
        const navRect = quickNav.getBoundingClientRect();
        portraitTopCss = Math.max(0, Math.round(navRect.bottom - stageRect.top + 8));
      }

      drawFrame(Math.max(0, current), true);
    }

    function update() {
      raf = 0;
      if (isDisposed || !track) return;

      const rect = track.getBoundingClientRect();
      const maxScroll = track.offsetHeight - window.innerHeight;
      const p = maxScroll > 0 ? Math.min(1, Math.max(0, -rect.top / maxScroll)) : 0;
      const index = Math.min(TOTAL - 1, Math.round(p * (TOTAL - 1)));

      drawFrame(index);

      if (progressRef.current) {
        progressRef.current.style.width = `${p * 100}%`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = p > 0.04 ? '0' : '1';
      }
      if (frameReadoutRef.current) {
        frameReadoutRef.current.textContent = `SEQ ${String(index + 1).padStart(2, '0')} / ${TOTAL}`;
      }

      // Prioritize nearby frames for smooth playback.
      for (let d = 1; d <= 5; d++) {
        if (index + d < TOTAL) loadFrame(index + d);
        if (index - d >= 0) loadFrame(index - d);
      }
    }

    function onScroll() {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    resize();
    // Re-measure once web fonts settle so the identity-block height is final.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isDisposed) resize();
      });
    }
    update();

    return () => {
      isDisposed = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <section id="hero" className="hero-track" ref={trackRef} aria-label="Hero showcase">
        <div className="hero-stage">
          <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="container editorial-grid hero-overlay">
            {/* Left Editorial Identity Column (flanks subject cleanly without blocking face/hands) */}
            <div className="hero-identity">
              <div className="hero-status-pill">
                <span className="hero-status-pill__dot" aria-hidden="true" />
                <span>{HERO_COPY.statusTag}</span>
              </div>

              <span className="hero-intro-label">{HERO_COPY.introLabel}</span>

              <h1 className="hero-title">
                MADASAM<span className="hero-title__accent">Y</span>
              </h1>

              <p className="hero-subtitle">{HERO_COPY.subtitle}</p>

              <div className="hero-meta-row">
                <span className="hero-telemetry" ref={frameReadoutRef}>
                  SEQ 01 / {TOTAL}
                </span>
              </div>

              <a
                className="hero-resume-box"
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View or download resume (PDF)"
              >
                <span className="hero-resume-box__icon" aria-hidden="true">
                  ▤
                </span>
                <span className="hero-resume-box__text">
                  <span className="hero-resume-box__label">RESUME</span>
                  <span className="hero-resume-box__meta">PDF · View / Download</span>
                </span>
                <span className="hero-resume-box__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            {/* Lower-Right Hero Statement, CTAs & Social Row */}
            <div className="hero-intro">
              <p className="hero-intro__copy">“{HERO_COPY.statement}”</p>

              <div className="hero-cta-row">
                <a href="#projects" className="hero-btn-primary">
                  {HERO_COPY.primaryCta}
                </a>
                <button
                  type="button"
                  className="hero-btn-secondary"
                  onClick={onOpenContact}
                >
                  {HERO_COPY.secondaryCta}
                </button>
              </div>

              <div className="hero-socials" aria-label="Social profiles">
                {SITE_CONFIG.socials.map((item, idx) => (
                  <span key={item.label} className="hero-socials__item">
                    {idx > 0 && (
                      <span className="hero-socials__sep" aria-hidden="true">
                        ·
                      </span>
                    )}
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-socials__link"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <a href="#contact" className="hero-socials__link">
                        {item.label}
                      </a>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-hint" ref={hintRef}>
            [ {HERO_COPY.scrollCue} ↓ ]
          </div>

          <div className="hero-progress-track" aria-hidden="true">
            <div className="hero-progress-bar" ref={progressRef} />
          </div>
        </div>
      </section>

      {/* Key Metrics Transition Strip */}
      <div className="metrics-strip" aria-label="Key milestones">
        <div className="container metrics-strip__grid">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="metrics-strip__item">
              <span className="metrics-strip__value">{metric.value}</span>
              <span className="metrics-strip__label">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
