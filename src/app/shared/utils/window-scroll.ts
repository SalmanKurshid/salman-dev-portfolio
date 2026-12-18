import { DestroyRef, NgZone, afterNextRender, inject } from '@angular/core';

/**
 * Calls `handler` on window scroll, in the browser only (never during
 * prerendering). The listener is passive, throttled to one call per animation
 * frame, runs outside the Angular zone (signal writes still schedule change
 * detection) and is removed when the caller is destroyed.
 *
 * Must be called from an injection context, e.g. a constructor.
 */
export function onWindowScroll(handler: () => void): void {
  const zone = inject(NgZone);
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    let frame = 0;
    const listener = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        handler();
      });
    };

    zone.runOutsideAngular(() => window.addEventListener('scroll', listener, { passive: true }));
    handler();

    destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', listener);
      if (frame) cancelAnimationFrame(frame);
    });
  });
}
