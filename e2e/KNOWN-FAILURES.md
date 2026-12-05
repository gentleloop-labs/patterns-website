# Known pre-existing e2e failures

Recorded 5 Dec 2026, on the production build, with `npx playwright test`:
**231 passed, 47 failed, 25 skipped.** All 47 failures were already failing
before the December SEO work, which added no new failures.
That work's own spec, `free-tools.spec.ts`, passes on all three devices.

These failures are deliberately left unfixed here. Fixing them is a separate
task, and this note keeps them from being silently ignored.

## Cause

`e2e/helpers.ts` (`recordEvents`) captures analytics by wrapping
`window.dataLayer.push`, which is the Google Analytics (gtag) queue. GA4 was
removed from the site on 25 Nov 2026, and `logEvent` now writes only to the
local debug log (`recordDebug`). Nothing reaches `dataLayer` any more, so every
assertion of the form `events.named('app_store_click')` gets an empty array:

```
Error: expect(received).toHaveLength(expected)
Expected length: 1
Received length: 0
```

The store links themselves work. The same tests reach `apps.apple.com` and
`play.google.com` (`waitForURL` passes) before the analytics assertion fails.

## Failing tests (each × desktop-chrome, iphone, android unless noted)

`store-clicks.spec.ts` (44):

- store click events › an App Store tap emits app_store_click exactly once
- store click events › a Google Play tap emits play_store_click exactly once
- store click events › the payload carries placement, store and campaign
- store click events › sends no parameter outside the approved set
- store click events › a hostile utm value cannot smuggle prose into the payload
- store click events › a fast double tap is counted once
- store click events › the mobile install banner reaches the store in one navigation (×2)
- store click events › the download section badges work on mobile (×2)
- store click events › the homepage hero opens one new tab, not two (×1)
- resilience › no store click event is lost to the deferred tag load
- creator referral › the landing view includes ref without duplicating the event
- creator referral › is retained after navigating away from /get
- creator referral › an App Store tap from a creator link includes ref and ios
- creator referral › a Google Play tap from a creator link includes ref and android
- creator referral › a direct visit sends no ref
- campaign attribution across navigation › is retained after navigating away from /get

`qa-tools.spec.ts` (3):

- ?analytics_debug=1 diagnostics › marks navigation confirmed after a real hand-off

## Suggested fix (separate task)

Point `recordEvents` at the debug log that `logEvent` still writes
(`recordDebug`) instead of `dataLayer`, or expose a test hook there. Then
delete the assertions that only made sense with GA4, such as "no event is lost
to the deferred tag load". Earlier runs also showed one flaky
`homepage-trust.spec.ts` test; it passed on this run.
