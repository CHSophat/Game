import * as THREE from "three";
import { SmallEnemy } from "../enemies/SmallEnemy";

export class DroneSupport {
  drones: SmallEnemy[] = [];

  spawn(scene: THREE.Scene, around: THREE.Vector3, count: number) {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const pos = around.clone().add(new THREE.Vector3(Math.cos(angle) * 30, 10, Math.sin(angle) * 30));
      const d = new SmallEnemy(pos, 0x9933ff);
      scene.add(d.mesh);
      this.drones.push(d);
    }
  }

  update(dt: number, target: THREE.Vector3) {
    this.drones = this.drones.filter((d) => d.alive);
    this.drones.forEach((d) => d.update(dt, target));
  }
}

export interface DroneWave { count: number; intervalMs: number; hpPerDrone: number }

export function planDroneWaves(bossLevel: number): DroneWave[] {
  const waves: DroneWave[] = [];
  for (let i = 1; i <= bossLevel; i++) {
    waves.push({ count: 2 + i, intervalMs: 8000 - i * 500, hpPerDrone: 20 + i * 5 });
  }
  return waves;
}
