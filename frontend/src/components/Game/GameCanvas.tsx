import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

import { useGameStore } from "../../store/gameStore";
import { JETS } from "../../types/Jet";

import { PlayerJet } from "./PlayerJet";
import { EnemyManager } from "./EnemyManager";
import { ShootingSystem } from "./ShootingSystem";
import { MissileLock } from "./MissileLock";
import { Powerups } from "./Powerups";

import { OceanMap } from "../../game/scenes/OceanMap";
import { DesertMap } from "../../game/scenes/DesertMap";
import { SnowMap } from "../../game/scenes/SnowMap";
import { CityMap } from "../../game/scenes/CityMap";
import { NightSkyMap } from "../../game/scenes/NightSkyMap";

import { WeatherSystem } from "../../game/systems/WeatherSystem";
import { FuelSystem } from "../../game/systems/FuelSystem";
import { SlowMotion } from "../../game/systems/SlowMotion";
import { spawnExplosion, updateExplosion, ExplosionFx } from "../../game/effects/Explosion";

import { HealthBar } from "../UI/HealthBar";
import { AmmoCounter } from "../UI/AmmoCounter";
import { RadarMinimap, Blip } from "../UI/RadarMinimap";
import { KillCombo } from "../UI/KillCombo";
import { RewardPopup, RewardEvent } from "../UI/RewardPopup";
import { TouchJoystick } from "../MobileControls/TouchJoystick";
import { FireButton } from "../MobileControls/FireButton";

import { useAudio } from "../../hooks/useAudio";
import { Leaderboard } from "../../services/api";
import { spawnIntervalFor, DEFAULT_SURVIVAL } from "../../modes/SurvivalMode";

function pickMap(name: string) {
  switch (name) {
    case "desert":   return DesertMap;
    case "snow":     return SnowMap;
    case "city":     return CityMap;
    case "nightsky": return NightSkyMap;
    default:         return OceanMap;
  }
}

const isTouch = typeof window !== "undefined" && ("ontouchstart" in window);

export function GameCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { selectedJet, selectedMap, mode, setScreen, setFinalScore } = useGameStore();

  // overlay state
  const [hp, setHp] = useState(JETS[selectedJet].armor);
  const [missiles, setMissiles] = useState(JETS[selectedJet].missileCapacity);
  const [fuelRatio, setFuelRatio] = useState(1);
  const [blips, setBlips] = useState<Blip[]>([]);
  const [combo, setCombo] = useState(0);
  const [rewards, setRewards] = useState<RewardEvent[]>([]);
  const [score, setScore] = useState(0);
  const [kills, setKills] = useState(0);

  const inputRef = useRef({ x: 0, y: 0, boost: false, firing: false, missile: false, bomb: false });
  const audio = useAudio();

  useEffect(() => {
    const mount = mountRef.current!;
    const w = mount.clientWidth, h = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(70, w / h, 0.1, 4000);

    pickMap(selectedMap).build(scene);
    const weather = new WeatherSystem(scene);
    weather.setKind("clouds");

    const player = new PlayerJet(JETS[selectedJet]);
    player.group.position.set(0, 30, 0);
    scene.add(player.group);

    const shooting = new ShootingSystem(scene, JETS[selectedJet].missileCapacity);
    const enemies = new EnemyManager(scene, 2.0, ["small", "fast", "bomber"]);
    const lock = new MissileLock();
    const powerups = new Powerups(scene);
    const fuel = new FuelSystem(100);
    const slowMo = new SlowMotion();
    const explosions: ExplosionFx[] = [];

    audio.play("music", { volume: 0.25, loop: true });
    audio.play("engine", { volume: 0.15, loop: true });

    // Camera offset
    const camOffset = new THREE.Vector3(0, 5, 18);

    // ============================== INPUT ==============================
    const keys: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.code] = true;
      if (e.code === "KeyR" && lock.target && lock.ready()) {
        const fired = shooting.fireMissile(player.group.position.clone(), player.forward(), (lock.target as any).mesh);
        if (fired) { setMissiles(shooting.missiles.ammo); audio.play("missile"); }
      }
      if (e.code === "KeyB") {
        shooting.dropBomb(player.group.position.clone(), player.forward());
      }
      if (e.code === "KeyL") {
        shooting.fireLaser(player.group.position.clone(), player.forward());
      }
      if (e.code === "Escape") setScreen("menu");
    };
    const onKeyUp = (e: KeyboardEvent) => { keys[e.code] = false; };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let elapsed = 0;
    let comboTimer = 0;
    let comboCount = 0;
    let killCount = 0;
    let scoreVal = 0;

    function pushReward(text: string) {
      setRewards((r) => [...r.slice(-4), { id: Date.now() + Math.random(), text }]);
    }

    // ============================== LOOP ==============================
    let raf = 0;
    let lastT = performance.now();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = performance.now();
      const realDt = Math.min((t - lastT) / 1000, 0.05);
      lastT = t;
      const dt = slowMo.update(realDt);
      elapsed += dt;

      // ----- Input → player rotation -----
      const yawSpeed = 1.4, pitchSpeed = 1.1, rollSpeed = 1.5;
      const ax = (keys["KeyA"] ? -1 : 0) + (keys["KeyD"] ? 1 : 0) + inputRef.current.x;
      const ay = (keys["KeyW"] ? -1 : 0) + (keys["KeyS"] ? 1 : 0) + inputRef.current.y;
      const roll = (keys["KeyQ"] ? -1 : 0) + (keys["KeyE"] ? 1 : 0);
      player.group.rotateY(-ax * yawSpeed * dt);
      player.group.rotateX(ay * pitchSpeed * dt);
      player.group.rotateZ(-roll * rollSpeed * dt);

      // Boost
      player.boost = (keys["ShiftLeft"] || inputRef.current.boost) && !fuel.empty;
      fuel.consume(dt, player.boost);
      setFuelRatio(fuel.ratio);

      // Continuous gun fire
      if (keys["Space"] || inputRef.current.firing) {
        const muzzle = player.group.position.clone().add(player.forward().multiplyScalar(3));
        shooting.fireGun(muzzle, player.forward());
      }

      player.update(dt);

      // ----- Lock-on -----
      lock.update(dt, enemies.enemies, player.group.position, player.forward());

      // ----- Enemies -----
      const interval = mode === "survival" ? spawnIntervalFor(DEFAULT_SURVIVAL, elapsed) : 2.5;
      enemies.update(dt, player.group.position, interval);

      // Enemy fire & boss spawn
      enemies.enemies.forEach((e) => {
        if (e.shouldShoot && e.shouldShoot()) {
          const dir = player.group.position.clone().sub(e.mesh.position).normalize();
          shooting.fireGun(e.mesh.position.clone(), dir, "enemy");
        }
      });
      if (mode === "mission" && elapsed > 60 && !enemies.bossSpawned) {
        enemies.spawnBoss(player.group.position);
      }

      // Powerups (occasional spawn)
      if (Math.random() < dt * 0.15) {
        const offs = new THREE.Vector3((Math.random() - 0.5) * 150, (Math.random() - 0.3) * 40, (Math.random() - 0.5) * 150);
        powerups.spawn(player.group.position.clone().add(offs));
      }
      powerups.update(dt, player.group.position, (kind) => {
        if (kind === "health") { player.hp = Math.min(player.jet.armor, player.hp + 30); setHp(player.hp); }
        if (kind === "missile") { shooting.missiles.reload(2); setMissiles(shooting.missiles.ammo); }
        if (kind === "fuel") { fuel.refuel(40); }
        if (kind === "shield") { player.hp = Math.min(player.jet.armor, player.hp + 15); setHp(player.hp); }
        pushReward(`+ ${kind.toUpperCase()}`);
      });

      // ----- Projectile collision -----
      shooting.update(dt);
      shooting.bullets.forEach((b: any) => {
        if (b.owner === "player") {
          for (const e of enemies.enemies) {
            if (!e.alive) continue;
            if (e.mesh.position.distanceTo(b.mesh.position) < 3) {
              const died = e.damage(b.damage);
              if (died) {
                explosions.push(spawnExplosion(scene, e.mesh.position));
                audio.play("explosion");
                killCount++; setKills(killCount);
                comboCount++; comboTimer = 1.5;
                setCombo(comboCount);
                scoreVal += e.stats.scoreReward * (1 + comboCount * 0.1);
                setScore(Math.floor(scoreVal));
                pushReward(`+${e.stats.scoreReward} ${e.stats.kind.toUpperCase()}`);
              }
              b.ttl = 0;
              break;
            }
          }
        } else {
          // enemy projectile hitting player
          if (player.group.position.distanceTo(b.mesh.position) < 3) {
            const dead = player.damage(b.damage);
            setHp(Math.max(0, player.hp));
            audio.play("alarm", { volume: 0.4 });
            b.ttl = 0;
            if (dead) endGame(false);
          }
        }
        if (b.isBomb && b.mesh.position.y < -30) {
          // bomb blast
          const blastPos = b.mesh.position.clone();
          explosions.push(spawnExplosion(scene, blastPos, 2.5));
          for (const e of enemies.enemies) {
            if (!e.alive) continue;
            if (e.mesh.position.distanceTo(blastPos) < 35) {
              if (e.damage(b.damage)) {
                killCount++; setKills(killCount);
                scoreVal += e.stats.scoreReward; setScore(Math.floor(scoreVal));
              }
            }
          }
          b.ttl = 0;
        }
      });

      // ----- Explosions -----
      for (let i = explosions.length - 1; i >= 0; i--) {
        if (updateExplosion(explosions[i], dt)) {
          scene.remove(explosions[i].group);
          explosions.splice(i, 1);
        }
      }

      // ----- Combo timer -----
      comboTimer -= dt;
      if (comboTimer <= 0 && comboCount > 0) { comboCount = 0; setCombo(0); }

      // ----- Weather -----
      weather.update(dt, player.group.position);

      // ----- Camera -----
      const camTarget = player.group.localToWorld(camOffset.clone());
      camera.position.lerp(camTarget, 0.18);
      camera.lookAt(player.group.position);

      // ----- Radar blips -----
      const playerWorld = player.group.position;
      const blipList: Blip[] = enemies.enemies.map((e) => ({
        x: e.mesh.position.x - playerWorld.x,
        z: e.mesh.position.z - playerWorld.z,
        kind: (e.stats.kind === "boss" ? "boss" : "enemy") as Blip["kind"],
      }));
      blipList.push({ x: 0, z: 0, kind: "player" });
      setBlips(blipList);

      renderer.render(scene, camera);
    };
    tick();

    function endGame(victory: boolean) {
      cancelAnimationFrame(raf);
      setFinalScore(Math.floor(scoreVal));
      Leaderboard.submit({
        points: Math.floor(scoreVal),
        mode,
        kills: killCount,
        survivedSeconds: Math.floor(elapsed),
      }).catch(() => null);
      setTimeout(() => setScreen("gameover"), 600);
    }

    // ----- Resize -----
    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      enemies.clear();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      audio.stopMusic();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={mountRef} style={{ position: "relative", width: "100%", height: "100%" }}>
      <HealthBar value={hp} max={JETS[selectedJet].armor} />
      <AmmoCounter missiles={missiles} fuel={fuelRatio} />
      <RadarMinimap blips={blips} />
      <KillCombo combo={combo} />
      <RewardPopup events={rewards} />
      <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", fontSize: 24, fontWeight: 700, color: "#ffcc55" }}>
        SCORE {score} <span style={{ opacity: 0.6, fontSize: 14 }}>| K {kills}</span>
      </div>
      {isTouch && (
        <>
          <TouchJoystick onChange={(v) => { inputRef.current.x = v.x; inputRef.current.y = v.y; }}/>
          <FireButton label="FIRE"    color="#e24a4a" onPress={() => { inputRef.current.firing = true; setTimeout(() => inputRef.current.firing = false, 120); }} bottom={140} right={32}/>
          <FireButton label="MSL"     color="#ffcc55" onPress={() => window.dispatchEvent(new KeyboardEvent("keydown", { code: "KeyR" }))} bottom={60} right={32}/>
          <FireButton label="BOOST"   color="#3b82f6" onPress={() => { inputRef.current.boost = !inputRef.current.boost; }} bottom={60} right={130}/>
        </>
      )}
    </div>
  );
}
