import { Suspense } from "react";
import { useTranslations } from "next-intl";
import CartContent from "./CartContent";

function CartPage() {
  const t = useTranslations("Cart");

  return (
    <Suspense fallback={<p className="p-10 text-center">{t("pageLoading")}</p>}>
      <CartContent />
    </Suspense>
  );
}

export default CartPage;
