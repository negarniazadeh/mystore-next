import Container from "@/components/Container";
import ProductGallery from "@/components/ProductGallery";
import { getProductById } from "@/services/productApi";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddToCart from "@/components/AddToCart";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { getFormatter, getTranslations } from "next-intl/server";

interface Props {
  params: Promise<{ id: string }>;
}

async function ProductContent({ id }: { id: string }) {
  if (!id.trim()) {
    notFound();
  }

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const t = await getTranslations("ProductDetails");
  const tCommon = await getTranslations("Common");
  const format = await getFormatter();

  return (
    <Container>
      <div className="py-5">
        <Link
          href="/store"
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-muted-brown transition-colors hover:text-orange md:mb-8"
        >
          <span aria-hidden="true" className="rtl:hidden">
            ←
          </span>
          <span aria-hidden="true" className="ltr:hidden">
            →
          </span>
          {tCommon("backToStore")}
        </Link>

        <div className="mx-auto grid w-full grid-cols-1 items-center gap-5 rounded-3xl border border-cream-border bg-warm-white p-4 shadow-sm sm:p-5 md:gap-6 md:p-6 lg:w-[85%] lg:grid-cols-[1fr_2fr] lg:gap-8">
          {/* Product Gallery */}
          <ProductGallery
            key={product.id}
            images={product.images}
            productTitle={product.title}
          />

          {/* Product Details */}
          <div className="flex flex-col justify-center py-2 text-start md:py-3">
            <span className="mb-3 w-fit rounded-full bg-cream px-4 py-2 text-xs font-bold text-caramel md:mb-4">
              {t("badge")}
            </span>

            <h1 className="mb-3 text-xl font-extrabold leading-relaxed text-brown md:text-2xl">
              {product.title}
            </h1>

            <p className="mb-5 text-sm leading-8 text-muted-brown md:mb-6">
              {product.description}
            </p>

            {/* Price */}
            <div className="border-t border-cream-border pt-4 md:pt-5">
              <p className="mb-2 text-xs text-muted-brown">
                {t("priceLabel")}
              </p>

              <p className="text-lg font-extrabold text-orange md:text-xl">
                {format.number(product.price)}

                <span className="ms-2 text-sm font-medium text-muted-brown">
                  {tCommon("currency")}
                </span>
              </p>
            </div>

            {/* Add to Cart */}
            <div className="mt-5 border-t border-cream-border pt-4 md:mt-6 md:pt-5">
              <p className="mb-3 text-sm font-bold text-brown">
                {t("quantityLabel")}
              </p>

              <AddToCart productId={product.id} />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

async function ProductPage({ params }: Props) {
  const { id } = await params;

  return <ProductContent id={id} />;
}

function Product({ params }: Props) {
  const t = useTranslations("ProductDetails");

  return (
    <Suspense fallback={<p className="p-10 text-center">{t("loading")}</p>}>
      <ProductPage params={params} />
    </Suspense>
  );
}

export default Product;
