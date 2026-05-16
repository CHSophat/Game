import * as THREE from "three";

export type WeatherKind = "clear" | "clouds" | "rain" | "thunder" | "snow";

export class WeatherSystem {
  scene: THREE.Scene;
  kind: WeatherKind = "clear";
  private group = new THREE.Group();
  private rain?: THREE.Points;
  private snow?: THREE.Points;
  private clouds?: THREE.Group;
  private thunderTimer = 0;
  private flash?: THREE.PointLight;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    scene.add(this.group);
  }

  setKind(kind: WeatherKind) {
    this.kind = kind;
    this.group.clear();

    if (kind === "rain") this.buildPrecip(0x6677aa, 2000);
    if (kind === "snow") this.buildPrecip(0xffffff, 1500);
    if (kind === "clouds") this.buildClouds();
    if (kind === "thunder") {
      this.buildPrecip(0x4455aa, 2500);
      this.flash = new THREE.PointLight(0xffffff, 0, 400);
      this.group.add(this.flash);
    }
  }

  private buildPrecip(color: number, count: number) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 600;
      positions[i * 3 + 1] = Math.random() * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 600;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pts = new THREE.Points(geom, new THREE.PointsMaterial({ color, size: 0.4 }));
    if (this.kind === "rain" || this.kind === "thunder") this.rain = pts;
    else this.snow = pts;
    this.group.add(pts);
  }

  private buildClouds() {
    this.clouds = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xeeeeee, transparent: true, opacity: 0.8 });
    for (let i = 0; i < 12; i++) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(20 + Math.random() * 10, 8, 8), mat);
      c.position.set((Math.random() - 0.5) * 400, 80 + Math.random() * 40, (Math.random() - 0.5) * 400);
      this.clouds.add(c);
    }
    this.group.add(this.clouds);
  }

  update(dt: number, playerPos: THREE.Vector3) {
    this.group.position.set(playerPos.x, 0, playerPos.z);

    if (this.rain) {
      const pos = this.rain.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] -= 60 * dt;
        if (arr[i] < -40) arr[i] = 200;
      }
      pos.needsUpdate = true;
    }
    if (this.snow) {
      const pos = this.snow.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] -= 8 * dt;
        if (arr[i] < -40) arr[i] = 200;
      }
      pos.needsUpdate = true;
    }
    if (this.kind === "thunder" && this.flash) {
      this.thunderTimer -= dt;
      if (this.thunderTimer <= 0) {
        this.flash.intensity = 6;
        this.thunderTimer = 4 + Math.random() * 5;
      } else {
        this.flash.intensity = Math.max(0, this.flash.intensity - dt * 12);
      }
    }
  }
}
