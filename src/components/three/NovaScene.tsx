'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { novaScrollState } from '@/lib/motion/scrollState';

interface NovaSceneProps {
  isMobile: boolean;
  lowQuality: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
}

const PANEL_CONFIGS = [
  { angle: 0.4, radius: 2.35, y: 0.65, rot: [0.18, -0.45, 0.12] as [number, number, number], size: [1.12, 0.72, 0.06] as [number, number, number] },
  { angle: 2.0, radius: 2.45, y: -0.35, rot: [-0.14, 0.52, -0.1] as [number, number, number], size: [0.95, 1.18, 0.06] as [number, number, number] },
  { angle: 3.6, radius: 2.25, y: 0.48, rot: [0.12, 0.38, 0.08] as [number, number, number], size: [1.18, 0.76, 0.06] as [number, number, number] },
  { angle: 5.1, radius: 2.4, y: -0.5, rot: [-0.2, -0.35, -0.06] as [number, number, number], size: [1.02, 0.68, 0.06] as [number, number, number] },
];

export default function NovaScene({ isMobile, lowQuality, reducedMotion, onReady }: NovaSceneProps) {
  const { camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreGeomRef = useRef<THREE.IcosahedronGeometry>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const burstRingRef = useRef<THREE.Mesh>(null);
  const diskRef = useRef<THREE.Mesh>(null);
  const panelRefs = useRef<Array<THREE.Group | null>>([]);

  // Store original vertex positions for smooth organic breathing morph
  const basePositions = useMemo(() => {
    const detail = isMobile || lowQuality ? 4 : 6;
    const geom = new THREE.IcosahedronGeometry(1.08, detail);
    return {
      detail,
      positions: new Float32Array(geom.attributes.position.array),
    };
  }, [isMobile, lowQuality]);

  useEffect(() => {
    novaScrollState.webglReady = true;
    onReady?.();
  }, [onReady]);

  const panelsToRender = isMobile ? PANEL_CONFIGS.slice(0, 2) : PANEL_CONFIGS;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const p = novaScrollState.progress; // 0..1
    const mx = reducedMotion ? 0 : novaScrollState.mouseX;
    const my = reducedMotion ? 0 : novaScrollState.mouseY;

    // 1. Position root group smoothly across sections so the 3D sculpture frames content cleanly
    if (rootRef.current) {
      const targetGroupX = isMobile
        ? 0
        : p < 0.16
          ? 2.15 // Hero: cleanly framed on right stage
          : p < 0.36
            ? -2.05 // Services: cleanly framed on left stage
            : p < 0.55
              ? 2.4 // Showreel & Work: ambient right side
              : p < 0.82
                ? -2.35 // Process / Why / Packages: ambient left side
                : 2.1; // Contact CTA: right-side luminous backdrop

      const targetGroupY = isMobile ? -1.35 : 0;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetGroupX, dt * 3.2);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetGroupY, dt * 3.2);
    }

    const targetCamX = mx * (isMobile ? 0.15 : 0.32);
    const targetCamY = my * (isMobile ? 0.12 : 0.22);
    const targetCamZ = isMobile ? 8.8 : p > 0.84 ? 7.2 : p > 0.4 && p < 0.84 ? 8.0 : 6.9;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, dt * 3.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, dt * 3.2);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, dt * 3.2);
    camera.lookAt(0, 0, 0);

    // 2. Organic vertex morphing on the glossy violet Nova Core
    if (coreGeomRef.current && !reducedMotion) {
      const posAttr = coreGeomRef.current.attributes.position;
      const base = basePositions.positions;
      const count = posAttr.count;
      const morphAmp = p > 0.84 ? 0.16 : 0.11;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const bx = base[ix];
        const by = base[ix + 1];
        const bz = base[ix + 2];
        const wave =
          Math.sin(bx * 2.2 + t * 1.15) *
          Math.cos(by * 2.1 + t * 0.95) *
          Math.sin(bz * 2.0 + t * 0.85);
        const scale = 1 + wave * morphAmp;
        posAttr.setXYZ(i, bx * scale, by * scale, bz * scale);
      }
      posAttr.needsUpdate = true;
      coreGeomRef.current.computeVertexNormals();
    }

    // 3. Core rotation & scale per section
    if (coreRef.current) {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(
        coreRef.current.rotation.y,
        t * 0.22 + p * Math.PI * 2 + mx * 0.45,
        dt * 4
      );
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        Math.sin(t * 0.35) * 0.25 + my * 0.35,
        dt * 4
      );
      const targetScale = p > 0.84 ? 1.24 : p > 0.42 && p < 0.78 ? 0.82 : 1.0;
      const s = THREE.MathUtils.lerp(coreRef.current.scale.x, targetScale, dt * 3);
      coreRef.current.scale.setScalar(s);
    }

    // 4. Hero Violet Focal Disk fades smoothly after Hero, returns softly at Contact
    if (diskRef.current) {
      const mat = diskRef.current.material as THREE.MeshStandardMaterial;
      const diskOpacity = p < 0.16 ? 0.95 : p < 0.28 ? Math.max(0.15, 0.95 - (p - 0.16) * 6.5) : p > 0.84 ? 0.45 : 0.12;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, diskOpacity, dt * 4);
      const diskScale = p > 0.84 ? 1.35 : 1.0;
      diskRef.current.scale.setScalar(THREE.MathUtils.lerp(diskRef.current.scale.x, diskScale, dt * 3));
    }

    // 5. Orbiting 3D mockup panels -> rearrange into Services orbit
    if (orbitGroupRef.current) {
      const serviceAngle = -(novaScrollState.activeServiceIndex * (Math.PI / 2));
      const inServices = p >= 0.14 && p <= 0.42;
      const targetRotY = inServices ? serviceAngle : t * 0.16 + p * 2.4;
      orbitGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        orbitGroupRef.current.rotation.y,
        targetRotY,
        dt * 3.5
      );
      orbitGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        orbitGroupRef.current.rotation.z,
        inServices ? 0.08 : 0.18,
        dt * 3
      );
    }

    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const cfg = panelsToRender[idx];
      if (!cfg) return;
      const inServices = p >= 0.14 && p <= 0.42;
      const angle = inServices ? idx * (Math.PI / 2) : cfg.angle;
      const radius = inServices ? 2.55 : p > 0.82 ? 3.2 : cfg.radius;
      const tx = Math.cos(angle) * radius;
      const tz = Math.sin(angle) * radius;
      const ty = inServices ? Math.sin(t * 0.9 + idx) * 0.14 : cfg.y + Math.sin(t * 0.8 + idx * 1.4) * 0.16;

      panel.position.x = THREE.MathUtils.lerp(panel.position.x, tx, dt * 3.5);
      panel.position.y = THREE.MathUtils.lerp(panel.position.y, ty, dt * 3.5);
      panel.position.z = THREE.MathUtils.lerp(panel.position.z, tz, dt * 3.5);

      const isActiveService = inServices && novaScrollState.activeServiceIndex === idx;
      const targetPanelScale = isActiveService ? 1.18 : p > 0.5 && p < 0.82 ? 0.72 : 1.0;
      const nextS = THREE.MathUtils.lerp(panel.scale.x, targetPanelScale, dt * 4);
      panel.scale.setScalar(nextS);
    });

    // 6. Decorative Studio Rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.08 + p * 1.2;
      ring1Ref.current.rotation.x = 1.15 + Math.sin(t * 0.25) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.06 - p * 1.6;
      ring2Ref.current.rotation.y = 0.65 + Math.cos(t * 0.2) * 0.15;
    }

    // 7. Contact Finale Expanding Nova Ring Wave
    if (burstRingRef.current) {
      const mat = burstRingRef.current.material as THREE.MeshBasicMaterial;
      const activeBurst = p > 0.8;
      const pulse = activeBurst ? ((t * 0.55) % 1) : 0;
      const scale = activeBurst ? 1.2 + pulse * 2.8 : 0.8;
      burstRingRef.current.scale.setScalar(scale);
      mat.opacity = activeBurst ? (1 - pulse) * 0.45 : 0;
    }
  });

  return (
    <>
      {/* Soft Light-Theme Studio Lighting */}
      <ambientLight intensity={1.15} color="#F7F6FB" />
      <directionalLight position={[5, 7, 5]} intensity={1.65} color="#FFFFFF" />
      <directionalLight position={[-5, 3, -3]} intensity={0.85} color="#B79CFF" />
      <pointLight position={[0, -3, 3]} intensity={0.6} color="#7B2FF2" />

      {/* Procedural White Studio HDRI Environment (zero external network fetches) */}
      <Environment resolution={lowQuality ? 128 : 256}>
        <Lightformer form="rect" intensity={2.6} color="#FFFFFF" position={[0, 6, 2]} scale={[10, 4, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="circle" intensity={2.2} color="#EFEAFF" position={[-6, 2, 4]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={1.9} color="#B79CFF" position={[6, -1, 3]} scale={[6, 6, 1]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="ring" intensity={1.4} color="#FFFFFF" position={[0, 0, -6]} scale={[8, 8, 1]} />
      </Environment>

      <group ref={rootRef}>
        {/* Hero Focal Violet Disk behind the 3D Core */}
        <mesh ref={diskRef} position={[0, 0, -1.65]}>
          <circleGeometry args={[2.05, 64]} />
          <meshStandardMaterial
            color="#7B2FF2"
            roughness={0.5}
            metalness={0.05}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Glossy Morphing Violet Nova Core */}
        <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.18} floatIntensity={0.35}>
          <mesh ref={coreRef} castShadow>
            <icosahedronGeometry ref={coreGeomRef} args={[1.08, basePositions.detail]} />
            <meshPhysicalMaterial
              color="#7B2FF2"
              emissive="#3B0F8C"
              emissiveIntensity={0.16}
              roughness={0.11}
              metalness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.72}
              iridescenceIOR={1.42}
              reflectivity={0.95}
            />
          </mesh>
        </Float>

        {/* Fine Concentric Studio Rings */}
        <mesh ref={ring1Ref} rotation={[1.15, 0.2, 0]}>
          <torusGeometry args={[1.92, 0.012, 16, 120]} />
          <meshStandardMaterial color="#B79CFF" roughness={0.2} metalness={0.6} transparent opacity={0.65} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.5, 0.65, 0]}>
          <torusGeometry args={[2.75, 0.008, 16, 120]} />
          <meshStandardMaterial color="#7B2FF2" roughness={0.25} metalness={0.5} transparent opacity={0.35} />
        </mesh>

        {/* Contact Finale Expanding Burst Wave */}
        <mesh ref={burstRingRef}>
          <ringGeometry args={[1.05, 1.12, 72]} />
          <meshBasicMaterial color="#7B2FF2" transparent opacity={0} side={THREE.DoubleSide} />
        </mesh>

        {/* Orbiting 3D Glass / Pearl Showcase Panels */}
        <group ref={orbitGroupRef}>
          {panelsToRender.map((cfg, idx) => (
            <group
              key={idx}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              position={[Math.cos(cfg.angle) * cfg.radius, cfg.y, Math.sin(cfg.angle) * cfg.radius]}
              rotation={cfg.rot}
            >
              {/* Frosted Pearl Glass Frame */}
              <RoundedBox args={cfg.size} radius={0.08} smoothness={4}>
                <meshPhysicalMaterial
                  color="#FFFFFF"
                  roughness={0.16}
                  metalness={0.04}
                  clearcoat={0.9}
                  transmission={0.22}
                  thickness={0.4}
                  ior={1.35}
                />
              </RoundedBox>
              {/* Violet Screen Accent Strip */}
              <RoundedBox
                args={[cfg.size[0] * 0.78, cfg.size[1] * 0.56, 0.02]}
                radius={0.04}
                smoothness={3}
                position={[0, 0.02, 0.036]}
              >
                <meshPhysicalMaterial
                  color={idx % 2 === 0 ? '#7B2FF2' : '#B79CFF'}
                  roughness={0.22}
                  metalness={0.1}
                  clearcoat={0.8}
                />
              </RoundedBox>
            </group>
          ))}
        </group>
      </group>

      {/* Soft Violet-Tinted Studio Floor Contact Shadow */}
      {!lowQuality ? (
        <ContactShadows
          position={[0, -2.15, 0]}
          opacity={0.24}
          scale={11}
          blur={2.8}
          far={4.5}
          color="#3B0F8C"
        />
      ) : null}
    </>
  );
}
