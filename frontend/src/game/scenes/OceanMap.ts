import * as THREE from "three";

export interface MapConfig {
  skyColor: number;
  fogColor: number;
  fogDensity: number;
  groundColor: number;
  ambient: number;
  sunIntensity: number;
  sunColor: number;
}

export class OceanMap {
  static config: MapConfig = {
    skyColor: 0x6fb5ff,
    fogColor: 0x9ed0ff,
    fogDensity: 0.0015,
    groundColor: 0x0c3b66,
    ambient: 0.5,
    sunIntensity: 1.1,
    sunColor: 0xfff2c4,
  };

  static build(scene: THREE.Scene) {
    scene.background = new THREE.Color(OceanMap.config.skyColor);
    scene.fog = new THREE.FogExp2(OceanMap.config.fogColor, OceanMap.config.fogDensity);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8000, 8000, 32, 32),
      new THREE.MeshStandardMaterial({
        color: OceanMap.config.groundColor,
        metalness: 0.2,
        roughness: 0.8,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -40;
    ground.receiveShadow = true;
    scene.add(ground);

    const amb = new THREE.AmbientLight(0xffffff, OceanMap.config.ambient);
    const sun = new THREE.DirectionalLight(OceanMap.config.sunColor, OceanMap.config.sunIntensity);
    sun.position.set(200, 400, 100);
    scene.add(amb, sun);

    return { ground, sun, amb };
  }
}
