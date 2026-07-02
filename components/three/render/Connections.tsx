"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

import { useSimulation } from "../engine/SimulationContext";
import { CONNECTION_DISTANCE } from "../engine/constants";

export default function Connections() {
  const engine = useSimulation();

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry();
  }, []);

  useFrame(() => {
    const vertices: number[] = [];

    for (let i = 0; i < engine.nodes.length; i++) {
      for (let j = i + 1; j < engine.nodes.length; j++) {
        const a = engine.nodes[i].position;
        const b = engine.nodes[j].position;

        const dx = a[0] - b[0];
        const dy = a[1] - b[1];
        const dz = a[2] - b[2];

        const distance = Math.sqrt(
          dx * dx + dy * dy + dz * dz
        );

        if (distance < CONNECTION_DISTANCE) {
          vertices.push(
            a[0], a[1], a[2],
            b[0], b[1], b[2]
          );
        }
      }
    }

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );
  });

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color="#22d3ee"
        transparent
        opacity={0.18}
      />
    </lineSegments>
  );
}
