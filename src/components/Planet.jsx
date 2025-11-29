import React, { useRef, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Html } from '@react-three/drei';
import { calculatePosition } from '../utils/kepler';
import { useStore } from '../store/useStore';
import { PlanetTextures } from '../constants/textures';
import * as THREE from 'three';

const AU_SCALE = 30; // 1 AU = 30 units
const SIZE_SCALE = 2; // Exaggerate planet size

function TexturedMaterial({ textureUrl, emissive, emissiveIntensity }) {
  const texture = useTexture(textureUrl);
  return (
    <meshStandardMaterial 
      map={texture} 
      color="white"
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

export function Planet({ name, data }) {
  const meshRef = useRef();
  const currentDate = useStore((state) => state.currentDate);
  const is3D = useStore((state) => state.is3D);
  const selectPlanet = useStore((state) => state.selectPlanet);
  const selectedPlanet = useStore((state) => state.selectedPlanet);
  
  const textureUrl = PlanetTextures[name];

  useFrame(() => {
    if (!meshRef.current) return;
    
    const { x, y, z } = calculatePosition(data.elements, currentDate);
    
    const tx = x * AU_SCALE;
    const ty = z * AU_SCALE;
    const tz = -y * AU_SCALE;
    
    if (is3D) {
      meshRef.current.position.set(tx, ty, tz);
    } else {
      meshRef.current.position.set(tx, 0, tz);
    }

    meshRef.current.rotation.y += 0.005;
  });

  const isSelected = selectedPlanet === name;
  const isSun = name === 'Sun';
  const emissiveColor = isSun ? new THREE.Color(0xffaa00) : new THREE.Color(0x000000);
  const emissiveIntensity = isSun ? 2 : 0;

  return (
    <group>
      <mesh 
        ref={meshRef} 
        onClick={(e) => { e.stopPropagation(); selectPlanet(name); }}
        scale={data.radius * SIZE_SCALE * (isSun ? 0.3 : 1)} 
      >
        <sphereGeometry args={[1, 64, 64]} />
        
        {textureUrl ? (
          <Suspense fallback={<meshStandardMaterial color={data.color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />}>
            <TexturedMaterial 
              textureUrl={textureUrl} 
              emissive={emissiveColor} 
              emissiveIntensity={emissiveIntensity} 
            />
          </Suspense>
        ) : (
          <meshStandardMaterial 
            color={data.color} 
            emissive={emissiveColor} 
            emissiveIntensity={emissiveIntensity} 
          />
        )}

        {isSelected && (
           <mesh>
             <sphereGeometry args={[1.2, 32, 32]} />
             <meshBasicMaterial color="#4facfe" wireframe transparent opacity={0.3} />
           </mesh>
        )}
        <Html position={[0, 1.5, 0]} distanceFactor={10} style={{ pointerEvents: 'none' }}>
          <div style={{ 
            color: isSelected ? '#4facfe' : 'rgba(255,255,255,0.7)', 
            fontSize: '12px', 
            fontWeight: isSelected ? 'bold' : 'normal',
            textShadow: '0 0 2px black'
          }}>
            {name}
          </div>
        </Html>
      </mesh>
    </group>
  );
}
