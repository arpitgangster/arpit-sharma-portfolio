"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 180;
const MAX_DISTANCE = 2.5;

export default function NeuralField() {
  const lineRef = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => {
    const nodes: THREE.Vector3[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        )
      );
    }

    const positions: number[] = [];

    nodes.forEach((node, i) => {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (node.distanceTo(nodes[j]) < MAX_DISTANCE) {
          positions.push(
            node.x,
            node.y,
            node.z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    });

    const geo = new THREE.BufferGeometry();

    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        positions,
        3
      )
    );

    return geo;
  }, []);

  useFrame((state) => {
    if (!lineRef.current) return;

    lineRef.current.rotation.y =
      state.clock.elapsedTime * 0.02;

    lineRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.15) * 0.05;
  });

  return (
    <lineSegments
      ref={lineRef}
      geometry={geometry}
    >
      <lineBasicMaterial
        color="#22d3ee"
        transparent
        opacity={0.18}
      />
    </lineSegments>
  );
}
