import * as THREE from "three";

export class CityMap {
  static config = {
    skyColor: 0x808a96,
    fogColor: 0x6e7782,
    fogDensity: 0.003,
    groundColor: 0x303030,
    ambient: 0.4,
    sunIntensity: 0.9,
    sunColor: 0xffe6b3,
  };

  static build(scene: THREE.Scene) {
    scene.background = new THREE.Color(CityMap.config.skyColor);
    scene.fog = new THREE.FogExp2(CityMap.config.fogColor, CityMap.config.fogDensity);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8000, 8000),
      new THREE.MeshStandardMaterial({ color: CityMap.config.groundColor, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -40;
    scene.add(ground);

    const buildings = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x4d4d4d });
    for (let i = 0; i < 80; i++) {
      const w = 20 + Math.random() * 30;
      const h = 40 + Math.random() * 120;
      const d = 20 + Math.random() * 30;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      b.position.set((Math.random() - 0.5) * 2000, h / 2 - 40, (Math.random() - 0.5) * 2000);
      buildings.add(b);
    }
    scene.add(buildings);

    scene.add(new THREE.AmbientLight(0xffffff, CityMap.config.ambient));
    const sun = new THREE.DirectionalLight(CityMap.config.sunColor, CityMap.config.sunIntensity);
    sun.position.set(200, 600, 200);
    scene.add(sun);
    return { ground, sun, buildings };
  }
}
