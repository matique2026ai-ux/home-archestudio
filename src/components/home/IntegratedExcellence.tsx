"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = {
  architecture: [
    { name: "Conceptual Design", code: "ARCH-01" },
    { name: "High-rise Specialist", code: "ARCH-02" },
    { name: "Cultural & Civic", code: "ARCH-03" },
    { name: "Net-Zero Strategy", code: "ARCH-04" },
  ],
  engineering: [
    { name: "Parametric Modeling", code: "ENG-01" },
    { name: "MEP & Lighting", code: "ENG-02" },
    { name: "Generative AI Design", code: "ENG-03" },
    { name: "BIM/VR/AR Simulation", code: "ENG-04" },
  ],
};

export default function IntegratedExcellence() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 30,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  }, []);

  return (
    <section ref={sectionRef} id="services" className="sheet dark" style={{ marginBottom: "3rem" }}>
      <p className="meta-text" style={{ opacity: 0.5, letterSpacing: "0.2em" }}>02 // CAPABILITIES</p>
      <h2 className="heading-serif" style={{ fontSize: "52px", margin: "24px 0", fontWeight: 500 }}>
        Integrated Excellence
      </h2>
      <div
        className="services-list"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "80px", // Exact Variant Spacing
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "48px",
          marginTop: "20px"
        }}
      >
        <div className="service-category">
          <h3 className="heading-serif" style={{ fontSize: "26px", marginBottom: "32px" }}>
            Architecture &amp; Design
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {services.architecture.map((s) => (
              <div
                key={s.code}
                className="service-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  fontSize: "14px",
                  transition: "border-color 0.4s ease"
                }}
              >
                <span style={{ opacity: 0.9 }}>{s.name}</span>
                <span className="meta-text" style={{ opacity: 0.25, fontSize: "9px" }}>{s.code}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="service-category">
          <h3 className="heading-serif" style={{ fontSize: "26px", marginBottom: "32px" }}>
            Engineering &amp; Tech
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {services.engineering.map((s) => (
              <div
                key={s.code}
                className="service-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  fontSize: "14px",
                  transition: "border-color 0.4s ease"
                }}
              >
                <span style={{ opacity: 0.9 }}>{s.name}</span>
                <span className="meta-text" style={{ opacity: 0.25, fontSize: "9px" }}>{s.code}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .service-row:hover { border-bottom-color: rgba(255,255,255,0.15) !important; }
      `}} />
    </section>
  );
}
