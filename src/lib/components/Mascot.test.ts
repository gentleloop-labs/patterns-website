import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import Mascot from './Mascot.svelte';
import { mascotPoses, type MascotPose } from '$lib/data/mascotPoses';

/** Width and height from a lossless or lossy (VP8X) WebP header. */
function webpSize(path: string) {
  const buf = readFileSync(join(process.cwd(), 'static', path));
  expect(buf.toString('ascii', 0, 4)).toBe('RIFF');
  expect(buf.toString('ascii', 12, 16)).toBe('VP8X');
  return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
}

describe('Mascot', () => {
  afterEach(() => cleanup());

  it('ships a light and a dark file of the same size for every pose', () => {
    for (const [pose, dims] of Object.entries(mascotPoses)) {
      for (const variant of ['light', 'dark']) {
        expect(webpSize(`assets/mascot/doodle-${pose}-${variant}.webp`)).toEqual(dims);
      }
    }
  });

  it('follows the page theme with both variants, sized from the pose', () => {
    const { container } = render(Mascot, { pose: 'waving', size: 72 });
    const images = [...container.querySelectorAll('img')];
    const { width, height } = mascotPoses.waving;
    const expectedWidth = String(Math.round((72 * width) / height));

    expect(images.map((img) => img.getAttribute('src'))).toEqual([
      '/assets/mascot/doodle-waving-light.webp',
      '/assets/mascot/doodle-waving-dark.webp'
    ]);
    for (const img of images) {
      expect(img.getAttribute('width')).toBe(expectedWidth);
      expect(img.getAttribute('height')).toBe('72');
      expect(img.getAttribute('alt')).toBe('');
      expect(img.classList.contains('themed')).toBe(true);
    }
  });

  it.each(['light', 'dark'] as const)('renders only the %s variant for a fixed surface', (surface) => {
    const { container } = render(Mascot, { pose: 'heart' as MascotPose, surface, alt: 'Doodle holding a heart' });
    const images = container.querySelectorAll('img');
    expect(images).toHaveLength(1);
    expect(images[0].getAttribute('src')).toBe(`/assets/mascot/doodle-heart-${surface}.webp`);
    expect(images[0].getAttribute('alt')).toBe('Doodle holding a heart');
    expect(images[0].classList.contains('themed')).toBe(false);
  });
});
