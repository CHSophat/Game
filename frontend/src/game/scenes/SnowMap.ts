import * as THREE from "three";

export class SnowMap {
  static config = {
    skyColor: 0xcfd8e3,
    fogColor: 0xbac6d2,
    fogDensity: 0.004,
    groundColor: 0xf2f6fa,
    ambient: 0.6,
    sunIntensity: 0.7,
    sunColor: 0xeaf2ff,
  };

  static build(scene: THREE.Scene) {
    scene.background = new THREE.Color(SnowMap.config.skyColor);
    scene.fog = new THREE.FogExp2(SnowMap.config.fogColor, SnowMap.config.fogDensity);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8000, 8000),
      new THREE.MeshStandardMaterial({ color: SnowMap.config.groundColor, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -40;
    scene.add(ground);
    scene.add(new THREE.AmbientLight(0xffffff, SnowMap.config.ambient));
    const sun = new THREE.DirectionalLight(SnowMap.config.sunColor, SnowMap.config.sunIntensity);
    sun.position.set(100, 400, 100);
    scene.add(sun);
    return { ground, sun };
  }
}
