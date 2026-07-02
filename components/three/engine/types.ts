export interface Node {
  position: [number, number, number];
  velocity: [number, number, number];
}

export interface SimulationState {
  nodes: Node[];
  mouse: {
    x: number;
    y: number;
  };
}