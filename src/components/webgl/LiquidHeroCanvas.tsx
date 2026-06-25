import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const fragmentShader = `
uniform float time;
uniform float progress;
uniform sampler2D texture1;
uniform sampler2D texture2;
uniform vec2 resolution;
uniform vec2 imageResolution;

varying vec2 vUv;

void main() {
  // Object-fit cover logic dynamically matching the active image aspect ratio
  vec2 ratio = vec2(
    min((resolution.x / resolution.y) / (imageResolution.x / imageResolution.y), 1.0),
    min((resolution.y / resolution.x) / (imageResolution.y / imageResolution.x), 1.0)
  );
  
  vec2 uv = vec2(
    vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
    vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
  );
  
  // Ethereal Cinematic Lens Blur & Bloom
  float blurAmount = sin(progress * 3.14159265359);
  float radius = blurAmount * 40.0; // Max blur radius in pixels
  
  vec4 color1 = texture2D(texture1, uv);
  vec4 color2 = texture2D(texture2, uv);
  
  // Apply Golden Angle Spiral Bokeh Blur only when transitioning
  if (radius > 0.5) {
      color1 = vec4(0.0);
      color2 = vec4(0.0);
      float tot = 0.0;
      float golden_angle = 2.39996323;
      
      for(int i = 0; i < 32; i++) {
          float r = sqrt(float(i) + 0.5) / sqrt(32.0);
          float theta = float(i) * golden_angle;
          vec2 offset = vec2(cos(theta), sin(theta)) * r * radius;
          
          color1 += texture2D(texture1, uv + offset / resolution);
          color2 += texture2D(texture2, uv + offset / resolution);
          tot += 1.0;
      }
      color1 /= tot;
      color2 /= tot;
  }
  
  // Ethereal Light Bloom (Brightens as it goes out of focus)
  float bloom = blurAmount * 0.25; 
  color1.rgb += bloom;
  color2.rgb += bloom;
  
  // Smooth crossfade centered around the midpoint
  float mixFactor = smoothstep(0.25, 0.75, progress);
  
  gl_FragColor = mix(color1, color2, mixFactor);
}
`;

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DESKTOP_ASSETS = [
  '/assets/1. The Obsidian Dropper-d.jpg',
  '/assets/2. The Crystal Elixir-d.jpg',
  '/assets/3. The Frosted Rose Mist-d.jpg',
  '/assets/4. The Ceramic Balm-d.jpg',
  '/assets/5. The Liquid Metal & Silk-d.jpg',
  '/assets/6. The Midnight Essence-d.jpg',
  '/assets/7. The Velvet Matte Pod-d.jpg',
  '/assets/8. The Sculpted Smoked Glass-d.jpg',
  '/assets/9. The Pearl Cream Jar-d.jpg', // using the actual name in the directory
  '/assets/10. The Amber Glass Ampoule-d.jpg',
];

const MOBILE_ASSETS = [
  '/assets/1. The Obsidian Dropper-m.jpg',
  '/assets/2. The Crystal Elixir-m.jpg',
  '/assets/3. The Frosted Rose Mist-m.jpg',
  '/assets/4. The Ceramic Balm-m.jpg',
  '/assets/5. The Liquid Metal & Silk-m.jpg',
  '/assets/6. The Midnight Essence-m.jpg',
  '/assets/7. The Velvet Matte Pod-m.jpg',
  '/assets/8. The Sculpted Smoked Glass-m.jpg',
  '/assets/9. The Amber Glass Ampoule-m.jpg', // Using actual names present
  '/assets/10. The Pearl Cream Jar-m.jpg',
];

function LiquidPlane() {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  
  const [desktopTextures, setDesktopTextures] = useState<THREE.Texture[]>([]);
  const [mobileTextures, setMobileTextures] = useState<THREE.Texture[]>([]);
  const [isPortrait, setIsPortrait] = useState(window.innerHeight > window.innerWidth);
  
  const currentIndex = useRef(0);
  
  const TRANSITION_DURATION = 2.5;
  const DISPLAY_DURATION = 4.5;

  useEffect(() => {
    const handleResize = () => setIsPortrait(window.innerHeight > window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    Promise.all([
      Promise.all(DESKTOP_ASSETS.map(src => loader.loadAsync(src))),
      Promise.all(MOBILE_ASSETS.map(src => loader.loadAsync(src)))
    ]).then(([desktop, mobile]) => {
      desktop.forEach(t => t.colorSpace = THREE.SRGBColorSpace);
      mobile.forEach(t => t.colorSpace = THREE.SRGBColorSpace);
      setDesktopTextures(desktop);
      setMobileTextures(mobile);
    });
  }, []);

  useFrame((state, _delta) => {
    const activeTextures = isPortrait ? mobileTextures : desktopTextures;
    if (!material.current || activeTextures.length === 0) return;
    
    const mat = material.current;
    const uniforms = mat.uniforms as Record<string, any>;
    uniforms.time.value = state.clock.elapsedTime;
    
    const cycleTime = state.clock.elapsedTime % (TRANSITION_DURATION + DISPLAY_DURATION);
    let localProgress = 0;
    
    if (cycleTime > DISPLAY_DURATION) {
      // Transitioning
      localProgress = (cycleTime - DISPLAY_DURATION) / TRANSITION_DURATION;
    } else {
      // Static display
      localProgress = 0;
      const nextIndex = Math.floor(state.clock.elapsedTime / (TRANSITION_DURATION + DISPLAY_DURATION)) % activeTextures.length;
      if (currentIndex.current !== nextIndex) {
        currentIndex.current = nextIndex;
      }
    }
    
    const idx1 = currentIndex.current;
    const idx2 = (currentIndex.current + 1) % activeTextures.length;
    
    uniforms.texture1.value = activeTextures[idx1];
    uniforms.texture2.value = activeTextures[idx2];
    uniforms.progress.value = localProgress;
    uniforms.resolution.value.set(size.width, size.height);
    uniforms.imageResolution.value.set(
      isPortrait ? 9.0 : 16.0,
      isPortrait ? 16.0 : 9.0
    );
  });

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      progress: { value: 0 },
      texture1: { value: null },
      texture2: { value: null },
      resolution: { value: new THREE.Vector2() },
      imageResolution: { value: new THREE.Vector2(16.0, 9.0) },
    }),
    []
  );

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

function Scene() {
  const { camera } = useThree();
  useEffect(() => {
    if (camera instanceof THREE.OrthographicCamera) {
      camera.left = -1;
      camera.right = 1;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();
    }
  }, [camera]);
  return <LiquidPlane />;
}

export function LiquidHeroCanvas() {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    >
      <Canvas orthographic camera={{ near: 0, far: 1, position: [0, 0, 0.5] }} dpr={[1, 2]}>
        <Scene />
      </Canvas>
    </div>
  );
}
