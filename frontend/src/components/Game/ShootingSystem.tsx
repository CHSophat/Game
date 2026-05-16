import * as THREE from "three";
import { MachineGun, Bullet } from "../../game/weapons/MachineGun";
import { MissileLauncher, MissileObj, steerMissile } from "../../game/weapons/Missile";
import { LaserGun } from "../../game/weapons/LaserGun";
import { Bomb } from "../../game/weapons/Bomb";

export type Projectile = (Bullet | MissileObj | (Bullet & { isBomb?: true })) & {
  isMissile?: boolean;
  isBomb?: boolean;
};

export class ShootingSystem {
  scene: THREE.Scene;
  bullets: Projectile[] = [];
  gun = new MachineGun();
  laser = new LaserGun();
  bomb = new Bomb();
  missiles: MissileLauncher;

  constructor(scene: THREE.Scene, missileCapacity: number) {
    this.scene = scene;
    this.missiles = new MissileLauncher(missileCapacity);
  }

  fireGun(pos: THREE.Vector3, dir: THREE.Vector3, owner: "player" | "enemy" = "player") {
    if (!this.gun.canFire()) return;
    const b = this.gun.fire(pos, dir, owner);
    this.scene.add(b.mesh);
    this.bullets.push(b);
  }

  fireLaser(pos: THREE.Vector3, dir: THREE.Vector3, owner: "player" | "enemy" = "player") {
    if (!this.laser.canFire()) return;
    const b: any = this.laser.fire(pos, dir, owner);
    this.scene.add(b.mesh);
    this.bullets.push(b);
  }

  fireMissile(pos: THREE.Vector3, dir: THREE.Vector3, target?: THREE.Object3D) {
    if (!this.missiles.canFire()) return null;
    const m = this.missiles.fire(pos, dir, target);
    (m as any).isMissile = true;
    this.scene.add(m.mesh);
    this.bullets.push(m as any);
    return m;
  }

  dropBomb(pos: THREE.Vector3, forward: THREE.Vector3) {
    if (!this.bomb.canFire()) return;
    const b: any = this.bomb.drop(pos, forward);
    this.scene.add(b.mesh);
    this.bullets.push(b);
  }

  update(dt: number) {
    this.gun.update(dt); this.laser.update(dt); this.missiles.update(dt); this.bomb.update(dt);
    this.bullets = this.bullets.filter((b: any) => {
      if (b.isMissile) steerMissile(b, dt);
      else {
        b.mesh.position.add(b.velocity.clone().multiplyScalar(dt));
        if (b.isBomb) b.velocity.y -= 30 * dt;
      }
      b.ttl -= dt;
      if (b.ttl <= 0) { this.scene.remove(b.mesh); return false; }
      return true;
    });
  }
}
