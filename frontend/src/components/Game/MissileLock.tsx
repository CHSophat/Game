import * as THREE from "three";

export interface LockCandidate {
  mesh: THREE.Object3D;
  alive: boolean;
}

export class MissileLock {
  target: LockCandidate | null = null;
  progress = 0;
  lockTime = 1.2;

  update(dt: number, candidates: LockCandidate[], origin: THREE.Vector3, forward: THREE.Vector3) {
    // Pick the closest enemy within a forward cone of 30°.
    let best: LockCandidate | null = null;
    const minDot = Math.cos((Math.PI / 180) * 30);
    let bestDist = Infinity;
    for (const c of candidates) {
      if (!c.alive) continue;
      const v = c.mesh.position.clone().sub(origin);
      const dist = v.length();
      const dot = v.normalize().dot(forward);
      if (dot >= minDot && dist < bestDist) {
        best = c;
        bestDist = dist;
      }
    }
    if (best && this.target && best.mesh === this.target.mesh) {
      this.progress = Math.min(1, this.progress + dt / this.lockTime);
    } else if (best) {
      this.target = best;
      this.progress = 0;
    } else {
      this.target = null;
      this.progress = 0;
    }
  }

  ready() {
    return this.target !== null && this.progress >= 1;
  }
}
