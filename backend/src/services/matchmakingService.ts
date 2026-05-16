type Player = { socketId: string; playerId: string; username: string; jet: string };

class MatchmakingService {
  private queues: Record<string, Player[]> = { pvp: [], team: [] };

  enqueue(mode: "pvp" | "team", player: Player): Player[] | null {
    const required = mode === "pvp" ? 2 : 4;
    const queue = this.queues[mode];
    if (queue.find((p) => p.playerId === player.playerId)) return null;
    queue.push(player);
    if (queue.length >= required) {
      const matched = queue.splice(0, required);
      return matched;
    }
    return null;
  }

  dequeue(playerId: string) {
    for (const mode of Object.keys(this.queues)) {
      this.queues[mode] = this.queues[mode].filter((p) => p.playerId !== playerId);
    }
  }
}

export const matchmaking = new MatchmakingService();
