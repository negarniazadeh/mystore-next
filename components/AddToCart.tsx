"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useShoppingCartContext } from "@/contex/ShoppingCartContext";

type AddTocartProps = {
  productId: string;
};

function AddToCart({ productId }: AddTocartProps) {
  const t = useTranslations("Cart");
  const format = useFormatter();
  const { cartItems, addToCart, removeFromCart, clearCart } =
    useShoppingCartContext();

  const currentItem = cartItems.find((item) => item.id === productId);

  return (
    <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:flex-row sm:items-center">
      {/* Quantity Controls */}
      <div className="flex w-fit shrink-0 items-center gap-4 rounded-full border border-cream-border bg-warm-white px-3 py-2">
        <button
          type="button"
          onClick={() => addToCart(productId)}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-cream text-lg font-bold text-brown transition-colors hover:bg-caramel hover:text-white"
          aria-label={t("increaseQuantity")}
        >
          +
        </button>

        <span className="min-w-5 text-center text-sm font-bold text-brown">
          {format.number(currentItem?.qty ?? 0)}
        </span>

        <button
          type="button"
          onClick={() => removeFromCart(productId)}
          disabled={!currentItem}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-cream text-lg font-bold text-brown transition-colors hover:bg-caramel hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          aria-label={t("decreaseQuantity")}
        >
          −
        </button>
      </div>

      {/* Remove Product */}
      {currentItem && (
        <button
          type="button"
          onClick={() => clearCart(productId)}
          className="flex h-11 w-fit shrink-0 cursor-pointer flex-nowrap items-center justify-center gap-2 whitespace-nowrap rounded-full border border-red-300 bg-red-50 px-4 text-xs font-semibold text-red-600 transition-colors hover:bg-red-500 hover:text-white dark:border-red-900 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
          aria-label={t("removeProductAria")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="m19 6-1 14H6L5 6" />
            <path d="M10 11v5" />
            <path d="M14 11v5" />
          </svg>
          {t("removeProduct")}
        </button>
      )}
    </div>
  );
}

export default AddToCart;
