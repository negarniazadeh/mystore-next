"use client";

import AddToCart from "@/components/AddToCart";
import Container from "@/components/Container";
import { useShoppingCartContext } from "@/contex/ShoppingCartContext";
import type { ICoupon } from "@/services/couponApi";
import { getProductById, type IProduct } from "@/services/productApi";
import { getPrimaryImage } from "@/helpers/getPrimaryImage";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import CouponForm from "./CouponForm";

function CartContent() {
  const { cartItems } = useShoppingCartContext();

  // Product IDs
  const cartProductIds = cartItems
    .map((item) => item.id)
    .sort((a, b) => a.localeCompare(b))
    .join(",");

  // Products states
  const [products, setProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  // Discount states
  const [appliedCoupon, setAppliedCoupon] = useState<ICoupon | null>(null);

  // Fetch cart products
  useEffect(() => {
    let ignore = false;

    if (!cartProductIds) return;

    async function fetchCartProducts() {
      try {
        setIsLoading(true);
        setError(null);

        const productIds = cartProductIds.split(",");

        const productsData = await Promise.all(
          productIds.map((id) => getProductById(id)),
        );

        if (ignore) return;

        const validProducts = productsData.filter(
          (product): product is IProduct => product !== null,
        );

        setProducts(validProducts);
      } catch {
        if (ignore) return;

        setError("دریافت اطلاعات محصولات با خطا مواجه شد.");
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchCartProducts();

    return () => {
      ignore = true;
    };
  }, [cartProductIds, retryCount]);

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <Container>
        <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
          <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-[#E3D4C0]">
            <span className="text-5xl">🛒</span>
          </div>

          <h2 className="mb-3 text-2xl font-extrabold text-brown">
            سبد خرید شما خالی است!
          </h2>

          <p className="mb-8 text-sm leading-7 text-muted-brown">
            هنوز محصولی به سبد خرید اضافه نکرده‌اید.
            <br />
            می‌توانید از فروشگاه محصولات موردعلاقه‌تان را انتخاب کنید.
          </p>

          <Link
            href="/store"
            className="rounded-xl bg-orange px-8 py-3 font-bold text-white transition-colors hover:bg-caramel"
          >
            مشاهده فروشگاه
          </Link>
        </div>
      </Container>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <Container>
        <div className="flex min-h-[65vh] items-center justify-center">
          <p className="text-lg font-bold text-brown">
            در حال دریافت اطلاعات محصولات...
          </p>
        </div>
      </Container>
    );
  }

  // Error state
  if (error) {
    return (
      <Container>
        <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4">
          <p className="font-bold text-red-600">{error}</p>

          <button
            type="button"
            onClick={() => {
              setError(null);
              setRetryCount((count) => count + 1);
            }}
            className="rounded-xl bg-orange px-6 py-3 font-bold text-white transition-colors hover:bg-caramel"
          >
            تلاش مجدد
          </button>
        </div>
      </Container>
    );
  }

  // Cart products
  const cartProducts = cartItems.map((item) => {
    const product = products.find((product) => product.id === item.id);

    if (!product) return null;

    return {
      ...product,
      qty: item.qty,
    };
  });

  const validCartProducts = cartProducts.filter((product) => product !== null);

  // Products not found
  if (validCartProducts.length === 0) {
    return (
      <Container>
        <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4 text-center">
          <p className="font-bold text-brown">
            اطلاعات محصولات سبد خرید پیدا نشد.
          </p>

          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="rounded-xl bg-orange px-6 py-3 font-bold text-white transition-colors hover:bg-caramel"
          >
            تلاش مجدد
          </button>
        </div>
      </Container>
    );
  }

  // Total price
  const totalPrice = validCartProducts.reduce(
    (total, product) => total + product.price * product.qty,
    0,
  );

  // Total quantity
  const totalQuantity = validCartProducts.reduce(
    (total, product) => total + product.qty,
    0,
  );

  // Discount calculation
  const discountAmount = appliedCoupon ? appliedCoupon.discountValue : 0;
  const finalPrice = Math.max(0, totalPrice - discountAmount);

  return (
    <Container>
      <div className="py-10">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-extrabold text-brown">
              سبد خرید شما
            </h1>

            <p className="text-sm text-muted-brown">
              محصولات انتخاب‌شده برای خرید
            </p>
          </div>

          <span className="rounded-full bg-[#E3D4C0] px-5 py-2 text-sm font-bold text-brown">
            {totalQuantity.toLocaleString("fa-IR")} محصول
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[2fr_1fr] lg:gap-8">
          {" "}
          {/* Cart Products */}
          <div className="space-y-6">
            {validCartProducts.map((product) => {
              const primaryImage = getPrimaryImage(product.images);

              return (
                <div
                  key={product.id}
                  className="grid grid-cols-1 items-center gap-4 overflow-hidden rounded-3xl border border-cream-border bg-warm-white p-4 shadow-sm md:grid-cols-[1fr_2fr] md:gap-6 md:p-5"
                >
                  {/* Product Image */}
                  <div className="flex h-44 items-center justify-center overflow-hidden rounded-2xl p-4 md:h-52">
                    {primaryImage ? (
                      <Image
                        src={primaryImage}
                        alt={product.title}
                        width={400}
                        height={400}
                        className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                      />
                    ) : (
                      <p className="text-sm text-muted-brown">
                        تصویری برای این محصول وجود ندارد.
                      </p>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col justify-center text-right">
                    <span className="mb-3 w-fit rounded-full bg-cream px-4 py-2 text-xs font-bold text-caramel">
                      محصول انتخاب‌شده
                    </span>

                    <h2 className="mb-3 text-xl font-extrabold text-brown">
                      {product.title}
                    </h2>

                    <p className="mb-5 text-sm leading-8 text-muted-brown">
                      {product.description}
                    </p>

                    {/* Unit Price */}
                    <div className="border-t border-cream-border pt-4">
                      <p className="mb-2 text-xs text-muted-brown">قیمت واحد</p>

                      <p className="text-lg font-bold text-brown">
                        {product.price.toLocaleString("fa-IR")}
                        <span className="mr-2 text-xs font-medium text-muted-brown">
                          تومان
                        </span>
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm font-bold text-brown">
                        تعداد محصول
                      </span>

                      <span className="rounded-xl border border-cream-border bg-cream px-5 py-2 font-bold text-brown">
                        {product.qty.toLocaleString("fa-IR")}
                      </span>
                    </div>

                    {/* Total Price */}
                    <div className="mt-5 flex flex-col gap-4 border-t border-cream-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="mb-1 text-xs text-muted-brown">
                          قیمت نهایی
                        </p>

                        <p className="text-xl font-extrabold text-orange">
                          {(product.price * product.qty).toLocaleString(
                            "fa-IR",
                          )}
                          <span className="mr-2 text-xs font-medium text-muted-brown">
                            تومان
                          </span>
                        </p>
                      </div>

                      <AddToCart productId={product.id} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Order Summary */}
          <div className="sticky top-6 rounded-3xl border border-cream-border bg-warm-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-extrabold text-brown">
              خلاصه سفارش
            </h2>

            <div className="space-y-5 border-b border-cream-border pb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-brown">تعداد محصولات</span>

                <span className="font-bold text-brown">
                  {totalQuantity.toLocaleString("fa-IR")}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-brown">قیمت محصولات</span>

                <span className="font-bold text-brown">
                  {totalPrice.toLocaleString("fa-IR")} تومان
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-brown">هزینه ارسال</span>

                <span className="font-bold text-green-700">رایگان</span>
              </div>
            </div>

            <CouponForm onApply={setAppliedCoupon} />

            {/* Discount Amount */}
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-muted-brown">سود شما از این خرید</span>

              <span className="font-bold text-green-700">
                {discountAmount.toLocaleString("fa-IR")} تومان
              </span>
            </div>

            {/* Payable Amount */}
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-cream p-4">
              <span className="font-bold text-brown">مبلغ قابل پرداخت</span>

              <span className="text-xl font-extrabold text-orange">
                {finalPrice.toLocaleString("fa-IR")}
                <span className="mr-1 text-xs font-medium text-muted-brown">
                  تومان
                </span>
              </span>
            </div>

            {/* Checkout Button */}
            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-orange py-4 font-bold text-white shadow-sm transition-colors hover:bg-caramel"
            >
              ادامه فرایند خرید
            </button>

            <Link
              href="/store"
              className="mt-4 block text-center text-sm font-medium text-muted-brown transition-colors hover:text-orange"
            >
              ← بازگشت به فروشگاه
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default CartContent;
