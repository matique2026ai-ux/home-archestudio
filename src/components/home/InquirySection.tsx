"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function InquirySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    brief: "",
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Intersection with backend would happen here
  };

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="sheet rust"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "100px",
        marginBottom: "6rem"
      }}
    >
      {/* Left Column */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <p className="meta-text" style={{ marginBottom: "2rem", opacity: 0.6, letterSpacing: "0.2em" }}>
            05 // INITIATE
          </p>
          <h2
            className="heading-serif"
            style={{ fontSize: "64px", lineHeight: 1.0, fontWeight: 400 }}
          >
            Start a<br />Dialogue.
          </h2>
          <p style={{ marginTop: "40px", opacity: 0.8, maxWidth: "400px", fontSize: "14px", lineHeight: 1.8 }}>
            Connect with our global offices to discuss your vision. Our project
            estimators will provide a baseline timeline and carbon footprint
            projection within 24 hours.
          </p>
        </div>
        
        <div className="meta-text" style={{ fontSize: "10px", opacity: 0.5, marginTop: "4rem" }}>
          S-ARCH STUDIO HQ / ALGIERS / LONDON / DUBAI
        </div>
      </div>

      {/* Right Column — Form */}
      <div style={{ position: "relative" }}>
        {submitted ? (
          <div style={{ height: "100%", display: "flex", alignItems: "center" }}>
            <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "28px", lineHeight: 1.4 }}>
              Thank you.<br/>Our team will reach out within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ marginBottom: "30px" }}>
              <label className="input-label" style={{ color: "rgba(255,255,255,0.5)" }}>FULL NAME</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-underline"
                style={{ backgroundColor: "transparent", borderBottomColor: "rgba(255,255,255,0.2)" }}
              />
            </div>
            
            <div style={{ marginBottom: "30px" }}>
              <label className="input-label" style={{ color: "rgba(255,255,255,0.5)" }}>EMAIL ADDRESS</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-underline"
                style={{ backgroundColor: "transparent", borderBottomColor: "rgba(255,255,255,0.2)" }}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label className="input-label" style={{ color: "rgba(255,255,255,0.5)" }}>PROJECT SECTOR</label>
              <select
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className="input-underline"
                style={{ appearance: "none", backgroundColor: "transparent", borderBottomColor: "rgba(255,255,255,0.2)" }}
              >
                <option value="" disabled></option>
                <option value="cultural" style={{ color: "black", backgroundColor: "white" }}>CULTURAL</option>
                <option value="residential" style={{ color: "black", backgroundColor: "white" }}>RESIDENTIAL</option>
                <option value="commercial" style={{ color: "black", backgroundColor: "white" }}>COMMERCIAL</option>
                <option value="urban" style={{ color: "black", backgroundColor: "white" }}>URBAN PLANNING</option>
              </select>
            </div>

            <div style={{ marginBottom: "40px" }}>
              <label className="input-label" style={{ color: "rgba(255,255,255,0.5)" }}>BRIEF OVERVIEW</label>
              <textarea
                rows={3}
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
                className="input-underline"
                style={{ resize: "none", backgroundColor: "transparent", borderBottomColor: "rgba(255,255,255,0.2)" }}
              />
            </div>

            <button
              type="submit"
              className="btn-ghost"
              style={{
                width: "fit-content",
                background: "white",
                color: "var(--bg-rust)",
                border: "none",
                fontWeight: 600,
                padding: "16px 48px",
                fontSize: "11px"
              }}
            >
              INITIATE DIALOGUE —
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
