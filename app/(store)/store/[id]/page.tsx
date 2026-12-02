import Container from "@/components/Container";
import { getProductById } from "@/services/productApi";
import { getPrimaryImage } from "@/helpers/getPrimaryImage";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import AddToCart from "@/components/AddToCart";
import { Suspense } from "react";

interface Props {
  params: Promise<{ id: string }>;
}

async function ProductContent({ id }: { id: string }) {
  const productId = Number(id);

  if (!Number.isSafeInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await getProductById(productId);

  if (!product) {
    notFound();
  }

  const primaryImage = getPrimaryImage(product.images);

  return (
    <Container>
      <div className="py-5">
        <Link
          href="/store"
          className="mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-muted-brown transition-colors hover:text-orange"
        >
          <span>←</span>
          بازگشت به فروشگاه
        </Link>

        <div className="mx-auto grid w-[85%] grid-cols-[1fr_2fr] items-center gap-8 rounded-3xl border border-cream-border bg-warm-white p-6 shadow-sm">
          {/* Product Image */}
          <div className="flex h-75 items-center justify-center overflow-hidden rounded-2xl p-5">
            {primaryImage ? (
              <Image
                src={primaryImage}
                alt={product.title}
                width={400}
                height={400}
                priority
                className="h-full w-full object-contain"
              />
            ) : (
              <p className="text-sm text-muted-brown">
                تصویری برای این محصول وجود ندارد.
              </p>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center py-3 text-right">
            <span className="mb-4 w-fit rounded-full bg-cream px-4 py-2 text-xs font-bold text-caramel">
              جزئیات محصول
            </span>

            <h1 className="mb-3 text-2xl font-extrabold leading-relaxed text-brown">
              {product.title}
            </h1>

            <p className="mb-6 text-sm leading-8 text-muted-brown">
              {product.description}
            </p>

            {/* Price */}
            <div className="border-t border-cream-border pt-5">
              <p className="mb-2 text-xs text-muted-brown">قیمت محصول</p>

              <p className="text-xl font-extrabold text-orange">
                {product.price.toLocaleString("fa-IR")}
                <span className="mr-2 text-sm font-medium text-muted-brown">
                  تومان
                </span>
              </p>
            </div>

            {/* Add to Cart */}
            <div className="mt-6 border-t border-cream-border pt-5">
              <p className="mb-3 text-sm font-bold text-brown">تعداد محصول</p>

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
  return (
    <Suspense
      fallback={
        <p className="p-10 text-center">در حال دریافت اطلاعات محصول...</p>
      }
    >
      <ProductPage params={params} />
    </Suspense>
  );
}

export default Product;
