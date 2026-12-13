import type { ImageMetadata } from "astro";

const projectImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/projects/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);
const meImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/me.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);

export function projectImage(id: string): ImageMetadata | undefined {
  const key = Object.keys(projectImages).find((k) => k.split("/").pop()!.split(".")[0] === id);
  return key ? projectImages[key].default : undefined;
}

export function portrait(): ImageMetadata | undefined {
  const first = Object.values(meImages)[0];
  return first?.default;
}
