"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, LockKeyhole, Mail, ShoppingBag } from "lucide-react";
import Cookies from "js-cookie";

import { authenticateUser } from "@/lib/mockAuth";

function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get("email") ?? "")
      .trim()
      .toLowerCase();

    const password = String(formData.get("password") ?? "");

    const user = authenticateUser(email, password);

    if (!user) {
      setError("ایمیل یا رمز عبور اشتباه است.");
      return;
    }

    Cookies.set("auth-token", user.token, {
      expires: 1,
      path: "/",
      sameSite: "lax",
    });

    router.replace("/admin/products");
  }

  return (
    <div className="store-theme min-h-screen">
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-cream px-4 py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-cream-border bg-warm-white shadow-xl md:grid-cols-2">
          {/* Login Form */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange/10 text-orange">
                <ShoppingBag size={28} />
              </div>

              <h1 className="mb-3 text-3xl font-extrabold text-brown">
                خوش برگشتی!
              </h1>

              <p className="text-sm leading-7 text-muted-brown">
                برای ورود به حساب کاربری خود، اطلاعاتت رو وارد کن.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-brown"
                >
                  ایمیل
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-brown"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-cream-border bg-warm-white py-3.5 pr-12 pl-4 text-sm text-brown outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-bold text-brown"
                >
                  رمز عبور
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-brown"
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="رمز عبور خود را وارد کنید"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-cream-border bg-warm-white py-3.5 pr-12 pl-12 text-sm text-brown outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-brown transition hover:text-orange"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-muted-brown">
                  <input
                    type="checkbox"
                    name="remember"
                    className="h-4 w-4 accent-orange"
                  />
                  مرا به خاطر بسپار
                </label>

                <Link
                  href="/forgot-password"
                  className="font-semibold text-orange transition hover:text-orange-dark"
                >
                  فراموشی رمز عبور؟
                </Link>
              </div>

              {/* Error */}
              {error && (
                <p className="text-center text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-xl border border-orange bg-orange py-3.5 font-bold text-white shadow-sm transition-all duration-300 hover:border-orange-dark hover:bg-orange-dark hover:shadow-md"
              >
                ورود به حساب کاربری
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-muted-brown">
              هنوز حساب کاربری نداری؟
              <Link
                href="/register"
                className="mr-2 inline-flex items-center justify-center rounded-lg border border-orange px-3 py-1.5 font-bold text-orange transition-all duration-300 hover:bg-orange hover:text-white"
              >
                ثبت‌نام کن
              </Link>
            </p>
          </div>

          {/* Visual Side */}
          <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-login-panel px-10 py-12 text-center md:flex">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/20" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-orange/10" />

            <div className="relative z-10">
              <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-3xl bg-login-panel-icon shadow-sm">
                <ShoppingBag
                  size={58}
                  strokeWidth={1.3}
                  className="text-orange"
                />
              </div>

              <h2 className="mb-5 text-3xl font-extrabold text-brown">
                به فروشگاه ما خوش آمدی
              </h2>

              <p className="max-w-sm text-sm leading-8 text-brown/70">
                تجربه‌ای ساده و لذت‌بخش از خرید محصولات دیجیتال، فقط با چند کلیک
                فاصله داره.
              </p>

              <div className="mt-10 h-1 w-16 rounded-full bg-orange" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
