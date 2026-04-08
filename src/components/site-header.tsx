import Link from "next/link";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#programs", label: "Programs" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact Us" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rose-100/90 bg-white/90 backdrop-blur">
      <div className="section-shell flex flex-wrap items-center justify-between gap-3 py-4">
        <Link
          href="/"
          className="text-xl font-semibold tracking-wide text-rose-950 sm:text-2xl"
        >
          Ankita Tyagi
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-rose-800 sm:gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1 transition hover:bg-rose-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
