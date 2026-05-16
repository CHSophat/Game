import { useEffect, useRef } from "react";
import { useGameStore } from "../store/gameStore";

type SfxName = "engine" | "missile" | "explosion" | "alarm" | "music";

const SOURCES: Record<SfxName, string> = {
  engine:    "/sounds/engine.mp3",
  missile:   "/sounds/missile.mp3",
  explosion: "/sounds/explosion.mp3",
  alarm:     "/sounds/alarm.mp3",
  music:     "/sounds/music.mp3",
};

export function useAudio() {
  const { soundOn, musicOn } = useGameStore();
  const cacheRef = useRef<Record<string, HTMLAudioElement>>({});
  const musicRef = useRef<HTMLAudioElement | null>(null);

  function play(name: SfxName, opts: { volume?: number; loop?: boolean } = {}) {
    if (!soundOn && name !== "music") return;
    if (!musicOn && name === "music") return;
    let audio = cacheRef.current[name];
    if (!audio) {
      audio = new Audio(SOURCES[name]);
      cacheRef.current[name] = audio;
    }
    audio.volume = opts.volume ?? 0.6;
    audio.loop = opts.loop ?? false;
    try { audio.currentTime = 0; } catch { /* ignore */ }
    audio.play().catch(() => { /* autoplay blocked until user interaction */ });
    if (name === "music") musicRef.current = audio;
  }

  function stopMusic() {
    musicRef.current?.pause();
  }

  useEffect(() => {
    if (!musicOn) stopMusic();
  }, [musicOn]);

  return { play, stopMusic };
}
