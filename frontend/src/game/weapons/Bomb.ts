import * as THREE from "three";

export class Bomb {
  cooldown = 0;
  fireRate = 0.4;
  damage = 60;
  blastRadius = 40;

  canFire() { return this.cooldown <= 0; }

  drop(position: THREE.Vector3, forward: THREE.Vector3, owner: "player" | "enemy" = "player") {
    this.cooldown = 1 / this.fireRate;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.8, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: 0.7, roughness: 0.5 })
    );
    mesh.position.copy(position);
    const velocity = forward.clone().normalize().multiplyScalar(20);
    velocity.y -= 5;
    return { mesh, velocity, ttl: 4, damage: this.damage, owner, isBomb: true as const };
  }

  update(dt: number) { if (this.cooldown > 0) this.cooldown -= dt; }
}
