"use client";

import {
  createContext,
  useContext,
  useMemo,
  ReactNode,
} from "react";

import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";
import Engine from "./Engine";

const SimulationContext =
  createContext<Engine | null>(null);

interface Props {
  children: ReactNode;
}

export function SimulationProvider({
  children,
}: Props) {
  const engine = useMemo(() => new Engine(), []);

  
const { mouse } = useThree();
useFrame((_, delta) => {
    engine.mouse.x = mouse.x;
    engine.mouse.y = mouse.y;
    engine.update(delta);
});

  return (
    <SimulationContext.Provider value={engine}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const engine = useContext(SimulationContext);

  if (!engine) {
    throw new Error(
      "useSimulation must be used inside SimulationProvider"
    );
  }

  return engine;
}