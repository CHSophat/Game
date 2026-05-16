import { getSocket } from "../services/socket";

export type MultiplayerKind = "pvp" | "team";

export interface MatchInfo {
  roomId: string;
  mode: MultiplayerKind;
  players: { playerId: string; username: string; jet: string }[];
}

export function joinQueue(mode: MultiplayerKind, jet: string) {
  const s = getSocket();
  s.emit("queue:join", { mode, jet });
}

export function leaveQueue() {
  getSocket().emit("queue:leave");
}

export function sendState(roomId: string, state: any) {
  getSocket().emit("state:update", { roomId, state });
}

export function reportKill(roomId: string, victimId: string, weapon: string) {
  getSocket().emit("kill", { roomId, victimId, weapon });
}

export function endMatch(roomId: string, kills: number, survivedSeconds: number, victory: boolean) {
  getSocket().emit("match:end", { roomId, kills, survivedSeconds, victory });
}
