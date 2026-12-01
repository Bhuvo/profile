import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Interactive 3D software architecture node lattice rendered with Three.js on capable viewports.
 * Falls back gracefully on mobile / reduced-motion environments.
 */
export const EngineeringCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.2;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer architectural wireframe polyhedron
    const shellGeom = new THREE.IcosahedronGeometry(2.35, 1);
    const shellWire = new THREE.WireframeGeometry(shellGeom);
    const shellMat = new THREE.LineBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.25
    });
    const shellLines = new THREE.LineSegments(shellWire, shellMat);
    group.add(shellLines);

    // Inner core octahedron
    const innerGeom = new THREE.OctahedronGeometry(1.35, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeom);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.4
    });
    const innerLines = new THREE.LineSegments(innerWire, innerMat);
    group.add(innerLines);

    // Orbital ring
    const ringGeom = new THREE.TorusGeometry(2.85, 0.014, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.35
    });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.rotation.x = Math.PI / 2.7;
    ring.rotation.y = Math.PI / 6;
    group.add(ring);

    // Architectural vertices
    const nodePositions = shellGeom.attributes.position;
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', nodePositions);
    const particleMat = new THREE.PointsMaterial({
      color: 0x06b6d4,
      size: 0.08,
      transparent: true,
      opacity: 0.85
    });
    const vertices = new THREE.Points(particleGeo, particleMat);
    group.add(vertices);

    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      shellLines.rotation.y += 0.0022;
      shellLines.rotation.x += 0.001;
      innerLines.rotation.y -= 0.0035;
      ring.rotation.z += 0.0018;

      group.rotation.y += (pointerX - group.rotation.y) * 0.04;
      group.rotation.x += (pointerY - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      shellGeom.dispose();
      shellWire.dispose();
      shellMat.dispose();
      innerGeom.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hidden md:block absolute inset-0 pointer-events-none opacity-80"
    />
  );
};
