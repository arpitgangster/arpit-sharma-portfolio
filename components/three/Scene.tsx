"use client";

import { Canvas } from "@react-three/fiber";

import { SimulationProvider } from "./engine/SimulationContext";

import Nodes from "./render/Nodes";
import Connections from "./render/Connections";
import CameraRig from "./render/CameraRig";
//import BloomEffects from "./render/Bloom";

export default function Scene() {
  return (
    <div className="fixed inset-0 -z-30">
      <Canvas
  camera={{
    position: [0, 0, 8],
    fov: 60,
  }}
>
  <color attach="background" args={["#020617"]} />

  <SimulationProvider>
    <ambientLight intensity={0.7} />

<pointLight
  position={[6, 6, 6]}
  intensity={3}
  color="#22d3ee"
/>

<pointLight
  position={[-6, -6, -6]}
  intensity={2}
  color="#3b82f6"
/>
    <Connections />

    <CameraRig />

    <Nodes />

   
  </SimulationProvider>
</Canvas>
    </div>
  );
}