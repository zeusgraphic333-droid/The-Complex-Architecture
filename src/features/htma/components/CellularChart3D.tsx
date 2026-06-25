import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { HTMA_REFERENCE_RANGES } from '../../../lib/constants';
import type { HTMAResult } from '../../../lib/database.types';

const NUTRITIONAL_MINERALS = [
  'calcium', 'magnesium', 'sodium', 'potassium', 'phosphorus',
  'zinc', 'copper', 'iron', 'manganese', 'chromium', 'selenium',
] as const;

function Monolith({ 
  position, 
  value, 
  range 
}: { 
  position: [number, number, number], 
  value: number, 
  range: any 
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const percentage = Math.min((value / range.high), 1.5);
  const isLow = value < range.low;
  const isHigh = value > range.high;
  
  const targetHeight = percentage * 3;
  const color = isLow ? '#f59e0b' : isHigh ? '#ef4444' : '#14b8a6';
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + (targetHeight / 2) + Math.sin(state.clock.elapsedTime + position[0]) * 0.05;
    }
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh ref={meshRef} position={[0, targetHeight / 2, 0]}>
        <boxGeometry args={[0.3, targetHeight, 0.3]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.1} 
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
      <Text
        position={[0, -0.6, 0]}
        fontSize={0.25}
        color="#a3a3a3"
        anchorX="center"
        anchorY="middle"
      >
        {range.label}
      </Text>
    </group>
  );
}

export function CellularChart3D({ result }: { result: HTMAResult }) {
  const monoliths = useMemo(() => {
    const validMinerals = NUTRITIONAL_MINERALS.filter(m => result[m as keyof HTMAResult] != null);
    const spacing = 1.0;
    const startX = -((validMinerals.length - 1) * spacing) / 2;
    
    return validMinerals.map((mineral, i) => {
      const value = result[mineral as keyof HTMAResult] as number;
      const range = HTMA_REFERENCE_RANGES[mineral];
      return {
        id: mineral,
        position: [startX + i * spacing, 0, 0] as [number, number, number],
        value,
        range,
      };
    });
  }, [result]);

  return (
    <div style={{ width: '100%', height: '400px', backgroundColor: 'var(--color-obsidian-900)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', position: 'relative' }}>
      <h3
        style={{
          position: 'absolute',
          top: 'var(--space-4)',
          left: 'var(--space-6)',
          zIndex: 10,
          fontSize: 'var(--font-size-sm)',
          fontWeight: 600,
          color: 'var(--color-text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}
      >
        Cellular Impact 3D Analysis
      </h3>
      <Canvas camera={{ position: [0, 4, 10], fov: 40 }}>
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#14b8a6" />
        
        <Float speed={2} rotationIntensity={0.05} floatIntensity={0.1}>
          <group position={[0, -1.5, 0]}>
            {/* Grid Floor */}
            <gridHelper args={[20, 20, 0x333333, 0x111111]} position={[0, -0.1, 0]} />
            {monoliths.map((m) => (
              <Monolith 
                key={m.id}
                position={m.position}
                value={m.value}
                range={m.range}
              />
            ))}
          </group>
        </Float>
        
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
