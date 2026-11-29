import { Suspense } from "react";
import CartContent from "./CartContent";

function CartPage() {
  return (
    <Suspense
      fallback={
        <p className="p-10 text-center">در حال دریافت اطلاعات سبد خرید...</p>
      }
    >
      <CartContent />
    </Suspense>
  );
}

export default CartPage;
