"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const t = useTranslations("hero");
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const matcherRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
    
    tl.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 0.45, y: 0, delay: 0.3 })
      .fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, "-=0.6")
      .fromTo(matcherRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "-=0.5")
      .fromTo(hintRef.current, { opacity: 0 }, { opacity: 1 }, "-=0.4");
  }, []);

  return (
    <section 
      className="hero"
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 var(--container-px)",
        position: "relative",
        zIndex: 2, 
        background: "transparent"
      }}
    >
      <div className="hero-content" style={{ maxWidth: "1200px", width: "100%" }}>
          <div className="hero-title-group" style={{ marginBottom: "6rem" }}>
              <p 
                ref={eyebrowRef}
                className="meta-text" 
                style={{ 
                  color: "var(--text-primary)", 
                  marginBottom: "2rem",
                  letterSpacing: "0.2em" 
                }}
              >
                {t("tagline") || "EST. 1994 | ALGIERS — LONDON — DUBAI"}
              </p>
              <h1 
                ref={titleRef}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(4rem, 8.5vw, 8.5rem)",
                  fontWeight: 700, 
                  lineHeight: 0.9,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.03em"
                }}
              >
                {t("heading1") || "Global Vision."}<br/>
                <span style={{ fontStyle: "italic", fontWeight: 400 }}>
                  {t("heading2") || "Algerian Soul."}
                </span>
              </h1>
          </div>
          
          <div className="hero-bottom-grid" style={{ display: "flex", gap: "5rem", alignItems: "flex-end" }}>
              {/* Project Personalizer Card */}
              <div 
                ref={matcherRef}
                className="project-matcher" 
                style={{
                  background: "var(--bg-card)",
                  color: "#2A2723",
                  padding: "2.5rem",
                  width: "350px",
                  height: "250px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
                  position: "relative",
                  animation: "heroFloat 8s ease-in-out infinite"
                }}
              >
                  <div>
                    <p className="meta-text" style={{ fontSize: "10px", marginBottom: "1.2rem", fontWeight: 600 }}>PROJECT PERSONALIZER</p>
                    <p style={{ fontSize: "14px", lineHeight: "1.5", opacity: 0.9, fontWeight: 500 }}>
                      AI-driven portfolio matching based on your sector and sustainability goals.
                    </p>
                  </div>
                  <a href="#" className="meta-text" style={{ 
                    textDecoration: "none", 
                    color: "inherit", 
                    borderBottom: "1px solid rgba(0,0,0,0.2)",
                    paddingBottom: "4px",
                    width: "fit-content",
                    fontSize: "10px",
                    fontWeight: 700
                  }}>
                    BEGIN DISCOVERY —
                  </a>
              </div>

              {/* Secondary Info */}
              <div ref={hintRef} style={{ maxWidth: "280px", paddingBottom: "1rem" }}>
                  <p className="meta-text" style={{ opacity: 0.4, marginBottom: "1rem", fontSize: "9px" }}>VOICE PROMPT HINT</p>
                  <p style={{ fontSize: "13px", opacity: 0.7, lineHeight: "1.6", fontStyle: "italic" }}>
                    {t("voiceExample") || "\"Show me net-zero hospitality projects in Mediterranean climates.\""}
                  </p>
              </div>
          </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes heroFloat {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(0.2deg); }
        }
      `}} />
    </section>
  );
}
