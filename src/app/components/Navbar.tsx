import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <div className="group relative flex items-center gap-12 rounded-2xl bg-white/60 px-10 py-4 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5 transition-all duration-300 hover:bg-white/70">

        {/* Soft glow on hover */}
        <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-0 blur-2xl transition group-hover:opacity-100 bg-linear-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20" />

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-base font-semibold text-slate-900 whitespace-nowrap"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-md">
            F
          </span>
          Flo Softwares
        </Link>

        {/* Divider */}
        <div className="h-7 w-px bg-slate-300/60" />

        {/* Navigation */}
        <div className="flex items-center gap-6">
          {["Technology", "Solutions", "Company", "Insights"].map((item) => (
            <Link
              key={item}
              href="#"
              className="relative text-sm font-medium text-slate-700 transition hover:text-slate-900"
            >
              {item}

              {/* underline animation */}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-linear-to-r from-blue-600 to-indigo-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="h-7 w-px bg-slate-300/60" />

        {/* CTA */}
        <Link
          href="#"
          className="rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:shadow-xl hover:brightness-110"
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
}
