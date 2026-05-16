import * as THREE from "three";

export interface MissileObj {
  mesh: THREE.Group;
  velocity: THREE.Vector3;
  target?: THREE.Object3D;
  ttl: number;
  damage: number;
  owner: "player" | "enemy";
}

export class MissileLauncher {
  cooldown = 0;
  fireRate = 1;
  speed = 90;
  damage = 35;
  ammo: number;

  constructor(capacity: number) { this.ammo = capacity; }

  canFire() { return this.cooldown <= 0 && this.ammo > 0; }

  fire(position: THREE.Vector3, direction: THREE.Vector3, target?: THREE.Object3D, owner: "player" | "enemy" = "player"): MissileObj {
    this.cooldown = 1 / this.fireRate;
    this.ammo--;
    const group = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, 2, 8),
      new THREE.MeshStandardMaterial({ color: 0xcccccc, emissive: 0xff4400 })
    );
    body.rotation.x = Math.PI / 2;
    group.add(body);
    group.position.copy(position);
    return {
      mesh: group,
      velocity: direction.clone().normalize().multiplyScalar(this.speed),
      target,
      ttl: 5,
      damage: this.damage,
      owner,
    };
  }

  update(dt: number) {
    if (this.cooldown > 0) this.cooldown -= dt;
  }

  reload(n = 1) { this.ammo += n; }
}

export function steerMissile(m: MissileObj, dt: number) {
  if (m.target) {
    const desired = m.target.position.clone().sub(m.mesh.position).normalize().multiplyScalar(m.velocity.length());
    m.velocity.lerp(desired, 0.06);
  }
  m.mesh.position.add(m.velocity.clone().multiplyScalar(dt));
  m.mesh.lookAt(m.mesh.position.clone().add(m.velocity));
  m.ttl -= dt;
}
