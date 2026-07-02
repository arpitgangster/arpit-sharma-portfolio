import {
  NODE_COUNT,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "./constants";

import { Node } from "./types";

export default class Engine {
  nodes: Node[] = [];

  mouse = {
    x: 0,
    y: 0,
};

  constructor() {
    for (let i = 0; i < NODE_COUNT; i++) {
      this.nodes.push({
        position: [
          (Math.random() - 0.5) * WORLD_WIDTH,
          (Math.random() - 0.5) * WORLD_HEIGHT,
          (Math.random() - 0.5) * WORLD_HEIGHT,
        ],
        velocity: [
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
        ],
      });
    }
  }

   update(delta: number) {
    this.nodes.forEach((node) => {
      node.position[0] += node.velocity[0] * delta;
      node.position[1] += node.velocity[1] * delta;
      node.position[2] += node.velocity[2] * delta;

      if (Math.abs(node.position[0]) > WORLD_WIDTH / 2)
        node.velocity[0] *= -1;

      if (Math.abs(node.position[1]) > WORLD_HEIGHT / 2)
        node.velocity[1] *= -1;

      if (Math.abs(node.position[2]) > WORLD_HEIGHT / 2)
        node.velocity[2] *= -1;
    });
  }
}