import * as THREE from "three";

export class SmokeTrail {
  private points: THREE.Points;
  private positions: Float32Array;
  private alphas: Float32Array;
  private capacity: number;
  private cursor = 0;
  scene: THREE.Scene;

  constructor(scene: THREE.Scene, capacity = 200, color = 0xaaaaaa) {
    this.scene = scene;
    this.capacity = capacity;
    this.positions = new Float32Array(capacity * 3);
    this.alphas = new Float32Array(capacity);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    const mat = new THREE.PointsMaterial({ color, size: 0.8, transparent: true, opacity: 0.6 });
    this.points = new THREE.Points(geom, mat);
    scene.add(this.points);
  }

  emit(pos: THREE.Vector3) {
    const i = (this.cursor % this.capacity) * 3;
    this.positions[i] = pos.x; this.positions[i + 1] = pos.y; this.positions[i + 2] = pos.z;
    this.alphas[this.cursor % this.capacity] = 1;
    this.cursor++;
    (this.points.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose() {
    this.scene.remove(this.points);
    this.points.geometry.dispose();
    (this.points.material as THREE.Material).dispose();
  }
}
