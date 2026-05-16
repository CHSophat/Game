import * as THREE from "three";

export class DesertMap {
  static config = {
    skyColor: 0xf2c97d,
    fogColor: 0xeec189,
    fogDensity: 0.0025,
    groundColor: 0xc89a5b,
    ambient: 0.7,
    sunIntensity: 1.4,
    sunColor: 0xffd28c,
  };

  static build(scene: THREE.Scene) {
    scene.background = new THREE.Color(DesertMap.config.skyColor);
    scene.fog = new THREE.FogExp2(DesertMap.config.fogColor, DesertMap.config.fogDensity);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8000, 8000),
      new THREE.MeshStandardMaterial({ color: DesertMap.config.groundColor, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -40;
    scene.add(ground);

    scene.add(new THREE.AmbientLight(0xffffff, DesertMap.config.ambient));
    const sun = new THREE.DirectionalLight(DesertMap.config.sunColor, DesertMap.config.sunIntensity);
    sun.position.set(300, 400, 200);
    scene.add(sun);
    return { ground, sun };
  }
}
