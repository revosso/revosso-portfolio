import { IMAGE_SIZES } from "./image-sizes"

/**
 * next/image loader that serves sizes prepared ahead of time (scripts/resize-platforms.mjs).
 *
 * The built-in optimizer resizes on the first request. If that visitor leaves before it
 * finishes, the size hangs for everyone until the server restarts (Next 15.5.9 to 15.5.29).
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const size = IMAGE_SIZES[src]?.find((available) => available >= width)
  return size ? src.replace(/\.webp$/, `-${size}.webp`) : src
}
