import { getPrimaryImage } from "@/helpers/getPrimaryImage";
import type { IProduct } from "@/services/productApi";
import Image from "next/image";
import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";

type IProductItemProps = Pick<IProduct, "id" | "title" | "price" | "images">;

function ProductItem({ id, images, title, price }: IProductItemProps) {
  const primaryImage = getPrimaryImage(images);
  const t = useTranslations("Products");
  const tCommon = useTranslations("Common");
  const format = useFormatter();

  return (
    <div className="group overflow-hidden rounded-3xl border border-cream-border bg-warm-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <Link href={`/store/${id}`} className="block overflow-hidden rounded-2xl">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm-white">
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, (max-width: 1535px) 33vw, 25vw"
              className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-brown">
              {tCommon("noProductImage")}
            </div>
          )}
        </div>
      </Link>

      <div className="px-2 pb-2 pt-4">
        <h3 className="mb-4 truncate text-start text-base font-bold text-brown">
          {title}
        </h3>

        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/store/${id}`}
            className="shrink-0 rounded-full bg-orange px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-dark"
          >
            {t("viewDetails")}
          </Link>

          <p className="text-sm font-bold text-caramel">
            {format.number(price)}
            <span className="ms-1 text-xs font-medium text-muted-brown">
              {tCommon("currency")}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
