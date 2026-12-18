import type { SyntheticEvent } from "react";
import { previewImages } from "../data/images";
export function imageProps(src: string) {
  return { src, onError(event: SyntheticEvent<HTMLImageElement>) {
    const image = event.currentTarget;
    const fallback = previewImages[src];
    if (process.env.NEXT_PUBLIC_USE_PREVIEW_IMAGES !== "false" && fallback && image.getAttribute("src") !== fallback) {
      image.src = fallback;
    } else {
      image.removeAttribute("src");
      image.classList.add("bg-cream");
    }
  }};
}
