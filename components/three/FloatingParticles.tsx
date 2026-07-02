"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const COUNT = 3000;

export default function FloatingParticles() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      array[i * 3] = (Math.random() - 0.5) * 40;
      array[i * 3 + 1] = (Math.random() - 0.5) * 30;
      array[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }

    return array;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y = state.clock.elapsedTime * 0.01;
    ref.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.15) * 0.05;
  });

  return (
    <Points
      ref={ref}
      positions={positions}
      stride={3}
    >
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}