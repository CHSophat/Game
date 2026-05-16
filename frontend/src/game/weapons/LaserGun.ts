import * as THREE from "three";

export class LaserGun {
  cooldown = 0;
  fireRate = 4;
  speed = 800;
  damage = 12;

  canFire() { return this.cooldown <= 0; }

  fire(position: THREE.Vector3, direction: THREE.Vector3, owner: "player" | "enemy" = "player") {
    this.cooldown = 1 / this.fireRate;
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 4, 6),
      new THREE.MeshBasicMaterial({ color: owner === "player" ? 0x00ffcc : 0xff00aa })
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.copy(position);
    return {
      mesh,
      velocity: direction.clone().normalize().multiplyScalar(this.speed),
      ttl: 1.2,
      damage: this.damage,
      owner,
    };
  }

  update(dt: number) { if (this.cooldown > 0) this.cooldown -= dt; }
}
