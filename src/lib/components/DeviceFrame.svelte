<script lang="ts">
  /**
   * A real app screen inside real hardware: Apple's iPhone 17 Pro frame and
   * Google's Pixel 10 Pro device art, composited offline into one transparent
   * WebP per screen (static/assets/screens). Android screens are captured on a
   * Pixel 10 Pro emulator so the status bar sits inside that phone's corners.
   *
   * Pass `lightSrc` to show the app's light mode on the light theme. Both images
   * are in the page and CSS picks one from `data-theme`, which is set before
   * first paint, so the phone never flashes the wrong theme. The hidden one is
   * lazy and `display: none`, so browsers do not download it.
   */
  let {
    platform,
    src,
    lightSrc,
    alt,
    loading = 'lazy',
    fetchpriority
  }: {
    platform: 'ios' | 'android';
    src: string;
    lightSrc?: string;
    alt: string;
    loading?: 'lazy' | 'eager';
    fetchpriority?: 'high' | 'low' | 'auto';
  } = $props();

  const size = $derived(
    platform === 'ios' ? { width: 640, height: 1308 } : { width: 640, height: 1347 }
  );
</script>

<span class="frame {platform}">
  {#if lightSrc}
    <img
      class="device on-light"
      src={lightSrc}
      {alt}
      width={size.width}
      height={size.height}
      loading="lazy"
      {fetchpriority}
      decoding="async"
    />
  {/if}
  <img
    class="device"
    class:on-dark={lightSrc}
    {src}
    {alt}
    width={size.width}
    height={size.height}
    loading={lightSrc ? 'lazy' : loading}
    {fetchpriority}
    decoding="async"
  />
</span>

<style>
  .frame {
    position: relative;
    display: block;
  }

  /* The shadow is a plain box behind the phone, shaped like its outline. A
     drop-shadow filter on the image is recomputed from whatever part of it has
     loaded, which can flicker hard edges; this is right from the first paint. */
  .frame::before {
    content: '';
    position: absolute;
    background: var(--surface-alt);
    box-shadow:
      0 28px 72px rgba(20, 16, 8, 0.22),
      0 6px 20px rgba(20, 16, 8, 0.12);
  }

  /* Outlines measured from the framed screenshots, a hair inside the metal. */
  .ios::before {
    inset: 0.9% 2.1% 0.9% 2.1%;
    border-radius: 18.3% / 8.8%;
  }

  .android::before {
    inset: 0.2% 1.1% 0.2% 0.3%;
    border-radius: 17.2% / 8.1%;
  }

  .device {
    position: relative;
    display: block;
    width: 100%;
    height: auto;
  }

  :global([data-theme='light']) .on-dark,
  :global([data-theme='dark']) .on-light {
    display: none;
  }

  :global([data-theme='dark']) .frame::before {
    box-shadow:
      0 28px 80px rgba(0, 0, 0, 0.55),
      0 4px 20px rgba(0, 0, 0, 0.35);
  }
</style>
