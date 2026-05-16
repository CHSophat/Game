export type WeatherKind = "clear" | "clouds" | "rain" | "thunder" | "snow";

export interface WeatherState {
  kind: WeatherKind;
  intensity: number; // 0..1
  windX: number;
  windZ: number;
  changedAt: number;
}

let current: WeatherState = {
  kind: "clear",
  intensity: 0,
  windX: 0,
  windZ: 0,
  changedAt: Date.now(),
};

export function getWeather(): WeatherState {
  return current;
}

export function rotateWeather(): WeatherState {
  const kinds: WeatherKind[] = ["clear", "clouds", "rain", "thunder", "snow"];
  current = {
    kind: kinds[Math.floor(Math.random() * kinds.length)],
    intensity: Math.random(),
    windX: (Math.random() - 0.5) * 5,
    windZ: (Math.random() - 0.5) * 5,
    changedAt: Date.now(),
  };
  return current;
}

// Rotate every 2 minutes
setInterval(rotateWeather, 120_000).unref?.();
