"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MaterialsRD() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;

    // --- GSAP Reveal ---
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

    // --- Three.js Point Cloud ---
    const container = containerRef.current;
    const w = container.clientWidth;
    const h = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 800; i++) {
      points.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 5
        )
      );
    }
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.PointsMaterial({ 
      color: 0x9B4722, 
      size: 0.015, 
      transparent: true, 
      opacity: 0.7 
    });
    const cloud = new THREE.Points(geo, mat);
    scene.add(cloud);

    camera.position.z = 3.5;

    function anim() {
      requestAnimationFrame(anim);
      cloud.rotation.y += 0.003;
      cloud.rotation.x += 0.001;
      renderer.render(scene, camera);
    }
    const animationId = requestAnimationFrame(anim);

    const handleResize = () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="innovation" className="sheet" style={{ marginBottom: "3rem" }}>
      <p className="meta-text" style={{ opacity: 0.5, letterSpacing: "0.2em" }}>03 // RESEARCH</p>
      <div
        className="innovation-block"
        style={{ display: "flex", gap: "80px", alignItems: "center", marginTop: "24px" }}
      >
        <div style={{ flex: 1.2 }}>
          <h2
            className="heading-serif"
            style={{ fontSize: "52px", marginBottom: "24px", fontWeight: 500 }}
          >
            Materials R&amp;D
          </h2>
          <p style={{ marginBottom: "40px", opacity: 0.8, fontSize: "15px", lineHeight: 1.8, maxWidth: "500px" }}>
            Our Algiers lab focuses on the intersection of vernacular
            earth-building techniques and robotic additive manufacturing, 
            bridging traditional wisdom with future structural integrity.
          </p>
          <a
            href="#"
            className="btn-primary"
          >
            EXPLORE LAB —
          </a>
        </div>
        <div
          ref={containerRef}
          style={{
            flex: 1,
            height: "450px",
            background: "#0E0C0B",
            position: "relative",
            overflow: "hidden",
            boxShadow: "inset 0 0 30px rgba(0,0,0,0.5)"
          }}
        />
      </div>
    </section>
  );
}
