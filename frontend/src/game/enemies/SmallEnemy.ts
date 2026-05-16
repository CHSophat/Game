import * as THREE from "three";
import { ENEMY_STATS, EnemyStats } from "../../types/Enemy";

export class SmallEnemy {
  mesh: THREE.Group;
  stats: EnemyStats;
  hp: number;
  velocity = new THREE.Vector3();
  cooldown = 1.5;
  alive = true;

  constructor(position: THREE.Vector3, color = 0xd23a3a) {
    this.stats = ENEMY_STATS.small;
    this.hp = this.stats.hp;
    this.mesh = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.ConeGeometry(1.2, 5, 8),
      new THREE.MeshStandardMaterial({ color, metalness: 0.4, roughness: 0.6 })
    );
    body.rotation.x = Math.PI / 2;
    this.mesh.add(body);

    const wings = new THREE.Mesh(
      new THREE.BoxGeometry(6, 0.2, 1.5),
      new THREE.MeshStandardMaterial({ color })
    );
    this.mesh.add(wings);
    this.mesh.position.copy(position);
  }

  update(dt: number, playerPos: THREE.Vector3): void {
    if (!this.alive) return;
    const dir = playerPos.clone().sub(this.mesh.position);
    dir.y *= 0.3;
    dir.normalize();
    this.velocity.lerp(dir.multiplyScalar(this.stats.speed), 0.05);
    this.mesh.position.add(this.velocity.clone().multiplyScalar(dt));
    this.mesh.lookAt(playerPos);
    this.cooldown -= dt;
  }

  damage(amount: number): boolean {
    this.hp -= amount;
    if (this.hp <= 0) {
      this.alive = false;
      return true;
    }
    return false;
  }

  shouldShoot(): boolean {
    if (!this.stats.canShoot || this.cooldown > 0) return false;
    this.cooldown = 2 + Math.random();
    return true;
  }
}
