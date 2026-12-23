'use client';

import { useEffect, useState } from 'react';

export function ReadingProgressBar() {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = (): void => {
      rafId = 0;
      const docElement = document.documentElement;
      const scrollableHeight =
        docElement.scrollHeight - docElement.clientHeight;

      if (scrollableHeight <= 0) {
        setProgress(0);
        return;
      }

      const ratio = window.scrollY / scrollableHeight;
      const clamped = Math.min(1, Math.max(0, ratio));
      setProgress(clamped);
    };

    const scheduleUpdate = (): void => {
      if (rafId !== 0) {
        return;
      }
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div
        className="reading-progress-fill h-full w-full"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
