<script lang="ts">
  import GuidePage from '$lib/components/GuidePage.svelte';
  import { Waves } from 'lucide-svelte';
</script>

<GuidePage
  icon={Waves}
  eyebrow="ERP app for OCD"
  title="The urge will pass - even if you don't act on it."
  intro="Exposure and Response Prevention (ERP) is the most evidence-based therapy for OCD. It works through experience rather than reassurance: you face a trigger, skip the compulsion, and learn what actually happens. Patterns is an ERP app for OCD, built to support that work between sessions."
  related={[
    { label: 'What is ERP? Plain-English guide', href: '/blog/what-is-erp-exposure-response-prevention' },
    { label: 'How to build an exposure hierarchy', href: '/blog/how-to-build-an-exposure-hierarchy' },
    { label: 'The compulsion delay technique', href: '/blog/compulsion-delay-technique' },
    { label: 'Understanding the OCD cycle', href: '/ocd' }
  ]}
>
  <p class="lead">
    Compulsions feel like they bring relief. ERP reveals something the OCD loop hides:
    if you stay with the discomfort and <em>don't</em> perform the ritual, you find out
    you can tolerate it, and that the feared outcome usually does not arrive. Distress
    often eases on its own, but the learning counts even on days it does not. Do that
    enough times and the threat your brain attached to the thought loses its power.
  </p>

  <h2>What ERP actually is</h2>
  <p>
    ERP has two halves. <strong>Exposure</strong> means deliberately, gradually facing
    the thoughts and situations that trigger your obsessions - starting small and working
    up at your own pace. <strong>Response prevention</strong> means choosing not to do the
    compulsion that usually follows. The "prevention" half is where the change happens.
  </p>
  <p>
    ERP is a form of <strong>cognitive behavioral therapy (CBT)</strong> - specifically,
    it's the CBT approach with the strongest evidence for OCD. So when people look for a
    "CBT app" or an "ERP app" for OCD, this is the kind of work they usually mean, and it's
    exactly what Patterns is built around. If you want the CBT framing first, start with
    <a href="/cbt">CBT for OCD</a>.
  </p>
  <p>
    The goal isn't to grit your teeth forever. Older protocols focused on
    <em>habituation</em>: staying until anxiety came down. Newer inhibitory-learning
    approaches focus on what you learn: that the feared outcome often does not arrive,
    and that you can carry uncertainty without the ritual. Both are in use, and a
    therapist will have a view on which fits you. ERP is most effective when guided by a
    trained therapist - Patterns is a companion for that work, not a replacement for it.
  </p>

  <h2>Why delaying a compulsion matters</h2>
  <p>
    You don't have to resist a compulsion perfectly to start breaking the loop. Even
    <strong>delaying</strong> it - waiting five minutes, then ten - gives the urge time to
    crest and fall, and shows you first-hand that you can tolerate the discomfort. Each
    delay is a small act of response prevention, and they add up.
  </p>

  <h2>How Patterns maps to ERP</h2>
  <p>
    Patterns is an ERP app for OCD that turns the core moves of ERP into a quiet daily
    habit you can keep on your own terms:
  </p>
  <ul>
    <li>
      <strong>Log obsessions and compulsions</strong> as they happen, so you can tell the
      two apart and spot your triggers.
    </li>
    <li>
      <strong>Rate distress on a 0–10 scale</strong> (clinicians call this
      <a href="/blog/suds-scale-ocd">SUDS</a>), the same language used in ERP, so you can
      see how your ratings change across weeks.
    </li>
    <li>
      <strong>Use the Compulsion Delay Tool</strong> to pause an urge, ride out the wave,
      and record how it went - turning "I have to" into "I waited, and it passed."
    </li>
    <li>
      <strong>Plan exposures with a hierarchy</strong> (Patterns Pro): list triggers, rate
      them, and work up one step at a time, as in
      <a href="/blog/how-to-build-an-exposure-hierarchy">building an exposure hierarchy</a>.
    </li>
    <li>
      <strong>Review your patterns</strong> with charts and history, so progress becomes
      visible and you arrive at therapy sessions with clear, concrete notes.
    </li>
  </ul>

  <div class="callout">
    <h3>Your ERP practice, kept private</h3>
    <p>
      Your ERP records are stored on your device - no accounts, nothing on our servers, and no one reading them.
      That privacy makes it easier to be honest, which is exactly what ERP needs.
      <a href="/#download">Download Patterns</a> or start with
      <a href="/ocd">understanding the OCD cycle</a>.
    </p>
  </div>

  <h2>A note on doing this well</h2>
  <p>
    ERP can be intense, and going too fast or doing it alone can backfire. If you can,
    work with an OCD-trained therapist who can build a plan with you. Use Patterns to
    support that plan - to notice patterns, log your exposures, and see how far you've
    come.
  </p>
</GuidePage>
