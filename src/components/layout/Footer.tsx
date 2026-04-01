"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer
      style={{
        backgroundColor: "transparent",
        paddingBottom: "5rem",
        position: "relative",
        zIndex: 2
      }}
    >
      {/* Spacer where the global ThreeBackground (mesh2) shows through */}
      <div style={{ height: "260px" }} />
      <hr 
        style={{ 
          border: "none", 
          borderTop: "1px solid rgba(255,255,255,0.05)", 
          maxWidth: "1200px", 
          margin: "0 auto 52px" 
        }} 
      />

      <div className="container-main" style={{ position: "relative", zIndex: 10 }}>
        
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", 
            gap: "2rem",
            alignItems: "flex-end"
          }}
        >
          {/* Col 1: Logo & HQ */}
          <div>
            <h2 
              style={{ 
                fontFamily: "var(--font-serif)", 
                fontSize: "2rem", 
                fontWeight: 300, 
                color: "var(--text-primary)", 
                marginBottom: "3rem",
                letterSpacing: "0.05em"
              }}
            >
              S—ARCH
            </h2>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", lineHeight: "1.8", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              <p>GLOBAL HEADQUARTERS</p>
              <p>12 RUE DIDOUCHE MOURAD</p>
              <p>ALGIERS, ALGERIA</p>
            </div>
          </div>

          {/* Col 2: Offices */}
          <div style={{ paddingBottom: "0.5rem" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", color: "#c25e3b", letterSpacing: "0.2em", marginBottom: "1.5rem", fontWeight: 600 }}>
              OFFICES
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              <span>LONDON, UK</span>
              <span>DUBAI, UAE</span>
              <span>NEW YORK, USA</span>
              <span>PARIS, FR</span>
            </div>
          </div>

          {/* Col 3: Digital */}
          <div style={{ paddingBottom: "0.5rem" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", color: "#c25e3b", letterSpacing: "0.2em", marginBottom: "1.5rem", fontWeight: 600 }}>
              DIGITAL
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>INSTAGRAM</a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>LINKEDIN</a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>ARCHDAILY</a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>BEHANCE</a>
            </div>
          </div>

          {/* Col 4: Copyright */}
          <div style={{ textAlign: "right", paddingBottom: "0.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              <p>© 2026 S-ARCH STUDIO</p>
              <p style={{ color: "rgba(255,255,255,0.5)" }}>CRAFTED BY DIGITAL ARTISANS</p>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
