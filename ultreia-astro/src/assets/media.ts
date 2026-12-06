import type { ImageMetadata } from 'astro';

/**
 * Photography lives in `src/assets/media/` so Astro can resize and re-encode it
 * (`<Image>` from `astro:assets`). Data and components refer to files by name;
 * `media()` turns a name into the imported image, and fails the build on a typo.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('./media/*.{jpg,jpeg,png,webp}', { eager: true });

export function media(file: string): ImageMetadata {
  const image = files[`./media/${file}`];
  if (!image) throw new Error(`Unknown media file "${file}" (expected in src/assets/media/)`);
  return image.default;
}
