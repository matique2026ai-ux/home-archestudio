"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PerspectiveTeaser() {
  const { locale } = useParams();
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

  const articles = [
    {
      title: "The Vernacular Future: Earth Building in Modern Megacities",
      category: "MATERIALS LOG",
      date: "OCT 2026",
      image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=800&q=80",
    },
    {
      title: "Generative AI in High-Rise Parametric Optimization",
      category: "ENGINEERING",
      date: "SEP 2026",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    }
  ];

  return (
    <section ref={sectionRef} className="sheet dark" style={{ marginBottom: "3rem" }}>
      <p className="meta-text" style={{ opacity: 0.5, letterSpacing: "0.2em" }}>04 // PERSPECTIVE</p>
      
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginTop: "24px",
          marginBottom: "48px"
        }}
      >
        <h2
          className="heading-serif"
          style={{
            fontSize: "52px",
            fontWeight: 500,
            lineHeight: 1.0,
          }}
        >
          Studio Discourse
        </h2>
        <Link 
          href={`/${locale}/perspective`} 
          className="meta-text"
          style={{ 
            fontSize: "10px", 
            letterSpacing: "0.15em", 
            textDecoration: "none", 
            color: "inherit",
            borderBottom: "1px solid rgba(255,255,255,0.2)",
            paddingBottom: "4px"
          }}
        >
          VIEW ALL PROCEEDINGS —
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "60px" }}>
        {articles.map((article, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "16/10", overflow: "hidden", background: "#000" }}>
              <Image
                src={article.image}
                alt={article.title}
                fill
                style={{ objectFit: "cover", filter: "grayscale(100%)", transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)" }}
              />
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                <span className="meta-text" style={{ fontSize: "9px", opacity: 0.4 }}>{article.category}</span>
                <span className="meta-text" style={{ fontSize: "9px", opacity: 0.4 }}>{article.date}</span>
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: 1.4, fontWeight: 400, opacity: 0.9 }}>
                {article.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .sheet.dark a:hover { opacity: 0.7; }
        .sheet.dark img:hover { filter: grayscale(0) !important; transform: scale(1.05); }
      `}} />
    </section>
  );
}
