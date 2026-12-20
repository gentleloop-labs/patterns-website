<script lang="ts">
  import ContentContainer from '$lib/components/ContentContainer.svelte';
  import AnimatedOnScroll from '$lib/components/AnimatedOnScroll.svelte';
  import { CloudOff, BarChart3, Code } from 'lucide-svelte';
  import { links } from '$lib/data/links';

  const points = [
    {
      icon: CloudOff,
      title: 'OCD Data Stays Local',
      description: 'Your journal, exposures, compulsions, notes, and ratings are stored on your device, never on our servers.'
    },
    {
      icon: BarChart3,
      title: 'Optional Usage Analytics',
      description: 'Default-off, first-party feature-use events with no personal OCD content.'
    },
    {
      icon: Code,
      title: 'Open Source',
      description: 'Fully auditable code. Verify it yourself.'
    }
  ];

  const policyBlocks = [
    {
      title: 'What Patterns stores',
      body: 'Patterns stores journal entries, OCD event notes, obsession or compulsion category, distress ratings, strategy notes, self-help practice records, exposure materials you add (such as audio recordings and images), dates, timestamps, and basic app preferences such as theme and onboarding completion.'
    },
    {
      title: 'Local storage',
      body: 'Patterns does not create accounts, upload journal entries or OCD records, provide cloud sync, or include advertising or a third-party analytics SDK. Patterns does not sell, share, or send your entries to third parties. If you use the backup built into your phone (Google backup on Android, iCloud Backup on iPhone), Patterns data is included in it like other app data, so it can move to a new phone with you. Those backups are stored and encrypted by Google or Apple under your account, not by Patterns. Manual exports go only where you choose to save them.'
    },
    {
      title: 'Anonymous product analytics',
      body: 'Share Anonymous Usage Analytics is optional and off by default. If you enable it, Patterns sends a random installation UUID, coarse platform, app version, and a closed set of feature event names, schema versions, and timestamps to a first-party Cloudflare Worker and D1 database. Some events also carry a short label from a fixed list: which app feature or screen they came from (for example "exposure_hierarchy" when a Pro feature is tapped, or "journal" when a first activity is completed), or whether loading purchase options succeeded. The server rejects any label not on that list, so it cannot hold free text. Because every event from one installation carries the same UUID, the events can show which features that installation used and when, for example that a practice session was finished on a given day. It never sends journal entries, intrusive thoughts, obsessions, compulsions, exposures, notes, ratings, Y-BOCS answers, recovery text, price, receipts, transaction identifiers, account identifiers, advertising IDs, device fingerprints, or location. The UUID is random, is not based on your device or an account, and is used only for this service.'
    },
    {
      title: 'IP addresses and abuse prevention',
      body: 'Cloudflare, which runs the analytics service, receives your IP address when the app sends events, as any server does. To stop a single network from flooding the service, the service turns that address into a one-way hash and passes it to Cloudflare\'s rate limiter, which counts requests per 60-second window. Neither your IP address nor that hash is written to the analytics database, and the service\'s own code does not log them. Cloudflare keeps its platform request logs for the service for up to seven days. Patterns does not use them to identify anyone.'
    },
    {
      title: 'Analytics retention and opt-out',
      body: 'Uploaded analytics events are automatically deleted within 90 days of the server receiving them. Turning analytics off stops new collection and immediately deletes the pending queue and analytics UUID from your device. Because Patterns has no account and discards that UUID, previously uploaded rows cannot be looked up or deleted for an individual; they expire through the automatic cleanup.'
    },
    {
      title: 'Purchases',
      body: 'Apple App Store and Google Play process in-app purchases under their own terms. Patterns receives the purchase result needed to unlock Pro and stores that entitlement locally. Anonymous analytics may record only that a purchase was started or completed. It never includes price, receipt data, transaction identifiers, StoreKit identifiers, financial information, journal entries, or OCD records.'
    },
    {
      title: 'Feedback you send',
      body: 'Settings in the app includes an optional Send feedback form. Nothing is sent unless you write a message and tap Send. Patterns then sends your message, the email address you typed for a reply (if any), the app version, your phone\'s operating system version, and its model name to a first-party Cloudflare Worker, which passes them to Cloudflare\'s email service to deliver as one email to hello@gentlelooplabs.com. The Worker does not store or log your message and keeps no copy once the email is sent. To stop a single network from flooding the form, it hashes your IP address one way and passes the hash to Cloudflare\'s rate limiter, and neither the address nor the hash is stored. The message is not linked to your analytics UUID or to your records in the app. If analytics is on, it records only that the feedback form was opened. We keep the email in our mailbox only as long as we need it to reply and improve Patterns, and you can ask us to delete it by writing to hello@gentlelooplabs.com. Please leave out anything you would rather keep private.'
    },
    {
      title: 'Export and import',
      body: 'Manual export creates an unencrypted ZIP backup in the location you choose. It contains your records as JSON plus the exposure materials they use, such as audio recordings and images, and anyone who opens the file can read it. After export, that file may be handled by your device, cloud storage, email, or another document provider. Importing a backup replaces all current local records and exposure materials in the app.'
    },
    {
      title: 'Health and safety',
      body: 'Patterns is for personal reflection and self-tracking. It does not diagnose, treat, prevent, or cure any condition, and it is not a replacement for care from a qualified clinician.'
    },
    {
      title: 'Data deletion',
      body: 'You can delete individual OCD events in the app. Settings also includes a Wipe all data action that deletes local journal entries, OCD events, self-help practice records, exposure materials, app preferences, any unsent feedback draft, pending analytics events, and the local analytics UUID from the device. Already uploaded anonymous analytics events remain only until the automatic 90-day expiry described above. Copies you exported yourself, and earlier device backups, are not affected.'
    },
    {
      title: 'This website',
      body: 'patternsocd.com uses Google Analytics to understand how many people visit, which pages they read, how they found the site, and whether they tap a link such as a store button. It sets cookies in your browser, and Google receives details such as the address of the page you visit, the page you came from, your browser and device type, and your approximate location. Because this site is about OCD, the pages you visit may suggest an interest in OCD. Google signals and ad personalization are turned off in our Analytics tag. You can block Google Analytics with your browser settings, a content blocker, or Google\'s opt-out browser add-on, and the site will still work. This applies only to the website: the Patterns app does not include Google Analytics, and nothing you write in the app is sent to it. Requests to the site pass through Cloudflare, which provides its DNS and network protection, and the pages are hosted on Vercel. Like any web host, both process your IP address and basic request details, such as the page requested and your browser type, to deliver pages and keep the service secure, and each keeps request logs for a limited period. Patterns does not use these logs to analyse or identify visitors.'
    },
    {
      title: 'Website storage',
      body: 'Apart from the Google Analytics cookies described above, the website keeps a few things in your browser\'s storage. It remembers your light or dark theme choice. For the current tab only, it keeps a campaign or creator referral code from the link you arrived through and where your last store button was heading, and these are cleared when you close the tab. The campaign or referral code may be included in the visit and button information sent to Google Analytics. The free SUDS rater and exposure hierarchy tools run entirely in your browser: what you type in them is never sent to Patterns or anyone else, is not saved unless you tick "Keep on this device", and is erased from the browser when you untick it or clear the list. You can also remove all of it by clearing this site\'s data in your browser settings.'
    },
    {
      title: 'Contact',
      body: 'For questions about this policy or about your data, email',
      email: true
    }
  ];
</script>

<section class="privacy section-pad" aria-labelledby="privacy-title">
  <ContentContainer>
    <AnimatedOnScroll>
      <div class="header">
        <p class="eyebrow">Privacy</p>
        <h1 id="privacy-title" class="title serif">Your data stays yours.</h1>
        <p class="intro">
          Patterns is local-first. No accounts, and nothing syncs to our servers. Your journal and OCD
          records live on your device, and your phone's own backup may include them. Optional, default-off anonymous product analytics contain only feature-use
          events and never include personal OCD content.
        </p>
      </div>

      <div class="points" data-stagger>
        {#each points as point (point.title)}
          {@const Icon = point.icon}
          <article class="point">
            <span class="point-icon" aria-hidden="true">
              <Icon size={20} strokeWidth={1.75} />
            </span>
            <h2>{point.title}</h2>
            <p>{point.description}</p>
          </article>
        {/each}
      </div>
    </AnimatedOnScroll>

    <!-- One centred reading column: the policy is long-form text, so it gets
         a comfortable measure instead of a mostly empty side column. -->
    <AnimatedOnScroll>
      <div class="policy">
        <header class="policy-head">
          <h2 class="serif">Privacy policy</h2>
          <p class="updated">Last updated: December 20, 2026</p>
        </header>
        <ol class="blocks">
          {#each policyBlocks as block, index (block.title)}
            <li>
              <span class="num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{block.title}</h3>
                {#if block.email}
                  <p>
                    {block.body} <a href={links.mailto}>{links.email}</a>. Because Patterns has no
                    accounts and your records are never on our servers, we cannot look up, export, or
                    delete them for you; you control them in the app. Please do not include health
                    details in your email.
                  </p>
                {:else}
                  <p>{block.body}</p>
                {/if}
              </div>
            </li>
          {/each}
        </ol>
      </div>
    </AnimatedOnScroll>
  </ContentContainer>
</section>

<style>
  .privacy {
    background: var(--bg);
  }

  .header {
    max-width: 680px;
    margin: 0 auto;
    text-align: center;
  }

  .eyebrow {
    margin: 0 0 12px;
  }

  .title {
    margin: 0;
    font-size: clamp(34px, 5vw, 48px);
    line-height: 1.1;
  }

  .intro {
    margin: 18px auto 0;
    max-width: 600px;
    font-size: 18px;
    line-height: 1.6;
    color: color-mix(in srgb, var(--text) 74%, var(--bg));
  }

  /* Summary cards, styled like the homepage Features cards. */
  .points {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    margin: 52px auto 0;
  }

  .point {
    padding: 28px;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    background: linear-gradient(180deg, var(--surface-alt), var(--bg));
    box-shadow: inset 0 1px 0 color-mix(in srgb, var(--text) 6%, transparent);
  }

  .point-icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-bottom: 20px;
    border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
    border-radius: 12px;
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    color: var(--accent);
  }

  .point h2 {
    margin: 0;
    font-family: var(--font-body);
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .point p {
    margin: 8px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: color-mix(in srgb, var(--text) 74%, var(--bg));
  }

  /* Policy: a single reading column, centred like the header above it. */
  /* Same width as the summary cards above, so the page has one edge. */
  .policy {
    margin: 72px auto 0;
    padding-top: 48px;
    border-top: 1px solid var(--border);
  }

  .policy-head {
    margin-bottom: 32px;
    text-align: center;
  }

  .policy-head h2 {
    margin: 0;
    font-size: clamp(26px, 3vw, 32px);
    line-height: 1.15;
  }

  .updated {
    margin: 8px 0 0;
    color: var(--text-secondary);
    font-size: 14px;
  }

  .blocks {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .blocks li {
    display: grid;
    grid-template-columns: 36px 1fr;
    gap: 12px;
    padding: 24px 0;
    border-bottom: 1px solid var(--border);
  }

  .blocks li:first-child {
    padding-top: 0;
  }

  .blocks li:last-child {
    border-bottom: 0;
  }

  .num {
    padding-top: 2px;
    color: var(--accent);
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .blocks h3 {
    margin: 0;
    font-size: 17px;
    line-height: 1.4;
  }

  .blocks p {
    margin: 8px 0 0;
    font-size: 16px;
    line-height: 1.7;
    color: color-mix(in srgb, var(--text) 76%, var(--bg));
  }

  .blocks p a {
    color: var(--text);
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-underline-offset: 3px;
    overflow-wrap: anywhere;
  }

  @media (max-width: 899px) {
    .points {
      grid-template-columns: 1fr;
      gap: 14px;
    }

    .policy {
      margin-top: 56px;
      padding-top: 36px;
    }
  }

  @media (max-width: 599px) {
    .blocks li {
      grid-template-columns: 28px 1fr;
      gap: 8px;
    }
  }
</style>
