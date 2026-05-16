import * as THREE from "three";
import { SmallEnemy } from "../../game/enemies/SmallEnemy";
import { FastEnemy } from "../../game/enemies/FastEnemy";
import { HeavyBomber } from "../../game/enemies/HeavyBomber";
import { BossEnemy } from "../../game/enemies/BossEnemy";
import type { EnemyKind } from "../../types/Enemy";

type EnemyInstance = SmallEnemy | FastEnemy | HeavyBomber | BossEnemy;

export class EnemyManager {
  enemies: EnemyInstance[] = [];
  scene: THREE.Scene;
  spawnInterval: number;
  private spawnTimer = 0;
  enemyMix: EnemyKind[];
  bossSpawned = false;

  constructor(scene: THREE.Scene, spawnInterval = 2, enemyMix: EnemyKind[] = ["small", "fast", "bomber"]) {
    this.scene = scene;
    this.spawnInterval = spawnInterval;
    this.enemyMix = enemyMix;
  }

  update(dt: number, playerPos: THREE.Vector3, intervalOverride?: number) {
    const interval = intervalOverride ?? this.spawnInterval;
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawn(playerPos);
      this.spawnTimer = interval;
    }
    this.enemies = this.enemies.filter((e) => {
      if (!e.alive) {
        this.scene.remove(e.mesh);
        return false;
      }
      e.update(dt, playerPos);
      return true;
    });
  }

  spawnBoss(playerPos: THREE.Vector3) {
    if (this.bossSpawned) return null;
    const pos = playerPos.clone().add(new THREE.Vector3(0, 30, -200));
    const boss = new BossEnemy(pos);
    this.scene.add(boss.mesh);
    this.enemies.push(boss);
    this.bossSpawned = true;
    return boss;
  }

  private spawn(playerPos: THREE.Vector3) {
    const kind = this.enemyMix[Math.floor(Math.random() * this.enemyMix.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = 180 + Math.random() * 80;
    const pos = playerPos.clone().add(new THREE.Vector3(
      Math.cos(angle) * distance,
      (Math.random() - 0.3) * 40,
      Math.sin(angle) * distance,
    ));
    let enemy: EnemyInstance;
    switch (kind) {
      case "fast":   enemy = new FastEnemy(pos);   break;
      case "bomber": enemy = new HeavyBomber(pos); break;
      case "boss":   enemy = new BossEnemy(pos); this.bossSpawned = true; break;
      default:       enemy = new SmallEnemy(pos);
    }
    this.scene.add(enemy.mesh);
    this.enemies.push(enemy);
  }

  clear() {
    this.enemies.forEach((e) => this.scene.remove(e.mesh));
    this.enemies = [];
  }
}
