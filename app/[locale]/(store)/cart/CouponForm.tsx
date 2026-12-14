"use client";

import { getCouponByCode, ICoupon } from "@/services/couponApi";
import { useState } from "react";
import { useTranslations } from "next-intl";

function CouponForm({ onApply }: { onApply: (coupon: ICoupon) => void }) {
  const t = useTranslations("Coupon");
  const [discount, setDiscount] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleApplyDiscount() {
    if (!discount.trim()) {
      setIsSuccess(false);
      setCouponMessage(t("empty"));
      return;
    }

    try {
      setIsChecking(true);
      setCouponMessage("");
      setIsSuccess(false);

      const coupon = await getCouponByCode(discount.trim());

      if (!coupon) {
        setCouponMessage(t("invalid"));
        return;
      }

      onApply(coupon);
      setDiscount("");
      setIsSuccess(true);
      setCouponMessage(t("success"));
    } catch {
      setCouponMessage(t("error"));
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <div className="my-6 rounded-2xl border border-cream-border bg-cream p-4">
      <div className="mb-4">
        <h3 className="mb-1 font-extrabold text-brown">{t("title")}</h3>

        <p className="text-xs leading-6 text-muted-brown">
          {t("description")}
        </p>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={discount}
          onChange={(e) => {
            setDiscount(e.target.value);
            setCouponMessage("");
            setIsSuccess(false);
          }}
          placeholder={t("placeholder")}
          disabled={isChecking}
          className="min-w-0 flex-1 rounded-xl border border-cream-border bg-warm-white px-3 py-3 text-sm text-brown outline-none transition-all placeholder:text-muted-brown/70 focus:border-orange focus:ring-2 focus:ring-orange/20 disabled:opacity-60"
        />

        <button
          type="button"
          onClick={handleApplyDiscount}
          disabled={isChecking}
          className="shrink-0 rounded-xl border border-orange bg-orange px-4 py-3 text-sm font-bold text-white transition-colors hover:border-orange-dark hover:bg-orange-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isChecking ? t("checking") : t("apply")}
        </button>
      </div>

      {couponMessage && (
        <p
          className={`mt-3 text-xs font-semibold ${
            isSuccess
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {couponMessage}
        </p>
      )}
    </div>
  );
}

export default CouponForm;
