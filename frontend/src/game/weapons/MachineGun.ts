import * as THREE from "three";

export interface Bullet {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  ttl: number;
  damage: number;
  owner: "player" | "enemy";
}

export class MachineGun {
  cooldown = 0;
  fireRate = 8;       // shots per second
  speed = 220;
  damage = 8;

  canFire() { return this.cooldown <= 0; }

  fire(position: THREE.Vector3, direction: THREE.Vector3, owner: "player" | "enemy" = "player"): Bullet {
    this.cooldown = 1 / this.fireRate;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 6, 6),
      new THREE.MeshBasicMaterial({ color: owner === "player" ? 0xffff66 : 0xff5555 })
    );
    mesh.position.copy(position);
    return {
      mesh,
      velocity: direction.clone().normalize().multiplyScalar(this.speed),
      ttl: 2,
      damage: this.damage,
      owner,
    };
  }

  update(dt: number) {
    if (this.cooldown > 0) this.cooldown -= dt;
  }
}
