# Known e2e failures

None as of 20 Dec 2026.

The 47 failures recorded on 5 Dec 2026 came from Google Analytics having been
removed on 26 Nov 2026: `recordEvents` in `helpers.ts` reads the `dataLayer`
queue, which no longer existed. The tag is back in `src/app.html`, so they pass.

The tag script only loads on patternsocd.com. Test runs queue events locally and
never send them to Google (`analytics-host.spec.ts` checks this).
