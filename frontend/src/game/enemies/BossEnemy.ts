import * as THREE from "three";
import { SmallEnemy } from "./SmallEnemy";
import { ENEMY_STATS } from "../../types/Enemy";

export type BossPhase = "missiles" | "laser" | "drones" | "shielded";

export class BossEnemy extends SmallEnemy {
  phase: BossPhase = "missiles";
  phaseTimer = 0;
  shield = 200;
  shieldActive = false;
  laserTimer = 0;

  constructor(position: THREE.Vector3) {
    super(position, 0x202020);
    this.stats = ENEMY_STATS.boss;
    this.hp = this.stats.hp;
    this.mesh.scale.setScalar(4);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(8, 0.4, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xff0044, emissive: 0xff0044 })
    );
    halo.rotation.x = Math.PI / 2;
    this.mesh.add(halo);
  }

  update(dt: number, playerPos: THREE.Vector3) {
    super.update(dt, playerPos);
    this.phaseTimer += dt;
    if (this.phaseTimer > 8) {
      this.phaseTimer = 0;
      this.cyclePhase();
    }
    this.laserTimer -= dt;
  }

  cyclePhase() {
    const order: BossPhase[] = ["missiles", "laser", "drones", "shielded"];
    this.phase = order[(order.indexOf(this.phase) + 1) % order.length];
    this.shieldActive = this.phase === "shielded";
    if (this.shieldActive) this.shield = 200;
  }

  damage(amount: number): boolean {
    if (this.shieldActive) {
      this.shield -= amount;
      if (this.shield <= 0) this.shieldActive = false;
      return false;
    }
    return super.damage(amount);
  }
}
