"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";

export default function BloomEffects() {
  return (
    <EffectComposer>
      <Bloom
        mipmapBlur
        intensity={1.4}
        luminanceThreshold={0}
        luminanceSmoothing={0.8}
      />
    </EffectComposer>
  );
}