"use client";

import { useRouter, usePathname } from "next/navigation";

interface LanguageSwitcherProps {
  currentLocale: string;
}

const locales = [
  { code: "en", label: "EN" },
  { code: "ar", label: "AR" },
  { code: "fr", label: "FR" },
];

export default function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (locale: string) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    router.push(segments.join("/"));
  };

  return (
    // Exact match of .lang-switch from Variant source
    <div
      className="lang-switch meta-text"
      style={{ display: "flex", gap: "20px" }}
    >
      {locales.map(({ code, label }) => (
        <span
          key={code}
          onClick={() => switchLocale(code)}
          style={{
            cursor: "pointer",
            opacity: currentLocale === code ? 1 : 0.5,
            borderBottom: currentLocale === code ? "1px solid var(--bg-rust)" : "none",
            fontSize: "10px",
            color: "white",
            letterSpacing: "0.15em",
            paddingBottom: "2px",
            transition: "0.3s",
          }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}
