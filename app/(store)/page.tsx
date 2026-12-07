import Image from "next/image";
import Link from "next/link";

function HomePage() {
  return (
    <section className="relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#39291d]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-products.png"
          alt="محصولات دیجیتال فروشگاه"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center] md:object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30 dark:bg-black/40" />

      {/* Bottom Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/15 dark:from-black/65 dark:via-black/20 dark:to-black/30" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-5 pt-32 pb-12 text-center md:items-start md:px-10 md:pt-28 md:pb-16 md:text-right">
        <div className="w-full md:max-w-[560px]">
          <span className="mb-4 block text-xs font-bold tracking-wide text-[#f4e9d9] sm:text-sm">
            دنیای تکنولوژی، یک انتخاب هوشمندانه
          </span>

          <h1 className="mb-5 text-[clamp(2rem,5vw,4.25rem)] leading-[1.4] font-extrabold tracking-tight text-[#fffdf8]">
            تجربه‌ای متفاوت
            <br className="hidden md:block" />
            از دنیای
            <span className="block text-orange">تکنولوژی و نوآوری</span>
          </h1>

          <p className="mx-auto mb-7 max-w-[500px] text-[clamp(0.875rem,1.3vw,1.125rem)] leading-8 text-[#f4e9d9] md:mx-0 md:leading-9">
            جدیدترین محصولات دیجیتال را با کیفیتی عالی تجربه کنید. انتخاب‌های
            هوشمندانه برای زندگی مدرن، فقط چند قدم با شما فاصله دارند.
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center md:justify-start">
            <Link
              href="/store"
              className="rounded-full bg-orange px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-dark md:py-4"
            >
              مشاهده محصولات
            </Link>

            <Link
              href="/store"
              className="rounded-full border border-white/60 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 md:py-4"
            >
              فروشگاه ما
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
