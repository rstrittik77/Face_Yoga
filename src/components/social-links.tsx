import { socialLinks } from "@/lib/social-links";

const iconByLabel: Record<string, string> = {
  Instagram: "IG",
  Facebook: "FB",
  WhatsApp: "WA",
  YouTube: "YT",
  LinkedIn: "IN",
  Pinterest: "PT",
  X: "X",
};

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className || ""}`}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-rose-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-rose-900 shadow-[0_4px_14px_rgba(200,86,121,0.08)] transition hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-[0_8px_20px_rgba(200,86,121,0.16)]"
          aria-label={`Open ${link.label}`}
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-orange-100 text-[10px] font-bold text-rose-800 transition group-hover:from-rose-200 group-hover:to-orange-200">
            {iconByLabel[link.label] || link.label[0]}
          </span>
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
