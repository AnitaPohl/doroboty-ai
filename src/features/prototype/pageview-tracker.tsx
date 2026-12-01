import { useEffect } from "react";
import { useLocation } from "react-router";
import { capturePageview } from "@/lib/analytics";

/** Sends one PostHog $pageview per hash route change. Renders nothing. */
export function PageviewTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    capturePageview(pathname);
  }, [pathname]);
  return null;
}
