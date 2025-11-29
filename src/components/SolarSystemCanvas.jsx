import React, { useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera, OrthographicCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useStore } from '../store/useStore';
import { Planet } from './Planet';
import { OrbitLine } from './OrbitLine';
import { PlanetsData } from '../constants/orbital-elements';
import * as THREE from 'three';

function CameraController() {
  const is3D = useStore((state) => state.is3D);
  const { camera } = useThree();
  
  useEffect(() => {
    if (is3D) {
      camera.position.set(0, 40, 60);
      camera.lookAt(0, 0, 0);
    } else {
      camera.position.set(0, 200, 0); // Top down
      camera.lookAt(0, 0, 0);
    }
  }, [is3D, camera]);
  
  return null;
}

function TimeUpdater() {
  const isPlaying = useStore((state) => state.isPlaying);
  const timeScale = useStore((state) => state.timeScale);
  const setCurrentDate = useStore((state) => state.setCurrentDate);
  const currentDate = useStore((state) => state.currentDate); // Subscribe to keep sync
  
  useFrame((_, delta) => {
    if (!isPlaying) return;
    // delta is in seconds
    // 1 unit of timeScale = 1 day per second
    const daysToAdd = delta * timeScale;
    const newDate = new Date(currentDate.getTime() + daysToAdd * 86400000);
    setCurrentDate(newDate);
  });
  return null;
}

export function SolarSystemCanvas() {
  const is3D = useStore((state) => state.is3D);
  
  return (
    <Canvas
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      shadows
      style={{ background: 'black', height: '100vh', width: '100vw' }}
    >
      {is3D ? (
        <PerspectiveCamera makeDefault position={[0, 40, 60]} fov={45} />
      ) : (
        <OrthographicCamera makeDefault position={[0, 200, 0]} zoom={10} near={0.1} far={2000} />
      )}
      
      <CameraController />
      <OrbitControls 
        enableRotate={is3D} 
        enableZoom={true} 
        maxDistance={800}
        minDistance={5}
      />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} decay={0} distance={1000} color="#ffaa00" />
      
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <TimeUpdater />
      
      <group>
        {Object.values(PlanetsData).map((data) => (
          <React.Fragment key={data.name}>
             <Planet name={data.name} data={data} />
             <OrbitLine data={data} color={data.color} />
          </React.Fragment>
        ))}
      </group>
      
      <EffectComposer>
        <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} intensity={1.5} />
      </EffectComposer>
    </Canvas>
  );
}
