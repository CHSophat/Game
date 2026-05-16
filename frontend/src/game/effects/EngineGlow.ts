import * as THREE from "three";

export function attachEngineGlow(parent: THREE.Object3D, offset = new THREE.Vector3(0, 0, -3)) {
  const glow = new THREE.Mesh(
    new THREE.ConeGeometry(0.7, 2.4, 8, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x88ddff, transparent: true, opacity: 0.6 })
  );
  glow.position.copy(offset);
  glow.rotation.x = Math.PI;
  parent.add(glow);

  const light = new THREE.PointLight(0x66ccff, 1.2, 8);
  light.position.copy(offset);
  parent.add(light);

  let t = 0;
  return {
    update(dt: number) {
      t += dt * 8;
      glow.scale.setScalar(1 + Math.sin(t) * 0.1);
    },
  };
}
