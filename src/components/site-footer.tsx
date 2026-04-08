import Link from "next/link";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-rose-200 bg-white py-8 sm:py-10">
      <div className="section-shell grid gap-6 text-sm text-rose-800 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="space-y-3">
          <p>© {currentYear} Ankita Tyagi Face Yoga. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:rstrittik93@gmail.com"
              className="transition hover:text-rose-950"
            >
              rstrittik93@gmail.com
            </a>
            <Link href="/contact" className="transition hover:text-rose-950">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Follow Ankita
          </p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
