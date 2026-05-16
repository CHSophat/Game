// Boss drone support — orchestrates AI drone waves during boss fights.
export interface DroneWave {
  count: number;
  intervalMs: number;
  hpPerDrone: number;
}

export function planDroneWaves(bossLevel: number): DroneWave[] {
  const waves: DroneWave[] = [];
  for (let i = 1; i <= bossLevel; i++) {
    waves.push({ count: 2 + i, intervalMs: 8000 - i * 500, hpPerDrone: 20 + i * 5 });
  }
  return waves;
}
