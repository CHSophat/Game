import * as THREE from "three";

export class NightSkyMap {
  static config = {
    skyColor: 0x05060c,
    fogColor: 0x0a0c18,
    fogDensity: 0.002,
    groundColor: 0x0a0a14,
    ambient: 0.15,
    sunIntensity: 0.3,
    sunColor: 0x8aa6ff,
  };

  static build(scene: THREE.Scene) {
    scene.background = new THREE.Color(NightSkyMap.config.skyColor);
    scene.fog = new THREE.FogExp2(NightSkyMap.config.fogColor, NightSkyMap.config.fogDensity);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8000, 8000),
      new THREE.MeshStandardMaterial({ color: NightSkyMap.config.groundColor, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -40;
    scene.add(ground);

    // Starfield
    const starGeom = new THREE.BufferGeometry();
    const positions: number[] = [];
    for (let i = 0; i < 2000; i++) {
      positions.push((Math.random() - 0.5) * 6000, Math.random() * 2000 + 400, (Math.random() - 0.5) * 6000);
    }
    starGeom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeom, new THREE.PointsMaterial({ color: 0xffffff, size: 1.5 }));
    scene.add(stars);

    scene.add(new THREE.AmbientLight(0x445566, NightSkyMap.config.ambient));
    const moon = new THREE.DirectionalLight(NightSkyMap.config.sunColor, NightSkyMap.config.sunIntensity);
    moon.position.set(-300, 400, -100);
    scene.add(moon);
    return { ground, stars, moon };
  }
}
