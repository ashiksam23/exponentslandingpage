import type React from 'react';
import { useEffect, useState } from 'react';

/**
 * Keeps an element mounted while its closing animation plays. Render it while `present`, and spread `props` on it:
 * [data-presence] in index.css animates it in and out over `durationMs`, moving from `offsetY` px.
 */
export function usePresence(open: boolean, { durationMs, offsetY }: { durationMs: number; offsetY: number }) {
  const [lingering, setLingering] = useState(open);

  useEffect(() => {
    if (open) {
      setLingering(true);
      return;
    }
    const timer = window.setTimeout(() => setLingering(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [open, durationMs]);

  return {
    present: open || lingering,
    props: {
      'data-presence': open ? 'open' : 'closed',
      style: { '--presence-y': `${offsetY}px`, '--presence-ms': `${durationMs}ms` } as React.CSSProperties,
    },
  };
}
