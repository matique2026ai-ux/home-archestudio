"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const typologies = ["Residential", "Commercial", "Healthcare", "Cultural", "Hospitality"];
const sizes = ["Small", "Medium", "Large", "Mega"];
const sustainabilities = ["Standard", "LEED", "Net-Zero", "BREEAM"];

export default function ProjectPersonalizer() {
  const t = useTranslations("hero");
  const router = useRouter();
  const pathname = usePathname();
  const [typology, setTypology] = useState("");
  const [size, setSize] = useState("");
  const [sustainability, setSustainability] = useState("");

  const handleDiscover = () => {
    const locale = pathname.split("/")[1] || "en";
    const params = new URLSearchParams();
    if (typology) params.set("typology", typology);
    if (size) params.set("size", size);
    if (sustainability) params.set("sustainability", sustainability);
    router.push(`/${locale}/projects?${params.toString()}`);
  };

  const selectStyle = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid rgba(26,26,26,0.2)",
    padding: "0.5rem 0",
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    letterSpacing: "0.08em",
    color: "var(--text-dark)",
    outline: "none",
    cursor: "pointer",
    appearance: "none" as const,
    WebkitAppearance: "none" as const,
  };

  return (
    <div
      style={{
        background: "var(--bg-card)",
        padding: "2.5rem 2.5rem",
        maxWidth: "320px",
        width: "100%",
      }}
    >
      <p className="label-tag" style={{ color: "var(--text-on-secondary)", marginBottom: "1.2rem", letterSpacing: "0.2em", fontSize: "0.65rem", fontWeight: 500 }}>
        {t("personalizer")}
      </p>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.8rem",
          color: "#4a4a4a",
          lineHeight: 1.6,
          marginBottom: "2.5rem",
        }}
      >
        {t("personalizerDesc")}
      </p>

      <button
        onClick={handleDiscover}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.65rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--text-dark)",
          background: "transparent",
          border: "none",
          borderBottom: "1px solid var(--text-dark)",
          padding: "0 0 0.15rem 0",
          cursor: "pointer",
          display: "inline-block",
          fontWeight: 500,
          transition: "opacity 0.2s",
        }}
      >
        {t("beginDiscovery")}
      </button>
    </div>
  );
}
