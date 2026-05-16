import { SmokeTrail } from "./SmokeTrail";
import * as THREE from "three";

export class MissileTrail extends SmokeTrail {
  constructor(scene: THREE.Scene) {
    super(scene, 80, 0xffa55a);
  }
}
