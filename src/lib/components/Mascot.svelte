<script lang="ts">
  import { mascotPoses, type MascotPose } from '$lib/data/mascotPoses';

  /**
   * Doodle, the Patterns mascot. Poses are cut from the approved sheets in
   * brand-source/ by `npm run brand:assets`: the charcoal Doodle for light
   * backgrounds, the cream Doodle for dark ones.
   *
   * - `pose`: which of the nine poses to show.
   * - `size`: rendered height in px; width follows the pose.
   * - `surface`: the background directly behind the mascot. `auto` (default)
   *   follows the page theme on <html data-theme>, which app.html sets before
   *   first paint (saved choice, else the system setting). Pass `light` or
   *   `dark` where a section's background differs from the page theme.
   * - `alt`: empty (decorative) by default; describe the pose when it carries
   *   meaning.
   *
   * With `auto`, both variants are in the markup and CSS hides the other one
   * with display: none, which also keeps it out of the accessibility tree. The
   * two files share dimensions, so switching theme moves nothing.
   */
  let {
    pose = 'neutral',
    size = 64,
    surface = 'auto',
    alt = '',
    loading = 'lazy',
    class: className = ''
  }: {
    pose?: MascotPose;
    size?: number;
    surface?: 'auto' | 'light' | 'dark';
    alt?: string;
    loading?: 'lazy' | 'eager';
    class?: string;
  } = $props();

  const dims = $derived(mascotPoses[pose]);
  const width = $derived(Math.round((size * dims.width) / dims.height));
  const variants = $derived(surface === 'auto' ? (['light', 'dark'] as const) : ([surface] as const));
</script>

<span class="mascot {className}" style:width="{width}px" style:height="{size}px">
  {#each variants as variant (variant)}
    <img
      class="variant-{variant}"
      class:themed={surface === 'auto'}
      src="/assets/mascot/doodle-{pose}-{variant}.webp"
      {alt}
      {width}
      height={size}
      {loading}
      decoding="async"
      draggable="false"
    />
  {/each}
</span>

<style>
  .mascot {
    display: block;
    flex-shrink: 0;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    user-select: none;
  }

  /* Without data-theme the site falls back to its dark tokens, so the cream
     Doodle is the default; the light theme swaps in the charcoal one. */
  .themed.variant-light {
    display: none;
  }

  :global([data-theme='light']) .themed.variant-light {
    display: block;
  }

  :global([data-theme='light']) .themed.variant-dark {
    display: none;
  }
</style>
