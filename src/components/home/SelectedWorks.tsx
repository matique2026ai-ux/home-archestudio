"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Project {
  _id: string;
  slug: string;
  title: { en: string; ar: string; fr: string };
  location: { en: string; ar: string; fr: string };
  images: string[];
  type?: string;
  year?: string;
}

interface SelectedWorksProps {
  projects: Project[];
  locale: string;
}

export default function SelectedWorks({ projects, locale }: SelectedWorksProps) {
  const t = useTranslations("sections");
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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

  // Only take first 2 projects to match variant layout
  const displayProjects = projects.slice(0, 4);

  if (!mounted || displayProjects.length < 2) return null;

  const getTitle = (p: Project) => p.title[locale as keyof typeof p.title] ?? p.title.en;

  return (
    <section ref={sectionRef} id="projects" className="sheet" style={{ marginBottom: "3rem" }}>
        <div className="stamp meta-text">CERTIFIED SUSTAINABLE {new Date().getFullYear()}</div>
        <p className="meta-text" style={{ letterSpacing: "0.2em", opacity: 0.5 }}>01 // PORTFOLIO</p>
        <h2 className="heading-serif" style={{ fontSize: "52px", margin: "24px 0", fontWeight: 500 }}>
          {t("selectedWorks") || "Selected Works"}
        </h2>
        
        <div 
          className="project-grid-container" 
          style={{ 
            display: "flex", 
            flexDirection: "column", 
            gap: "20px",
            marginTop: "40px" 
          }}
        >
            {/* Row 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "36.5% 1fr", gap: "20px" }}>
                {displayProjects.slice(0, 2).map((project, index) => (
                    <div 
                      className="project-card" 
                      key={project._id} 
                      style={{ 
                        aspectRatio: index === 0 ? "3/4" : "16/9",
                        background: "#1a1816"
                      }}
                    >
                        <Link href={`/${locale}/projects/${project.slug}`} style={{ display: "block", width: "100%", height: "100%" }}>
                            <Image 
                              src={project.images?.[0] || ""} 
                              alt={getTitle(project)} 
                              fill 
                              style={{ objectFit: "cover", filter: "grayscale(100%)", transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)" }}
                            />
                            <div className="project-info" style={{ padding: "30px", background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}>
                                <p className="meta-text" style={{ fontSize: "9px", marginBottom: "8px", opacity: 0.8 }}>{project.location?.en || "Location"}</p>
                                <p style={{ fontSize: "16px", fontWeight: 500, color: "#fff" }}>{getTitle(project)}</p>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            {/* Row 2 */}
            <div style={{ display: "grid", gridTemplateColumns: "36.5% 1fr", gap: "20px" }}>
                {displayProjects.length > 2 && (
                    <div 
                      className="project-card" 
                      style={{ 
                        aspectRatio: "3/4",
                        background: "#1a1816"
                      }}
                    >
                        <Link href={`/${locale}/projects/${displayProjects[2].slug}`} style={{ display: "block", width: "100%", height: "100%" }}>
                            <Image 
                              src={displayProjects[2].images?.[0] || ""} 
                              alt={getTitle(displayProjects[2])} 
                              fill 
                              style={{ objectFit: "cover", filter: "grayscale(100%)", transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)" }}
                            />
                            <div className="project-info" style={{ padding: "30px", background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}>
                                <p className="meta-text" style={{ fontSize: "9px", marginBottom: "8px", opacity: 0.8 }}>{displayProjects[2].location?.en || "Location"}</p>
                                <p style={{ fontSize: "16px", fontWeight: 500, color: "#fff" }}>{getTitle(displayProjects[2])}</p>
                            </div>
                        </Link>
                    </div>
                )}
                {/* Empty or Third Project Placeholder matching design */}
                <div 
                  className="project-card" 
                  style={{ 
                    aspectRatio: "16/9",
                    background: "rgba(0,0,0,0.03)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px dashed rgba(0,0,0,0.1)"
                  }}
                >
                    <p className="meta-text" style={{ opacity: 0.3 }}>Exploration in progress</p>
                </div>
            </div>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          .project-card:hover img { filter: grayscale(0) !important; transform: scale(1.05); }
        `}} />
    </section>
  );
}
