"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavbarProps {
  locale: string;
}

const navItems = [
  { label: "Work", href: "/projects" },
  { label: "Practice", href: "/services" },
  { label: "Studio", href: "/office" },
  { label: "Innovation", href: "/perspective" },
  { label: "Inquiry", href: "/contact" },
];

export default function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      {/* Logo */}
      <Link
        href={`/${locale}`}
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "24px",
          letterSpacing: "-0.02em",
          textDecoration: "none",
          color: "#FFFFFF",
          pointerEvents: "auto",
        }}
      >
        S—ARCH
      </Link>

      {/* Nav links — top right */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          textAlign: "right",
          pointerEvents: "auto",
        }}
      >
        {navItems.map(({ label, href }) => {
          const fullHref = `/${locale}${href}`;
          const isActive = pathname.startsWith(fullHref);
          return (
            <Link
              key={href}
              href={fullHref}
              style={{
                color: isActive ? "#FFFFFF" : "var(--bg-stone)",
                textDecoration: "none",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                transition: "var(--transition)",
                fontFamily: "var(--font-mono)",
              }}
            >
              {label}
            </Link>
          );
        })}
      </div>

      {/* Language switcher — fixed bottom left */}
      <div
        style={{
          position: "fixed",
          bottom: "40px",
          left: "40px",
          zIndex: 1000,
          pointerEvents: "auto",
        }}
      >
        <LanguageSwitcher currentLocale={locale} />
      </div>
    </nav>
  );
}
