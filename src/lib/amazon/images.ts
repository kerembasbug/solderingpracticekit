/**
 * Amazon's image CDN resizes on request: a `._SL{n}_` suffix before the file
 * extension returns the image scaled so its longest side is `n` px (never
 * upscaled). Asking for the size we actually draw keeps a 48px thumbnail from
 * downloading the full-size product photo.
 */
const AMAZON_IMAGE = /^https:\/\/m\.media-amazon\.com\/images\/I\//;

export function amazonImg(url: string, size: number): string {
  if (!AMAZON_IMAGE.test(url)) return url;
  // Replace an existing modifier (e.g. `._AC_SL1500_`) or add one.
  return url.replace(/(\._[^/.]+_)?\.(jpe?g|png|webp)$/i, `._SL${size}_.$2`);
}
