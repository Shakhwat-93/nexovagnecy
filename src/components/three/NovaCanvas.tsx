'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import NovaScene from './NovaScene';
import NovaFallback from './NovaFallback';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { novaScrollState } from '@/lib/motion/scrollState';

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function NovaCanvas({ onReady }: { onReady?: () => void }) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [lowQuality, setLowQuality] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    setMounted(true);
    const supported = hasWebGLSupport();
    setWebglOk(supported);
    if (!supported) {
      novaScrollState.webglReady = true;
      onReady?.();
    }

    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });

    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      novaScrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      novaScrollState.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      window.removeEventListener('resize', updateSize);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [onReady]);

  if (!mounted || !webglOk) {
    return <NovaFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 'var(--z-bg-canvas)' }}
    >
      <Canvas
        dpr={lowQuality ? [1, 1.25] : [1, 2]}
        camera={{ position: [0, 0, 6.4], fov: 42, near: 0.1, far: 40 }}
        frameloop={tabVisible && !reducedMotion ? 'always' : 'demand'}
        gl={{
          antialias: !lowQuality,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <PerformanceMonitor
          onDecline={() => setLowQuality(true)}
          onIncline={() => setLowQuality(false)}
        >
          <Suspense fallback={null}>
            <NovaScene
              isMobile={isMobile}
              lowQuality={lowQuality}
              reducedMotion={reducedMotion}
              onReady={onReady}
            />
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
