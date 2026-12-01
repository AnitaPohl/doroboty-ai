# PostHog product analytics

## Intent and acceptance

Add PostHog (US Cloud, project "Default project") to the static Vite app for the AIPH3 PostHog quest. Enable autocapture and page views; never capture form values or private free text.

- posthog-js initialises only when `VITE_POSTHOG_KEY` is present at build time (Vercel Production env). Local dev, CI and Playwright send nothing.
- HashRouter keeps `location.pathname` at `/`, so automatic page views would record a single page. Page views are captured manually on every route change, with the hash route as `$pathname`.
- Privacy: no input values (PostHog default), no copied text, element attributes masked, anonymous persons only, session replay masks all inputs and text.
- FEATURES.md SYS-12 records the behavior; SYS-03 cross-references it.

## Validation

See the change's verification report: `./scripts/verify` and a production check in PostHog Activity after the Vercel env variable is set and redeployed.
