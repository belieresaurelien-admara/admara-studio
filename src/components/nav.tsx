import Link from "next/link";
import clsx from "clsx";

const navItems = [
  { label: "Manifesto", href: "/manifesto" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Photographers", href: "/photographers" },
  { label: "Models", href: "/models" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Contact", href: "/contact" },
];

export function Nav({ className = "" }: { className?: string }) {
  return (
    <nav className={clsx("flex items-center gap-8", className)}>
      <Link href="/" className="font-display text-2xl font-light italic">
        ADMARA
      </Link>
      <ul className="flex items-center gap-6 ml-auto">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="font-caption text-xs tracking-widest hover:text-admara-champagne transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
