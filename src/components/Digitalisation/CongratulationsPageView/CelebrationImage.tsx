'use client';

import { Box } from '@mui/material';
import Image from 'next/image';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactConfetti from 'react-confetti';

// How long the automatic "press" is held on page visit before it releases
// and fires confetti — a real press/release from the user resolves as soon
// as the pointer/key is released instead of waiting this long.
const AUTO_PLAY_HOLD_MS = 350;
// Ease-in-out (not linear, not a browser default) so the pulse feels
// intentional rather than mechanical.
const SCALE_TRANSITION = 'transform 280ms ease-in-out';
const PRESSED_SCALE = 0.85;
const CONFETTI_PIECES = 250;
// How long confetti takes to spawn all its pieces — short, so it reads as a
// single "throw" instead of a slow trickle.
const CONFETTI_SPAWN_MS = 400;
const IMAGE_SIZE = 220;

interface CelebrationImageProps {
  ariaLabel: string;
}

/**
 * The congratulations screen's centerpiece: a party-popper image that
 * pulses (shrinks while held, grows back on release) and throws confetti
 * from its own position. Triggers on press/release only (mouse, touch, and
 * keyboard) — never on hover — and plays once automatically when the page
 * is first visited.
 */
const CelebrationImage: React.FC<CelebrationImageProps> = ({ ariaLabel }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [burstId, setBurstId] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [confettiSource, setConfettiSource] = useState({
    x: 0,
    y: 0,
    w: 0,
    h: 0,
  });

  const buttonRef = useRef<HTMLButtonElement>(null);
  const isPressedRef = useRef(false);

  useEffect(() => {
    const updateSize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const fireConfetti = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      setConfettiSource({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        w: 0,
        h: 0,
      });
    }
    setBurstId((id) => id + 1);
    setShowConfetti(true);
  }, []);

  const press = useCallback(() => {
    if (isPressedRef.current) return;
    isPressedRef.current = true;
    setIsPressed(true);
  }, []);

  const release = useCallback(() => {
    if (!isPressedRef.current) return;
    isPressedRef.current = false;
    setIsPressed(false);
    fireConfetti();
  }, [fireConfetti]);

  // A press that doesn't end on this element (e.g. the pointer drags off,
  // or the element loses focus mid-press) resets the visual state without
  // throwing confetti — only a real release does that.
  const cancelPress = useCallback(() => {
    if (!isPressedRef.current) return;
    isPressedRef.current = false;
    setIsPressed(false);
  }, []);

  // Auto-play the same press/release sequence once when the page is first
  // visited, so the celebration is visible without requiring interaction.
  useEffect(() => {
    press();
    const timer = setTimeout(release, AUTO_PLAY_HOLD_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      press();
    }
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      release();
    }
  };

  return (
    <>
      <Box
        ref={buttonRef}
        component="button"
        type="button"
        aria-label={ariaLabel}
        onPointerDown={press}
        onPointerUp={release}
        onPointerLeave={cancelPress}
        onPointerCancel={cancelPress}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onBlur={cancelPress}
        sx={{
          border: 'none',
          background: 'none',
          p: 0,
          m: 0,
          display: 'flex',
          cursor: 'pointer',
          borderRadius: 2,
          touchAction: 'manipulation',
          '&:focus-visible': {
            outline: (theme) => `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 4,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: IMAGE_SIZE,
            height: IMAGE_SIZE,
            transform: isPressed ? `scale(${PRESSED_SCALE})` : 'scale(1)',
            transition: SCALE_TRANSITION,
          }}
        >
          <Image
            src="/digitalisation/congratulations-celebration.png"
            alt=""
            fill
            sizes={`${IMAGE_SIZE}px`}
            style={{ objectFit: 'contain' }}
            priority
          />
        </Box>
      </Box>

      {showConfetti && windowSize.width > 0 && (
        <ReactConfetti
          key={burstId}
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={CONFETTI_PIECES}
          recycle={false}
          tweenDuration={CONFETTI_SPAWN_MS}
          confettiSource={confettiSource}
          onConfettiComplete={() => setShowConfetti(false)}
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1300,
          }}
        />
      )}
    </>
  );
};

export default CelebrationImage;
