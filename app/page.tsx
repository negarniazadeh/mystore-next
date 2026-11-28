import Image from "next/image";
import Link from "next/link";

async function HomePage() {
  return (
    <section className="mx-auto grid min-h-[75vh] w-full grid-cols-2 items-center gap-4 px-7">
      {/* Hero Content */}
      <div className="flex w-full flex-col items-start justify-center">
        <span className="mb-4 text-sm font-bold tracking-wide text-orange">
          دنیای تکنولوژی، یک انتخاب هوشمندانه
        </span>

        <h1 className="mb-4 w-full text-[52px] font-extrabold leading-[1.5] tracking-tight text-brown">
          تجربه‌ای متفاوت
          <br />
          از دنیای
          <span className="block text-orange">تکنولوژی و نوآوری</span>
        </h1>

        <p className="mb-6 w-full text-base leading-9 text-muted-brown">
          جدیدترین محصولات دیجیتال را با کیفیتی عالی تجربه کنید. انتخاب‌های
          هوشمندانه برای زندگی مدرن، فقط چند قدم با شما فاصله دارند.
        </p>

        <div className="flex items-center gap-3">
          <Link
            href="/store"
            className="rounded-full bg-orange px-8 py-4 text-sm font-bold text-white shadow-lg shadow-orange/20 transition-all duration-300 hover:-translate-y-1 hover:bg-caramel hover:shadow-xl"
          >
            مشاهده محصولات
          </Link>

          <Link
            href="/store"
            className="rounded-full border border-cream-border px-8 py-4 text-sm font-bold text-brown transition-all duration-300 hover:-translate-y-1 hover:bg-cream"
          >
            فروشگاه ما
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative mx-auto h-[420px] w-[85%] overflow-hidden rounded-[2rem]">
        <Image
          src="/images/p1.png"
          alt="محصولات دیجیتال فروشگاه"
          fill
          priority
          sizes="45vw"
          className="object-contain drop-shadow-[0_20px_25px_rgba(80,50,30,0.10)]"
        />
      </div>
    </section>
  );
}

export default HomePage;
