"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { IProductImage } from "@/services/productApi";

interface ProductGalleryProps {
  images: IProductImage[];
  productTitle: string;
}

function ProductGallery({ images, productTitle }: ProductGalleryProps) {
  const t = useTranslations("ProductDetails");
  const tCommon = useTranslations("Common");

  // فقط تصاویر معتبر را نگه می‌داریم.
  const validImages = images.filter((image) => image.url);

  // ابتدا تصویر اصلی محصول انتخاب می‌شود.
  const primaryIndex = validImages.findIndex((image) => image.isPrimary);

  const [selectedIndex, setSelectedIndex] = useState(
    primaryIndex >= 0 ? primaryIndex : 0,
  );

  const selectedImage = validImages[selectedIndex];

  if (validImages.length === 0) {
    return (
      <div className="flex h-75 items-center justify-center rounded-2xl">
        <p className="text-sm text-muted-brown">
          {tCommon("noProductImage")}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="flex h-75 items-center justify-center overflow-hidden rounded-2xl p-5">
        <Image
          src={selectedImage.url}
          alt={productTitle}
          width={400}
          height={400}
          priority
          loading="eager"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Thumbnails */}
      {validImages.length > 1 && (
        <div className="flex flex-wrap justify-center gap-3">
          {validImages.map((image, index) => (
            <button
              key={image.publicId ?? image.url}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={t("thumbnailAria", { index: index + 1 })}
              aria-pressed={selectedIndex === index}
              className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 bg-white p-1 transition ${
                selectedIndex === index
                  ? "border-orange"
                  : "border-cream-border hover:border-caramel"
              }`}
            >
              <Image
                src={image.url}
                alt={t("thumbnailAlt", {
                  title: productTitle,
                  index: index + 1,
                })}
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
