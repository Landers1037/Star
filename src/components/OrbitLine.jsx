import React, { useMemo } from 'react';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { calculatePosition } from '../utils/kepler';
import { useStore } from '../store/useStore';

const AU_SCALE = 30;

export function OrbitLine({ data, color }) {
  const showOrbits = useStore((state) => state.showOrbits);
  const orbitStyle = useStore((state) => state.orbitStyle);
  const is3D = useStore((state) => state.is3D);
  
  // Use a stable date for orbit path calculation to avoid jitter/recalc
  // Or update rarely.
  const baseDate = useMemo(() => new Date(), []);

  const points = useMemo(() => {
    const pts = [];
    // Estimate period in days
    // M_dot is degrees per day
    const n = data.elements.M_dot;
    if (n === 0) return []; // Sun?
    
    const periodDays = 360 / n;
    const segments = 128;
    
    // We want the orbit to match the current epoch roughly, but it's a closed loop for visualization
    // We calculate positions for one full period starting from now
    
    for (let i = 0; i <= segments; i++) {
      const dt = (i / segments) * periodDays;
      const t = new Date(baseDate.getTime() + dt * 86400000);
      
      const { x, y, z } = calculatePosition(data.elements, t);
      
      // Coordinate mapping matches Planet.jsx
      // Planet: tx = x*S, ty = z*S, tz = -y*S
      
      const tx = x * AU_SCALE;
      const ty = z * AU_SCALE;
      const tz = -y * AU_SCALE;
      
      pts.push(new THREE.Vector3(
        tx, 
        is3D ? ty : 0, 
        is3D ? tz : tz // In 2D, we flatten Y (which is Three's Z? No Three's Y).
        // Planet 2D: position.set(tx, 0, tz)
        // So here Y should be 0.
      ));
    }
    return pts;
  }, [data, is3D, baseDate]);

  if (!showOrbits || data.name === 'Sun') return null;

  return (
    <Line
      points={points}
      color={color || 0xffffff}
      opacity={0.2}
      transparent
      lineWidth={1}
      dashed={orbitStyle === 'dotted'}
      dashScale={2}
      dashSize={2}
      gapSize={1}
    />
  );
}
