import axios from "axios";
import { usePlayerStore } from "../store/playerStore";

const baseURL = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const token = usePlayerStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const Auth = {
  register: (data: { username: string; email: string; password: string }) =>
    api.post("/auth/register", data).then((r) => r.data),
  login: (data: { username: string; password: string }) =>
    api.post("/auth/login", data).then((r) => r.data),
};

export const Players = {
  me: () => api.get("/players/me").then((r) => r.data),
  selectJet: (jetName: string) =>
    api.post("/players/select-jet", { jetName }).then((r) => r.data),
};

export const Leaderboard = {
  top: (mode?: string) =>
    api.get("/leaderboard", { params: { mode } }).then((r) => r.data),
  submit: (data: { points: number; mode: string; kills: number; survivedSeconds: number }) =>
    api.post("/leaderboard", data).then((r) => r.data),
};

export const Upgrades = {
  list: () => api.get("/upgrades").then((r) => r.data),
  purchase: (jetName: string, type: string) =>
    api.post("/upgrades/purchase", { jetName, type }).then((r) => r.data),
};

export const Missions = {
  list: () => api.get("/missions").then((r) => r.data),
  complete: (data: {
    missionId: string;
    victory: boolean;
    kills: number;
    durationSeconds: number;
    score: number;
  }) => api.post("/missions/complete", data).then((r) => r.data),
  claimDaily: () => api.post("/missions/daily-reward").then((r) => r.data),
};
