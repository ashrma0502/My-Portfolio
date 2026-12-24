import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { ErrorBoundary } from './ErrorBoundary';

const PARTICLE_COUNT = 1500;

const ParticleField = () => {
  const ref = useRef(null);
  // Allocate once; buffer length (1500 * 3 = 4500) is strictly divisible by stride 3.
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(PARTICLE_COUNT * 3), { radius: 1.5 })
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#8B5CF6"
          size={0.006}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StaticHeroBackdrop = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 z-0 pointer-events-none"
    style={{
      background:
        'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(139, 92, 246, 0.18), rgba(6, 182, 212, 0.08) 48%, transparent 78%)',
    }}
  />
);

export const HeroScene = () => {
  const [useWebGL, setUseWebGL] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setUseWebGL(!reducedMotion.matches);
    sync();
    reducedMotion.addEventListener('change', sync);
    return () => reducedMotion.removeEventListener('change', sync);
  }, []);

  if (!useWebGL) return <StaticHeroBackdrop />;

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
      <StaticHeroBackdrop />
      <ErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 1] }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, powerPreference: 'low-power', alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setUseWebGL(false);
              },
              { once: true }
            );
          }}
        >
          <ParticleField />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
};
