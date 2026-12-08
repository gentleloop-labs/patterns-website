<script lang="ts">
  import { brand } from '$lib/data/site';

  /**
   * Doodle, the Patterns mascot: a charcoal scribble with a cream face and
   * golden shoes, waving. The pose is cut from the approved sheet in
   * brand-source/ by `npm run brand:assets`.
   *
   * `size` is the rendered height in px; width follows the pose. Decorative by
   * default (empty alt); pass `alt` when the mascot carries meaning.
   */
  let {
    size = 64,
    alt = '',
    loading = 'lazy',
    class: className = ''
  }: { size?: number; alt?: string; loading?: 'lazy' | 'eager'; class?: string } = $props();

  const pose = brand.mascotWave;
  const width = $derived(Math.round((size * pose.width) / pose.height));
</script>

<img
  class="mascot {className}"
  src={pose.src}
  {alt}
  {width}
  height={size}
  {loading}
  decoding="async"
  draggable="false"
/>

<style>
  .mascot {
    display: block;
    max-width: none;
    user-select: none;
  }
</style>
