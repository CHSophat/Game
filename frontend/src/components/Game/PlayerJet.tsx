import * as THREE from "three";
import type { Jet } from "../../types/Jet";
import { attachEngineGlow } from "../../game/effects/EngineGlow";

export class PlayerJet {
  group: THREE.Group;
  hp: number;
  jet: Jet;
  speed = 0;
  boost = false;
  engineFx: { update: (dt: number) => void };

  constructor(jet: Jet) {
    this.jet = jet;
    this.hp = jet.armor;
    this.group = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.ConeGeometry(1, 5, 10),
      new THREE.MeshStandardMaterial({ color: jet.color, metalness: 0.6, roughness: 0.35 })
    );
    body.rotation.x = Math.PI / 2;
    this.group.add(body);

    const wings = new THREE.Mesh(
      new THREE.BoxGeometry(7, 0.2, 1.8),
      new THREE.MeshStandardMaterial({ color: jet.color, metalness: 0.6 })
    );
    wings.position.z = 0.3;
    this.group.add(wings);

    const tail = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 1.2, 0.8),
      new THREE.MeshStandardMaterial({ color: jet.color })
    );
    tail.position.set(0, 0.6, 2);
    this.group.add(tail);

    this.engineFx = attachEngineGlow(this.group, new THREE.Vector3(0, 0, 2.5));
  }

  forward(): THREE.Vector3 {
    return new THREE.Vector3(0, 0, -1).applyQuaternion(this.group.quaternion);
  }

  damage(amount: number) {
    this.hp -= amount;
    return this.hp <= 0;
  }

  update(dt: number) {
    const target = this.boost ? this.jet.speed * 1.8 : this.jet.speed;
    this.speed += (target - this.speed) * Math.min(1, dt * 2);
    this.group.position.add(this.forward().multiplyScalar(this.speed * dt));
    this.engineFx.update(dt);
  }
}
