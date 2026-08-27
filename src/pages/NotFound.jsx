import { Link } from "react-router-dom";
import { HiOutlineArrowLeft } from "react-icons/hi";

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-white">
      
      {/* 🔵 Background Orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-600/30 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-purple-600/30 blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full bg-cyan-500/20 blur-[120px]" />
      </div>

      {/* 🌫 Noise / Grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div
          className="
            w-full max-w-md
            rounded-3xl
            border border-white/10
            bg-white/5 backdrop-blur-2xl
            shadow-2xl shadow-black/50
            p-8 sm:p-10
            flex flex-col items-center text-center gap-6
          "
        >
          {/* 404 */}
          <h1
            className="
              text-7xl sm:text-8xl font-extrabold
              bg-gradient-to-r
              from-cyan-400 via-blue-500 to-purple-500
              bg-clip-text text-transparent
            "
          >
            404
          </h1>

          {/* Text */}
          <p className="text-xl font-semibold">
            صفحه مورد نظر پیدا نشد
          </p>

          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            ممکن است لینک اشتباه باشد یا این صفحه دیگر وجود نداشته باشد.
            لطفاً به صفحه اصلی بازگردید.
          </p>

          {/* CTA */}
          <Link
            to="/"
            className="
              group
              mt-4
              inline-flex items-center gap-2
              rounded-xl
              border border-white/15
              bg-white/10
              px-6 py-3
              text-sm sm:text-base font-medium
              backdrop-blur-md
              transition-all duration-300
              hover:bg-white/20 hover:-translate-y-0.5
              active:scale-95
            "
          >
            <HiOutlineArrowLeft className="transition-transform group-hover:-translate-x-1" />
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
