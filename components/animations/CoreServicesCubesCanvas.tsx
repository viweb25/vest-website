'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CoreServicesCubesCanvasProps {
  sectionRef: React.RefObject<HTMLDivElement | null>;
  introRef: React.RefObject<HTMLDivElement | null>;
}

interface CubeEntry {
  mesh: THREE.Mesh;
  swarmPos: THREE.Vector3;
  expandPos: THREE.Vector3;
  finalPos: THREE.Vector3;
  rotSpeed: THREE.Vector3;
}

function createGlowTexture(hexColor: string, isOrange = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
    if (isOrange) {
      grad.addColorStop(0, 'rgba(255, 85, 0, 0.85)');
      grad.addColorStop(0.5, 'rgba(255, 85, 0, 0.35)');
      grad.addColorStop(1, 'rgba(255, 85, 0, 0)');
    } else {
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.5, hexColor);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * 2-Scroll-Step 3D Rubik's-Cube matrix behind the Core Services intro screen.
 * Transitions from a wide scattered swarm -> expanded formation -> tight 3x3x3
 * isometric cube matrix with mouse parallax in Deep Navy (#002255), Orange (#FF5500), and White.
 */
export default function CoreServicesCubesCanvas({
  sectionRef,
  introRef,
}: CoreServicesCubesCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();

    const getSize = () => ({
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    });

    const initialSize = getSize();
    const initialAspect = initialSize.width / Math.max(1, initialSize.height);
    let isMobileViewport = initialSize.width < 768;

    const camera = new THREE.PerspectiveCamera(45, initialAspect, 0.1, 1000);
    const getTargetCameraZ = (width: number, height: number) => {
      if (width >= 768) return 12;
      const aspect = width / Math.max(1, height);
      return Math.min(22, Math.max(15.5, 11.5 / Math.max(0.45, aspect)));
    };
    camera.position.set(0, 0, getTargetCameraZ(initialSize.width, initialSize.height));

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialSize.width, initialSize.height, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Base Ambient & Accent Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const rimOrangeLight = new THREE.DirectionalLight(0xff4500, 0.9);
    rimOrangeLight.position.set(-10, 6, -8);
    scene.add(rimOrangeLight);

    const navyPoint = new THREE.PointLight(0x002255, 2.2, 35);
    navyPoint.position.set(-6, -4, 8);
    scene.add(navyPoint);

    const innerGlowPoint = new THREE.PointLight(0xffffff, 1.8, 20);
    innerGlowPoint.position.set(0, 0, 2);
    scene.add(innerGlowPoint);

    // Luminous translucent materials strictly in #002255, #FF5500, and #FFFFFF
    const cubeMaterials = [
      new THREE.MeshPhysicalMaterial({
        color: 0x002255,
        emissive: 0x002255,
        emissiveIntensity: 0.45,
        roughness: 0.15,
        metalness: 0.1,
        transparent: true,
        opacity: 0.88,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xff5500,
        emissive: 0xe64a00,
        emissiveIntensity: 0.4,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.4,
        roughness: 0.12,
        metalness: 0.05,
        transparent: true,
        opacity: 0.82,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    ];

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x002255,
      transparent: true,
      opacity: 0.35,
    });

    const glowTextures = [
      createGlowTexture('#002255', false),
      createGlowTexture('#FF5500', true),
      createGlowTexture('#FFFFFF', false),
    ];

    const glowSprites = [
      new THREE.SpriteMaterial({
        map: glowTextures[0],
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
      new THREE.SpriteMaterial({
        map: glowTextures[1],
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      }),
      new THREE.SpriteMaterial({
        map: glowTextures[2],
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    ];

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    const cubes: CubeEntry[] = [];
    const cubeSize = 1.05;
    const spacing = 1.12;
    const baseGeometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
    const edgesGeometry = new THREE.EdgesGeometry(baseGeometry);

    let idx = 0;
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const colorIndex = (Math.abs(x) + Math.abs(y) + Math.abs(z) + idx) % 3;
          const mat = cubeMaterials[colorIndex];
          const mesh = new THREE.Mesh(baseGeometry, mat);

          const edges = new THREE.LineSegments(edgesGeometry, edgeMaterial);
          mesh.add(edges);

          const sprite = new THREE.Sprite(glowSprites[colorIndex]);
          sprite.scale.set(2.4, 2.4, 1);
          mesh.add(sprite);

          const swarmPos = new THREE.Vector3(
            (Math.random() - 0.5) * 26,
            (Math.random() - 0.5) * 16,
            (Math.random() - 0.5) * 20 - 4
          );

          const expandPos = new THREE.Vector3(x * 2.8, y * 2.8, z * 2.8);
          const finalPos = new THREE.Vector3(x * spacing, y * spacing, z * spacing);

          mesh.position.copy(prefersReducedMotion ? finalPos : swarmPos);
          clusterGroup.add(mesh);

          cubes.push({
            mesh,
            swarmPos,
            expandPos,
            finalPos,
            rotSpeed: new THREE.Vector3(
              (Math.random() - 0.5) * 0.015,
              (Math.random() - 0.5) * 0.015,
              (Math.random() - 0.5) * 0.015
            ),
          });
          idx++;
        }
      }
    }

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      mouse.targetY = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let targetScroll = prefersReducedMotion ? 2 : 0;
    let currentScroll = prefersReducedMotion ? 2 : 0;

    const updateTargetFromScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = Math.max(1, window.innerHeight);
      // Map section entry -> centered pinned Core Services intro into 0..2 scroll stages
      const startY = vh * 0.85;
      const endY = -vh * 0.05;
      const ratio = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
      targetScroll = prefersReducedMotion ? 2 : ratio * 2;
    };

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    updateTargetFromScroll();

    const onResize = () => {
      const { width, height } = getSize();
      isMobileViewport = width < 768;
      camera.aspect = width / Math.max(1, height);
      camera.position.z = getTargetCameraZ(width, height);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    let rafId = 0;
    const isoRotX = Math.PI / 6;
    const isoRotY = Math.PI / 4;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);

      const section = sectionRef.current;
      const introEl = introRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        if (rect.top > vh * 1.15 || rect.bottom < -vh * 0.25) {
          return;
        }
      }

      if (introEl) {
        const introOpacity = parseFloat(window.getComputedStyle(introEl).opacity || '1');
        container.style.opacity = String(introOpacity * 0.72);
        if (introOpacity <= 0.01) {
          return;
        }
      }

      const time = now * 0.001;

      if (!prefersReducedMotion) {
        currentScroll += (targetScroll - currentScroll) * 0.08;
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;
      }

      if (currentScroll <= 1) {
        const t = easeInOutCubic(Math.max(0, Math.min(1, currentScroll)));
        cubes.forEach((c, i) => {
          c.mesh.position.lerpVectors(c.swarmPos, c.expandPos, t);
          if (!prefersReducedMotion) {
            c.mesh.position.y += Math.sin(time * 0.9 + i) * 0.08 * (1 - t * 0.4);
            c.mesh.rotation.x += c.rotSpeed.x * (1.5 - t * 0.5);
            c.mesh.rotation.y += c.rotSpeed.y * (1.5 - t * 0.5);
          }
        });
        clusterGroup.rotation.y = time * 0.18 + t * 0.4;
        clusterGroup.rotation.x = Math.sin(time * 0.25) * 0.15 + t * 0.15;
      } else {
        const t = easeInOutCubic(Math.max(0, Math.min(1, currentScroll - 1)));
        cubes.forEach((c) => {
          c.mesh.position.lerpVectors(c.expandPos, c.finalPos, t);
          c.mesh.rotation.x += (0 - c.mesh.rotation.x) * (0.06 + t * 0.12);
          c.mesh.rotation.y += (0 - c.mesh.rotation.y) * (0.06 + t * 0.12);
          c.mesh.rotation.z += (0 - c.mesh.rotation.z) * (0.06 + t * 0.12);
        });

        const parallaxWeight = isMobileViewport ? 0 : t;
        const targetRotY = isoRotY + mouse.x * 0.35 * parallaxWeight;
        const targetRotX = isoRotX - mouse.y * 0.25 * parallaxWeight;
        clusterGroup.rotation.y += (targetRotY - clusterGroup.rotation.y) * 0.07;
        clusterGroup.rotation.x += (targetRotX - clusterGroup.rotation.x) * 0.07;
      }

      if (isMobileViewport) {
        camera.position.x = 0;
        camera.position.y = 0;
      } else {
        const camParallax = Math.max(0, currentScroll - 1);
        camera.position.x += (mouse.x * 0.45 * camParallax - camera.position.x) * 0.04;
        camera.position.y += (mouse.y * 0.3 * camParallax - camera.position.y) * 0.04;
      }
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();

      baseGeometry.dispose();
      edgesGeometry.dispose();
      edgeMaterial.dispose();
      cubeMaterials.forEach((m) => m.dispose());
      glowSprites.forEach((m) => m.dispose());
      glowTextures.forEach((tex) => tex.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [sectionRef, introRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
