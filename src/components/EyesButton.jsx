// Based on the AI Toolkit by NinA AI Agency, https://www.nina-ai.nl/en/toolkit/cinematic/ogen-knop

import { useEffect, useRef, useState } from 'react';

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

export default function EyesButton({
  label = "Let's Talk",
  onClick,
  className = '',
  ariaLabel,
}) {
  const buttonRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);

  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stateRef = useRef({
    pointerX: 0,
    pointerY: 0,
    hasPointer: false,
    leftX: 0,
    leftY: 0,
    rightX: 0,
    rightY: 0,
    eyeScale: 1,
    pupilScale: 1,
    isHovered: false,
    reducedMotion: false,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      setReducedMotion(mq.matches);
      stateRef.current.reducedMotion = mq.matches;
    };
    updateMotion();
    mq.addEventListener('change', updateMotion);
    return () => mq.removeEventListener('change', updateMotion);
  }, []);

  // Periodic autonomous blink
  useEffect(() => {
    if (reducedMotion) return;
    let blinkTimeout;
    let openTimeout;

    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 3500;
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(true);
        openTimeout = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(openTimeout);
    };
  }, [reducedMotion]);

  // Cursor tracking across the whole window + smooth lerp animation
  useEffect(() => {
    const handlePointerMove = (e) => {
      stateRef.current.pointerX = e.clientX;
      stateRef.current.pointerY = e.clientY;
      stateRef.current.hasPointer = true;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId;
    const maxOffset = 5.5;
    const lerpFactor = 0.18;

    const updateEye = (eyeEl, pupilEl, currentX, currentY, targetScale, pupilScale) => {
      if (!eyeEl || !pupilEl) return { x: currentX, y: currentY };
      const rect = eyeEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      let targetX = 0;
      let targetY = stateRef.current.isHovered ? -2.5 : 0;

      if (stateRef.current.hasPointer) {
        const dx = stateRef.current.pointerX - centerX;
        const dy = stateRef.current.pointerY - centerY;
        const angle = Math.atan2(dy, dx);
        const dist = Math.hypot(dx, dy);
        const clampedDist = Math.min(dist / 18, maxOffset);
        targetX = Math.cos(angle) * clampedDist;
        targetY = Math.sin(angle) * clampedDist;

        if (stateRef.current.isHovered && !stateRef.current.reducedMotion) {
          targetY = clamp(targetY - 1.2, -maxOffset, maxOffset);
        }
      }

      const nextX = stateRef.current.reducedMotion
        ? targetX
        : currentX + (targetX - currentX) * lerpFactor;
      const nextY = stateRef.current.reducedMotion
        ? targetY
        : currentY + (targetY - currentY) * lerpFactor;

      eyeEl.style.transform = stateRef.current.reducedMotion
        ? 'scale(1)'
        : `scale(${targetScale.toFixed(3)})`;
      pupilEl.style.transform = `translate3d(${nextX.toFixed(2)}px, ${nextY.toFixed(2)}px, 0) scale(${
        stateRef.current.reducedMotion ? 1 : pupilScale.toFixed(3)
      })`;

      return { x: nextX, y: nextY };
    };

    const tick = () => {
      const s = stateRef.current;
      let targetEyeScale = 1;
      let targetPupilScale = 1;

      if (!s.reducedMotion && s.hasPointer && buttonRef.current) {
        const btnRect = buttonRef.current.getBoundingClientRect();
        const btnCx = btnRect.left + btnRect.width / 2;
        const btnCy = btnRect.top + btnRect.height / 2;
        const dist = Math.hypot(s.pointerX - btnCx, s.pointerY - btnCy);
        const proximityRadius = 260;
        const proximity = clamp(1 - dist / proximityRadius, 0, 1);
        targetEyeScale = 1 + proximity * 0.25;
        targetPupilScale = 1 + proximity * 0.16;
      }

      s.eyeScale += (targetEyeScale - s.eyeScale) * 0.14;
      s.pupilScale += (targetPupilScale - s.pupilScale) * 0.14;

      const leftNext = updateEye(
        leftEyeRef.current,
        leftPupilRef.current,
        s.leftX,
        s.leftY,
        s.eyeScale,
        s.pupilScale
      );
      s.leftX = leftNext.x;
      s.leftY = leftNext.y;

      const rightNext = updateEye(
        rightEyeRef.current,
        rightPupilRef.current,
        s.rightX,
        s.rightY,
        s.eyeScale,
        s.pupilScale
      );
      s.rightX = rightNext.x;
      s.rightY = rightNext.y;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    stateRef.current.isHovered = true;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    stateRef.current.isHovered = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      setIsPressed(true);
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      setIsPressed(false);
    }
  };

  const eyesClosed = isPressed || isBlinking;

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      onPointerEnter={handleMouseEnter}
      onPointerLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      aria-label={ariaLabel || label}
      aria-pressed={isPressed}
      style={{
        transform:
          !reducedMotion && isPressed
            ? 'scale(0.95)'
            : !reducedMotion && isHovered
              ? 'translateY(-1px)'
              : 'scale(1)',
      }}
      className={`group relative inline-flex items-center gap-3 rounded-full border border-violet-400/35 bg-[#0f0d26]/90 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.28)] backdrop-blur-md transition-[transform,border-color,box-shadow,background-color] duration-200 hover:border-cyan-400/60 hover:bg-[#161336] hover:shadow-[0_0_32px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050511] cursor-pointer select-none ${className}`}
    >
      {/* Eyes container - decorative */}
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <span
          ref={leftEyeRef}
          className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.45)] transition-opacity duration-100"
        >
          {eyesClosed && !reducedMotion ? (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#0b0a1a]"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 15 L12 8 L19 15" />
            </svg>
          ) : (
            <span
              ref={leftPupilRef}
              className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#090814]"
            >
              <span className="absolute top-0.5 right-0.5 h-1 w-1 rounded-full bg-white/90" />
            </span>
          )}
        </span>
        <span
          ref={rightEyeRef}
          className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.45)] transition-opacity duration-100"
        >
          {eyesClosed && !reducedMotion ? (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#0b0a1a]"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 15 L12 8 L19 15" />
            </svg>
          ) : (
            <span
              ref={rightPupilRef}
              className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#090814]"
            >
              <span className="absolute top-0.5 right-0.5 h-1 w-1 rounded-full bg-white/90" />
            </span>
          )}
        </span>
      </span>

      {/* Label + Arrow */}
      <span className="flex items-center gap-1.5 tracking-wide">
        <span>{label}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-3.5 w-3.5 text-cyan-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path d="M5 12h10M11 6l5 6-5 6" />
        </svg>
      </span>
    </button>
  );
}
