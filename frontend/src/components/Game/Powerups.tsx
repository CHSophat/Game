import * as THREE from "three";

export type PowerupKind = "health" | "missile" | "fuel" | "shield";

export interface Powerup {
  mesh: THREE.Mesh;
  kind: PowerupKind;
  ttl: number;
}

const COLORS: Record<PowerupKind, number> = {
  health: 0x44ff66,
  missile: 0xffcc55,
  fuel: 0x4a90e2,
  shield: 0xaa55ff,
};

export class Powerups {
  scene: THREE.Scene;
  items: Powerup[] = [];

  constructor(scene: THREE.Scene) { this.scene = scene; }

  spawn(at: THREE.Vector3) {
    const kinds: PowerupKind[] = ["health", "missile", "fuel", "shield"];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.5),
      new THREE.MeshStandardMaterial({ color: COLORS[kind], emissive: COLORS[kind], emissiveIntensity: 0.5 })
    );
    mesh.position.copy(at);
    this.scene.add(mesh);
    this.items.push({ mesh, kind, ttl: 15 });
  }

  update(dt: number, playerPos: THREE.Vector3, onPickup: (k: PowerupKind) => void) {
    this.items = this.items.filter((p) => {
      p.ttl -= dt;
      p.mesh.rotation.y += dt * 2;
      if (p.mesh.position.distanceTo(playerPos) < 4) {
        onPickup(p.kind);
        this.scene.remove(p.mesh); return false;
      }
      if (p.ttl <= 0) { this.scene.remove(p.mesh); return false; }
      return true;
    });
  }
}
