
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { logEvent } from "firebase/analytics";
import { getFirebaseAnalytics } from "@/lib/firebase";

export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    async function trackPageView() {
      try {
        const analytics = await getFirebaseAnalytics();

        if (!analytics || cancelled) return;

        logEvent(analytics, "page_view", {
          page_path: pathname,
          page_title: document.title,
          page_location: window.location.href,
        });
      } catch (error) {
        console.error("Analytics error:", error);
      }
    }

    trackPageView();

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
