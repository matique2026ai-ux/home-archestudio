"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    // --- MESH 1: Hero (Right side) - EXACT VARIANT PARITY ---
    // Specifically Icosahedron with 1 detail for clean wireframes
    const geo1 = new THREE.IcosahedronGeometry(1.5, 1);
    const mat1 = new THREE.MeshBasicMaterial({
      color: 0xb8afa4,
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const mesh1 = new THREE.Mesh(geo1, mat1);
    mesh1.position.set(2.4, 0.0, 0); 
    scene.add(mesh1);

    // --- MESH 2: Footer (Center bottom) ---
    const geo2 = new THREE.IcosahedronGeometry(1.8, 1);
    const mat2 = new THREE.MeshBasicMaterial({
      color: 0xb8afa4,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    const mesh2 = new THREE.Mesh(geo2, mat2);
    mesh2.position.set(0, -1.2, 0);
    scene.add(mesh2);

    // --- Interaction Physics - Match Research ---
    let targetX = 0, targetY = 0;
    let curX = 0, curY = 0;
    const LERP_FACTOR = 0.05; // Weighted lag as observed in Variant
    const ROTATION_SPEED = 0.002;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      targetY = (e.clientY / window.innerHeight - 0.5) * 1.0;
    };

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    function animate() {
      requestAnimationFrame(animate);

      // Smooth Lerp
      curX += (targetX - curX) * LERP_FACTOR;
      curY += (targetY - curY) * LERP_FACTOR;

      // Hero Mesh Update
      mesh1.rotation.y += ROTATION_SPEED;
      mesh1.rotation.x += ROTATION_SPEED * 0.5;
      mesh1.position.x = 2.4 + curX * 0.6;
      mesh1.position.y = 0.0 - curY * 0.5;

      // Footer Mesh Update
      mesh2.rotation.x -= ROTATION_SPEED * 0.8;
      mesh2.rotation.y += ROTATION_SPEED;
      mesh2.position.x = 0 + curX * 0.3;
      mesh2.position.y = -1.2 - curY * 0.2;

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geo1.dispose();
      mat1.dispose();
      geo2.dispose();
      mat2.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        zIndex: 1,
        pointerEvents: "none",
        background: "transparent"
      }}
    />
  );
}
