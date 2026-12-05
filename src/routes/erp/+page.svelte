<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import ErpGuide from '$lib/sections/ErpGuide.svelte';
  import { links } from '$lib/data/links';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      name: 'Patterns: an ERP app for OCD (exposure and response prevention)',
      description:
        'How Patterns supports exposure and response prevention (ERP) for OCD between therapy sessions: logging obsessions and compulsions, rating distress on a 0-10 SUDS scale, delaying compulsions, and planning exposures.',
      url: `${links.site}erp`,
      about: { '@type': 'MedicalCondition', name: 'Obsessive-Compulsive Disorder' },
      isPartOf: { '@type': 'WebSite', name: 'Patterns', url: links.site }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: links.site },
        { '@type': 'ListItem', position: 2, name: 'ERP app for OCD', item: `${links.site}erp` }
      ]
    }
  ];
</script>

<Seo
  title="ERP App for OCD - Track Exposures & Compulsions | Patterns"
  description="A private ERP app for OCD. Log obsessions and compulsions, rate distress on a 0-10 SUDS scale, delay urges, and plan exposures. Free to start, no account, on-device."
  keywords="erp app for ocd, erp tracker for ocd, exposure and response prevention app, ocd tracker app, exposure hierarchy app, suds tracker, compulsion delay tool"
  path="erp"
  {jsonLd}
/>

<ErpGuide />
