/** Static export has no image server: pick a ready-made width from public/images. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}
