import * as THREE from "three";

export interface ExplosionFx {
  group: THREE.Group;
  ttl: number;
  totalTtl: number;
}

export function spawnExplosion(scene: THREE.Scene, position: THREE.Vector3, scale = 1): ExplosionFx {
  const group = new THREE.Group();
  group.position.copy(position);

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.5 * scale, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xffcc55, transparent: true, opacity: 1 })
  );
  group.add(core);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1 * scale, 0.15 * scale, 6, 24),
    new THREE.MeshBasicMaterial({ color: 0xff5500, transparent: true, opacity: 1 })
  );
  ring.rotation.x = Math.PI / 2;
  group.add(ring);

  const light = new THREE.PointLight(0xffaa44, 4, 30 * scale);
  group.add(light);

  scene.add(group);
  return { group, ttl: 0.8, totalTtl: 0.8 };
}

export function updateExplosion(fx: ExplosionFx, dt: number): boolean {
  fx.ttl -= dt;
  const t = 1 - fx.ttl / fx.totalTtl;
  fx.group.scale.setScalar(1 + t * 6);
  fx.group.children.forEach((c: any) => {
    if (c.material && "opacity" in c.material) c.material.opacity = Math.max(0, 1 - t);
  });
  return fx.ttl <= 0;
}
