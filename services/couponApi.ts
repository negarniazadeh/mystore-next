const API_URL = "http://localhost:3001/coupons";

export interface ICoupon {
  id: number;
  code: string;
  discountValue: number;
}

export async function getCouponByCode(code: string): Promise<ICoupon | null> {
  const res = await fetch(`${API_URL}?code=${encodeURIComponent(code)}`);

  if (!res.ok) {
    throw new Error("کد تخفیف معتبر نیست !! ");
  }

  const coupons: ICoupon[] = await res.json();

  return coupons[0] ?? null;
}
