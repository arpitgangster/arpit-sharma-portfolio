"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 220;

export default function Nodes() {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(NODE_COUNT * 3);

    for (let i = 0; i < NODE_COUNT; i++) {
      array[i * 3] = (Math.random() - 0.5) * 16;
      array[i * 3 + 1] = (Math.random() - 0.5) * 12;
      array[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }

    return array;
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return geo;
  }, [positions]);

  useFrame((state) => {
    if (!points.current) return;

    const pos = geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < NODE_COUNT; i++) {
      pos[i * 3 + 1] +=
        Math.sin(state.clock.elapsedTime + i) * 0.002;

      pos[i * 3] +=
        Math.cos(state.clock.elapsedTime * 0.7 + i) * 0.001;
    }

    geometry.attributes.position.needsUpdate = true;

    points.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points
      ref={points}
      geometry={geometry}
    >
      <pointsMaterial
      color="#22d3ee"
      size={0.08}
      transparent
      opacity={1}
      depthWrite={false}
      sizeAttenuation
      />
    </points>
  );
}