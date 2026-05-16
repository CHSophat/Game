import * as THREE from "three";
import { SmallEnemy } from "./SmallEnemy";
import { ENEMY_STATS } from "../../types/Enemy";

export class HeavyBomber extends SmallEnemy {
  constructor(position: THREE.Vector3) {
    super(position, 0x6a4a2a);
    this.stats = ENEMY_STATS.bomber;
    this.hp = this.stats.hp;
    this.mesh.scale.setScalar(2.3);
  }

  shouldShoot(): boolean {
    if (this.cooldown > 0) return false;
    this.cooldown = 4;
    return true;
  }
}
