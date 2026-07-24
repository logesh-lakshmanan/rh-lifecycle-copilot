"use client";

import { useEffect, useState } from "react";

/**
 * Brief client-only loading gate for demo polish (skeletons).
 * Does not affect business data fetching — mock data remains synchronous.
 */
export function useDemoLoading(durationMs = 450) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [durationMs]);

  return loading;
}
