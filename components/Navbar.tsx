"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Heart, UserRound } from "lucide-react";

import { useShoppingCartContext } from "@/contex/ShoppingCartContext";
import { Suspense } from "react";

function NavbarContent() {
  const pathname = usePathname();
  const { totalItemCart } = useShoppingCartContext();

  const totalItems = totalItemCart();

  const navLinks = [
    { id: 1, href: "/", title: "صفحه اصلی" },
    { id: 2, href: "/store", title: "فروشگاه" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-cream-border bg-warm-white/95 px-7 shadow-sm backdrop-blur-md">
      <div className="flex h-24 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-3xl font-extrabold tracking-widest text-brown">
            LOGO<span className="text-orange">.</span>
          </span>

          <span className="mt-1 text-[9px] tracking-[3px] text-muted-brown">
            Lorem ipsum dolor
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-10">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative py-3 text-sm font-bold transition-colors duration-300 ${
                  isActive ? "text-orange" : "text-brown hover:text-orange"
                }`}
              >
                {item.title}

                {isActive && (
                  <span className="absolute bottom-0 right-0 h-0.5 w-full rounded-full bg-orange" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-5 text-brown">
          {/* Wishlist */}
          <button
            type="button"
            aria-label="علاقه‌مندی‌ها"
            className="transition-colors hover:text-orange"
          >
            <Heart size={21} strokeWidth={1.7} />
          </button>

          {/* Account */}
          <Link
            href="/admin/products"
            type="button"
            aria-label="حساب کاربری"
            className="transition-colors hover:text-orange"
          >
            <UserRound size={21} strokeWidth={1.7} />
          </Link>

          {/* Shopping Cart */}
          <Link
            href="/cart"
            aria-label={`سبد خرید، ${totalItems} محصول`}
            className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ${
              pathname === "/cart"
                ? "bg-orange text-white"
                : "bg-cream text-brown hover:bg-orange hover:text-white"
            }`}
          >
            <ShoppingBag size={21} strokeWidth={1.8} />

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1 text-[10px] font-bold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Navbar() {
  return (
    <Suspense fallback={<nav className="h-24 bg-warm-white" />}>
      <NavbarContent />
    </Suspense>
  );
}

export default Navbar;
