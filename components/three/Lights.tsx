"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Lights() {
  const cyan = useRef<THREE.PointLight>(null);
  const blue = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!cyan.current || !blue.current) return;

    cyan.current.position.x =
      Math.sin(state.clock.elapsedTime) * 8;

    cyan.current.position.z =
      Math.cos(state.clock.elapsedTime) * 8;

    blue.current.position.x =
      Math.cos(state.clock.elapsedTime * 0.6) * 10;

    blue.current.position.z =
      Math.sin(state.clock.elapsedTime * 0.6) * 10;
  });

  return (
    <>
      <ambientLight intensity={0.5} />

      <pointLight
        ref={cyan}
        intensity={3}
        color="#22d3ee"
      />

      <pointLight
        ref={blue}
        intensity={2}
        color="#3b82f6"
      />

      <directionalLight
        intensity={0.8}
        position={[5, 5, 5]}
      />
    </>
  );
}