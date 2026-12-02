"use client";
import { useShoppingCartContext } from "@/contex/ShoppingCartContext";

type AddTocartProps = {
  productId: string;
};

function AddToCart({ productId }: AddTocartProps) {
  const { cartItems, addToCart, removeFromCart, clearCart } =
    useShoppingCartContext();
  const currentitem = cartItems.find((item) => item.id === productId);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-4 rounded-full border border-cream-border bg-white px-3 py-2">
        <button
          type="button"
          onClick={() => addToCart(productId)}
          className=" cursor-pointer flex h-8 w-8 items-center justify-center rounded-full bg-cream text-lg font-bold text-brown transition-colors hover:bg-caramel hover:text-white"
          aria-label="افزایش تعداد"
        >
          +
        </button>

        <span className="min-w-5 text-center text-sm font-bold text-brown">
          {currentitem?.qty ?? 0}
        </span>

        <button
          type="button"
          onClick={() => removeFromCart(productId)}
          disabled={!currentitem}
          className=" cursor-pointer flex h-8 w-8 items-center justify-center rounded-full bg-cream text-lg font-bold text-brown transition-colors hover:bg-caramel hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="کاهش تعداد"
        >
          −
        </button>
      </div>

      {currentitem && (
        <button
          type="button"
          onClick={() => clearCart(productId)}
          className=" cursor-pointer flex h-11 items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500 hover:text-white"
          aria-label="حذف محصول از سبد خرید"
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
          حذف محصول
        </button>
      )}
    </div>
  );
}

export default AddToCart;
