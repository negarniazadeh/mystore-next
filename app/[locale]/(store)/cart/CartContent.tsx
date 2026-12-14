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
import { useFormatter, useTranslations } from "next-intl";
import CouponForm from "./CouponForm";

function CartContent() {
  const { cartItems } = useShoppingCartContext();
  const t = useTranslations("Cart");
  const tCommon = useTranslations("Common");
  const format = useFormatter();

  // Product IDs
  const cartProductIds = cartItems
    .map((item) => item.id)
    .sort((a, b) => a.localeCompare(b))
    .join(",");

  // Products states
  const [products, setProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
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
        setHasError(false);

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

        setHasError(true);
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
            {t("emptyTitle")}
          </h2>

          <p className="mb-8 text-sm leading-7 text-muted-brown">
            {t("emptyLine1")}
            <br />
            {t("emptyLine2")}
          </p>

          <Link
            href="/store"
            className="rounded-xl bg-orange px-8 py-3 font-bold text-white transition-colors hover:bg-caramel"
          >
            {t("browseStore")}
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
          <p className="text-lg font-bold text-brown">{t("loading")}</p>
        </div>
      </Container>
    );
  }

  // Error state
  if (hasError) {
    return (
      <Container>
        <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4">
          <p className="font-bold text-red-600">{t("fetchError")}</p>

          <button
            type="button"
            onClick={() => {
              setHasError(false);
              setRetryCount((count) => count + 1);
            }}
            className="rounded-xl bg-orange px-6 py-3 font-bold text-white transition-colors hover:bg-caramel"
          >
            {tCommon("retry")}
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
          <p className="font-bold text-brown">{t("productsNotFound")}</p>

          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="rounded-xl bg-orange px-6 py-3 font-bold text-white transition-colors hover:bg-caramel"
          >
            {tCommon("retry")}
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
              {t("title")}
            </h1>

            <p className="text-sm text-muted-brown">{t("subtitle")}</p>
          </div>

          <span className="rounded-full bg-[#E3D4C0] px-5 py-2 text-sm font-bold text-brown">
            {t("itemsCount", { count: totalQuantity })}
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[2fr_1fr] lg:gap-8">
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
                        {tCommon("noProductImage")}
                      </p>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col justify-center text-start">
                    <span className="mb-3 w-fit rounded-full bg-cream px-4 py-2 text-xs font-bold text-caramel">
                      {t("selectedProduct")}
                    </span>

                    <h2 className="mb-3 text-xl font-extrabold text-brown">
                      {product.title}
                    </h2>

                    <p className="mb-5 text-sm leading-8 text-muted-brown">
                      {product.description}
                    </p>

                    {/* Unit Price */}
                    <div className="border-t border-cream-border pt-4">
                      <p className="mb-2 text-xs text-muted-brown">
                        {t("unitPrice")}
                      </p>

                      <p className="text-lg font-bold text-brown">
                        {format.number(product.price)}
                        <span className="ms-2 text-xs font-medium text-muted-brown">
                          {tCommon("currency")}
                        </span>
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm font-bold text-brown">
                        {t("quantity")}
                      </span>

                      <span className="rounded-xl border border-cream-border bg-cream px-5 py-2 font-bold text-brown">
                        {format.number(product.qty)}
                      </span>
                    </div>

                    {/* Total Price */}
                    <div className="mt-5 flex flex-col gap-4 border-t border-cream-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="mb-1 text-xs text-muted-brown">
                          {t("finalPrice")}
                        </p>

                        <p className="text-xl font-extrabold text-orange">
                          {format.number(product.price * product.qty)}
                          <span className="ms-2 text-xs font-medium text-muted-brown">
                            {tCommon("currency")}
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
              {t("orderSummary")}
            </h2>

            <div className="space-y-5 border-b border-cream-border pb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-brown">{t("productCount")}</span>

                <span className="font-bold text-brown">
                  {format.number(totalQuantity)}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-brown">{t("productsPrice")}</span>

                <span className="font-bold text-brown">
                  {format.number(totalPrice)} {tCommon("currency")}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-brown">{t("shipping")}</span>

                <span className="font-bold text-green-700">{t("free")}</span>
              </div>
            </div>

            <CouponForm onApply={setAppliedCoupon} />

            {/* Discount Amount */}
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-muted-brown">{t("discountLabel")}</span>

              <span className="font-bold text-green-700">
                {format.number(discountAmount)} {tCommon("currency")}
              </span>
            </div>

            {/* Payable Amount */}
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-cream p-4">
              <span className="font-bold text-brown">{t("payable")}</span>

              <span className="text-xl font-extrabold text-orange">
                {format.number(finalPrice)}
                <span className="ms-1 text-xs font-medium text-muted-brown">
                  {tCommon("currency")}
                </span>
              </span>
            </div>

            {/* Checkout Button */}
            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-orange py-4 font-bold text-white shadow-sm transition-colors hover:bg-caramel"
            >
              {t("checkout")}
            </button>

            <Link
              href="/store"
              className="mt-4 block text-center text-sm font-medium text-muted-brown transition-colors hover:text-orange"
            >
              <span aria-hidden="true" className="rtl:hidden">
                ←
              </span>
              <span aria-hidden="true" className="ltr:hidden">
                →
              </span>{" "}
              {tCommon("backToStore")}
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default CartContent;
