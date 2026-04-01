"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";

export default function HomePage() {
    const tNav = useTranslations("nav");
    const tHero = useTranslations("hero");
    const tSections = useTranslations("sections");
    const tServices = useTranslations("services");
    const tContact = useTranslations("contact");
    const locale = useLocale();
    const pathname = usePathname();
    const router = useRouter();

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const aiContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // --- THREE.JS HERO CANVAS ---
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ 
            canvas, 
            alpha: true, 
            antialias: true 
        });
        renderer.setSize(window.innerWidth, window.innerHeight);

        const geometry = new THREE.IcosahedronGeometry(2, 0);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0xC8BFAF, 
            wireframe: true,
            transparent: true,
            opacity: 0.4
        });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const light = new THREE.DirectionalLight(0xffffff, 1);
        light.position.set(5, 5, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0x404040));

        camera.position.z = 5;

        let animationFrameHero: number;
        function animate() {
            animationFrameHero = requestAnimationFrame(animate);
            mesh.rotation.x += 0.002;
            mesh.rotation.y += 0.002;
            renderer.render(scene, camera);
        }
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        // --- GSAP SCROLL ANIMATIONS ---
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray<HTMLElement>('.sheet').forEach(sheet => {
            gsap.from(sheet, {
                scrollTrigger: {
                    trigger: sheet,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                },
                y: 100,
                opacity: 0,
                duration: 1.5,
                ease: "power4.out"
            });
        });

        // --- INNOVATION VIZ ---
        let animationFrameAi: number;
        let renderer2: THREE.WebGLRenderer;
        
        const container = aiContainerRef.current;
        if (container) {
            const w = container.clientWidth;
            const h = container.clientHeight;
            const scene2 = new THREE.Scene();
            const camera2 = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
            renderer2 = new THREE.WebGLRenderer({ alpha: true });
            renderer2.setSize(w, h);
            container.appendChild(renderer2.domElement);

            const points: THREE.Vector3[] = [];
            for (let i = 0; i < 500; i++) {
                points.push(new THREE.Vector3(
                    (Math.random() - 0.5) * 4,
                    (Math.random() - 0.5) * 4,
                    (Math.random() - 0.5) * 4
                ));
            }
            const geo2 = new THREE.BufferGeometry().setFromPoints(points);
            const mat2 = new THREE.PointsMaterial({ color: 0x9B4722, size: 0.02 });
            const cloud = new THREE.Points(geo2, mat2);
            scene2.add(cloud);
            camera2.position.z = 3;

            function anim2() {
                animationFrameAi = requestAnimationFrame(anim2);
                cloud.rotation.y += 0.005;
                renderer2.render(scene2, camera2);
            }
            anim2();
        }

        // Parallax Interaction
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            gsap.to(mesh.rotation, { y: x * 0.5, x: y * 0.5, duration: 1 });
        };
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameHero);
            cancelAnimationFrame(animationFrameAi);
            renderer.dispose();
            if (renderer2) renderer2.dispose();
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [locale]);

    const handleLocaleSwitch = (target: string) => {
        const segments = pathname.split("/");
        segments[1] = target;
        router.push(segments.join("/"));
    };

    return (
        <div>
            <nav className="variant-nav">
                <Link href={`/${locale}`} className="logo">S—ARCH</Link>
                <div className="nav-links">
                    <a href="#projects">{tNav("work")}</a>
                    <a href="#services">{tNav("practice")}</a>
                    <a href="#studio">{tNav("studio")}</a>
                    <a href="#innovation">{tNav("innovation")}</a>
                    <a href="#contact">{tNav("inquiry")}</a>
                </div>
            </nav>

            <div className="lang-switch meta-text">
                <span className={locale === "en" ? "active" : ""} onClick={() => handleLocaleSwitch("en")}>EN</span>
                <span className={locale === "ar" ? "active" : ""} onClick={() => handleLocaleSwitch("ar")}>AR</span>
                <span className={locale === "fr" ? "active" : ""} onClick={() => handleLocaleSwitch("fr")}>FR</span>
            </div>

            <canvas id="hero-canvas" ref={canvasRef}></canvas>

            <section className="hero">
                <div className="hero-title">
                    <p className="meta-text" style={{ color: "var(--accent)", marginBottom: "2rem" }}>{tHero("tagline")}</p>
                    <h1 style={{ fontWeight: 300 }}>{tHero("heading1")}<br /><span className="heading-serif">{tHero("heading2")}</span></h1>
                    <div className="hero-sub" style={{ display: "flex", gap: "40px", alignItems: "flex-end", marginTop: "40px" }}>
                        <div className="project-matcher">
                            <p className="meta-text" style={{ marginBottom: "15px" }}>{tHero("personalizer")}</p>
                            <p style={{ fontSize: "14px", marginBottom: "20px", fontWeight: 400 }}>{tHero("personalizerDesc")}</p>
                            <a href="#" className="meta-text" style={{ textDecoration: "underline", color: "inherit", fontWeight: 600 }}>{tHero("beginDiscovery")}</a>
                        </div>
                        <div style={{ maxWidth: "300px", paddingBottom: "10px" }}>
                            <p className="meta-text" style={{ opacity: 0.6, marginBottom: "10px" }}>{tHero("voiceHint")}</p>
                            <p style={{ fontSize: "12px", opacity: 0.8, fontStyle: "italic" }}>{tHero("voiceExample")}</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="sheet-container">
                <section id="projects" className="sheet">
                    <div className="stamp meta-text">{tSections("certifiedSustainable")}</div>
                    <p className="meta-text">{tSections("portfolioTag")}</p>
                    <h2 className="heading-serif" style={{ fontSize: "48px", margin: "20px 0" }}>{tSections("selectedWorks")}</h2>
                    <div className="project-grid">
                        <div className="project-card">
                            <Image 
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
                                alt="Zénith Tower" 
                                fill 
                                style={{ objectFit: "cover" }}
                                className="grayscale hover:grayscale-0 transition-grayscale duration-600"
                            />
                            <div className="project-info">
                                <p className="meta-text">Oran, Algeria</p>
                                <p>Zénith Tower</p>
                            </div>
                        </div>
                        <div className="project-card">
                            <Image 
                                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&q=80&w=1200" 
                                alt="Al-Noor Cultural Center" 
                                fill
                                style={{ objectFit: "cover" }}
                                className="grayscale"
                            />
                            <div className="project-info">
                                <p className="meta-text">Doha, Qatar</p>
                                <p>Al-Noor Cultural Center</p>
                            </div>
                        </div>
                        <div className="project-card">
                            <Image 
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                                alt="Tech-Hub HQ" 
                                fill
                                style={{ objectFit: "cover" }}
                                className="grayscale"
                            />
                            <div className="project-info">
                                <p className="meta-text">London, UK</p>
                                <p>Tech-Hub HQ</p>
                            </div>
                        </div>
                        <div className="project-card">
                            <Image 
                                src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1000" 
                                alt="El-Chifa Medical Complex" 
                                fill
                                style={{ objectFit: "cover" }}
                                className="grayscale"
                            />
                            <div className="project-info">
                                <p className="meta-text" style={{ opacity: 0.8 }}>Algiers, DZ</p>
                                <p>El-Chifa Medical Complex</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="services" className="sheet dark">
                    <p className="meta-text">{tSections("practiceTag")}</p>
                    <h2 className="heading-serif" style={{ fontSize: "48px", margin: "20px 0" }}>{tSections("integratedExcellence")}</h2>
                    <div className="services-list" style={{ marginTop: "40px" }}>
                        <div className="service-category">
                            <h3>{tSections("archDesign")}</h3>
                            <div className="service-item"><span>{tServices("conceptualDesign")}</span><span className="meta-text">ARCH-01</span></div>
                            <div className="service-item"><span>{tServices("highRise")}</span><span className="meta-text">ARCH-02</span></div>
                            <div className="service-item"><span>{tServices("culturalCivic")}</span><span className="meta-text">ARCH-03</span></div>
                            <div className="service-item"><span>{tServices("netZero")}</span><span className="meta-text">ARCH-04</span></div>
                        </div>
                        <div className="service-category">
                            <h3>{tSections("engTech")}</h3>
                            <div className="service-item"><span>{tServices("parametricModeling")}</span><span className="meta-text">ENG-01</span></div>
                            <div className="service-item"><span>{tServices("mepLighting")}</span><span className="meta-text">ENG-02</span></div>
                            <div className="service-item"><span>{tServices("generativeAI")}</span><span className="meta-text">ENG-03</span></div>
                            <div className="service-item"><span>{tServices("bimVR")}</span><span className="meta-text">ENG-04</span></div>
                        </div>
                    </div>
                </section>

                <section id="innovation" className="sheet">
                    <p className="meta-text">{tSections("innovationTag")}</p>
                    <div className="innovation-block" style={{ marginTop: "30px" }}>
                        <div style={{ flex: 1.2 }}>
                            <h2 className="heading-serif" style={{ fontSize: "48px", marginBottom: "20px" }}>{tSections("materialsRD")}</h2>
                            <p style={{ marginBottom: "40px", opacity: 0.8, fontSize: "15px", lineHeight: 1.8 }}>{tSections("materialsDesc")}</p>
                            <a href="#" className="btn-outline" style={{ color: "var(--text-dark)", borderColor: "var(--text-dark)", fontSize: "11px" }}>{tSections("exploreLab")}</a>
                        </div>
                        <div className="ai-viz" id="ai-container" ref={aiContainerRef} style={{ flex: 1, height: "450px" }}></div>
                    </div>
                </section>

                <section id="contact" className="project-starter" style={{ padding: "100px var(--container-px)" }}>
                    <div>
                        <p className="meta-text" style={{ marginBottom: "20px" }}>{tSections("inquiryTag")}</p>
                        <h2 className="heading-serif" style={{ fontSize: "64px", lineHeight: 1.1 }}>{tSections("startDialogue")}<br />{tSections("dialogue")}</h2>
                        <p style={{ marginTop: "40px", opacity: 0.9, maxWidth: "400px", fontSize: "15px", lineHeight: 1.7 }}>{tSections("inquiryDesc")}</p>
                    </div>
                    <form onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder={tContact("fullName")} className="variant-input" />
                        <input type="email" placeholder={tContact("email")} className="variant-input" />
                        <select className="variant-select" defaultValue="">
                            <option value="" disabled>{tHero("personalizer")}</option>
                            <option>High-rise</option>
                            <option>Cultural</option>
                            <option>Healthcare</option>
                            <option>Mixed Use</option>
                        </select>
                        <textarea rows={4} placeholder={tContact("projectBrief")} className="variant-textarea"></textarea>
                        <button type="submit" className="btn-outline" style={{ border: "none", background: "white", color: "var(--accent)", cursor: "pointer", fontWeight: 700, fontSize: "11px" }}>{tContact("submit")}</button>
                    </form>
                </section>
            </div>

            <footer className="variant-footer" style={{ padding: "100px var(--container-px)" }}>
                <div>
                    <p className="logo" style={{ marginBottom: "20px" }}>S—ARCH</p>
                    <p className="meta-text" style={{ opacity: 0.7, lineHeight: 1.8 }}>
                        Global Headquarters<br />
                        12 Rue Didouche Mourad<br />
                        Algiers, Algeria
                    </p>
                </div>
                <div>
                    <p className="meta-text" style={{ marginBottom: "20px", color: "var(--accent)" }}>OFFICES</p>
                    <p className="meta-text" style={{ opacity: 0.7, lineHeight: 2 }}>
                        London, UK<br />
                        Dubai, UAE<br />
                        New York, USA<br />
                        Paris, FR
                    </p>
                </div>
                <div>
                    <p className="meta-text" style={{ marginBottom: "20px", color: "var(--accent)" }}>DIGITAL</p>
                    <p className="meta-text" style={{ opacity: 0.7, lineHeight: 2 }}>
                        Instagram<br />
                        LinkedIn<br />
                        ArchDaily<br />
                        Behance
                    </p>
                </div>
                <div style={{ textAlign: "right" }}>
                    <p className="meta-text" style={{ opacity: 0.5 }}>© 2026 S-ARCH STUDIO</p>
                    <p className="meta-text" style={{ marginTop: "10px", opacity: 0.3 }}>Crafted by Digital Artisans</p>
                </div>
            </footer>
        </div>
    );
}
