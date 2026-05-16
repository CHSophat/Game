import * as THREE from "three";
import { SmallEnemy } from "./SmallEnemy";
import { ENEMY_STATS } from "../../types/Enemy";

export class FastEnemy extends SmallEnemy {
  private dodgePhase = 0;

  constructor(position: THREE.Vector3) {
    super(position, 0xff7f1a);
    this.stats = ENEMY_STATS.fast;
    this.hp = this.stats.hp;
    this.mesh.scale.setScalar(0.8);
  }

  update(dt: number, playerPos: THREE.Vector3) {
    super.update(dt, playerPos);
    if (this.stats.canDodge) {
      this.dodgePhase += dt * 4;
      this.mesh.position.x += Math.sin(this.dodgePhase) * dt * 8;
      this.mesh.position.y += Math.cos(this.dodgePhase * 0.7) * dt * 5;
    }
  }
}
