import * as THREE from "three";
import { BossEnemy } from "../../game/enemies/BossEnemy";
import { DroneSupport, planDroneWaves } from "../../game/systems/DroneSupport";

// Convenience controller — feeds a boss + drone waves.
export class BossBattle {
  boss: BossEnemy;
  drones: DroneSupport;
  scene: THREE.Scene;
  waveTimer = 0;
  waveIndex = 0;
  level: number;

  constructor(scene: THREE.Scene, boss: BossEnemy, level = 2) {
    this.scene = scene;
    this.boss = boss;
    this.drones = new DroneSupport();
    this.level = level;
  }

  update(dt: number, playerPos: THREE.Vector3) {
    this.boss.update(dt, playerPos);
    this.waveTimer -= dt;
    if (this.waveTimer <= 0 && this.boss.phase === "drones") {
      const wave = planDroneWaves(this.level)[Math.min(this.waveIndex, this.level - 1)];
      this.drones.spawn(this.scene, this.boss.mesh.position, wave.count);
      this.waveTimer = wave.intervalMs / 1000;
      this.waveIndex++;
    }
    this.drones.update(dt, playerPos);
  }
}

// re-export for convenience
export { planDroneWaves };
