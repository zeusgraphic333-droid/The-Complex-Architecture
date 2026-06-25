import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

import vertexShader from '../../shaders/liquidObsidian.vert?raw';
import fragmentShader from '../../shaders/liquidObsidian.frag?raw';

interface ShaderMaterialProps extends THREE.ShaderMaterial {
  uniforms: {
    uTime: { value: number };
    uResolution: { value: THREE.Vector2 };
    uScroll: { value: number };
  };
}

const FluidObsidian = ({ scrollProgress }: { scrollProgress: number }) => {
  const materialRef = useRef<ShaderMaterialProps>(null);
  const { size, viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uScroll: { value: 0 },
    }),
    [size]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uScroll.value,
        scrollProgress * 5.0, // Scale scroll magnitude
        0.1
      );
    }
  });

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
};

export const LiquidObsidianCanvas = ({ scrollProgress }: { scrollProgress: number }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        background: '#020000', // Deep obsidian fallback
      }}
    >
      <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }}>
        <FluidObsidian scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
};
