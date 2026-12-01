import posthog from "posthog-js";

// Project token is public by design (PostHog "phc_" key). It is read from the
// build environment so local runs and CI send nothing unless explicitly set.
const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const POSTHOG_HOST =
  (import.meta.env.VITE_POSTHOG_HOST as string | undefined) ?? "https://us.i.posthog.com";

let enabled = false;

export function initAnalytics() {
  if (!POSTHOG_KEY || typeof window === "undefined") return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    // Anonymous only: no person profiles unless identify() is ever called.
    person_profiles: "identified_only",
    // Clicks, submits and changes are captured, but never input values.
    autocapture: { capture_copied_text: false },
    // Element attributes (href, data-*, values) are dropped from autocapture.
    mask_all_element_attributes: true,
    // HashRouter keeps location.pathname at "/", so page views are sent manually.
    capture_pageview: false,
    capture_pageleave: true,
    // Session replay, if enabled in PostHog, masks every input and free text.
    session_recording: { maskAllInputs: true, maskTextSelector: "*" },
  });
  enabled = true;
}

export function capturePageview(route: string) {
  if (!enabled) return;
  posthog.capture("$pageview", { $pathname: route, route });
}
