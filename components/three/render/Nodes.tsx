"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { useSimulation } from "../engine/SimulationContext";

export default function Nodes() {
  const engine = useSimulation();
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    const positions = new Float32Array(engine.nodes.length * 3);

    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return geo;
  }, [engine]);

  useFrame(() => {
    const positions =
      geometry.attributes.position.array as Float32Array;

    engine.nodes.forEach((node, i) => {
      positions[i * 3] = node.position[0];
      positions[i * 3 + 1] = node.position[1];
      positions[i * 3 + 2] = node.position[2];
    });

    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#22d3ee"
        size={0.07}
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}