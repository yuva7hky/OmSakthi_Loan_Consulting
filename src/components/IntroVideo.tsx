import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';

export const INTRO_SESSION_KEY = 'omsakthi_intro_seen';

export function shouldAutoShowIntro(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true') {
      return false;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
      return false;
    }
  } catch {
    return false;
  }
  return true;
}

interface IntroVideoProps {
  isOpen: boolean;
  onComplete: () => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ isOpen, onComplete }) => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const finishIntro = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore sessionStorage errors
    }
    window.setTimeout(() => {
      setIsExiting(false);
      onComplete();
    }, 280);
  }, [isExiting, onComplete]);

  useEffect(() => {
    if (!isOpen) return;

    setHasError(false);
    setAutoplayBlocked(false);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setAutoplayBlocked(true);
        });
      }
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.intro.ariaLabel}
      className={`fixed inset-0 z-50 flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-white transition-opacity duration-300 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {hasError || autoplayBlocked ? (
        <div className="w-full max-w-sm mx-4 rounded-3xl bg-white p-6 sm:p-8 text-center shadow-xl border border-gold-200 space-y-5">
          <img
            src={CONTACT_CONFIG.logoPath}
            alt={t.common.brandName}
            className="mx-auto h-28 w-auto object-contain"
          />
          <button
            type="button"
            onClick={finishIntro}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-charcoal shadow-md transition hover:bg-gold-400"
          >
            <span>{t.intro.fallbackAction}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <video
          ref={videoRef}
          src={CONTACT_CONFIG.introVideoPath}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finishIntro}
          onError={() => setHasError(true)}
          className="h-full w-full object-contain bg-white"
        />
      )}
    </div>
  );
};
