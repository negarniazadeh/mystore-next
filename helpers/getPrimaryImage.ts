import type { IProductImage } from "@/services/productApi";

export function getPrimaryImage(images: IProductImage[]): string | null {
  const primaryImage = images.find((image) => image.isPrimary && image.url);

  return primaryImage?.url || images.find((image) => image.url)?.url || null;
}
