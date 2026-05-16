export interface ReplayFrame {
  t: number;
  px: number; py: number; pz: number;
  rx: number; ry: number; rz: number;
}

export class ReplaySystem {
  frames: ReplayFrame[] = [];
  recording = false;
  startedAt = 0;

  start() {
    this.frames = [];
    this.recording = true;
    this.startedAt = performance.now();
  }
  stop() { this.recording = false; }

  capture(frame: Omit<ReplayFrame, "t">) {
    if (!this.recording) return;
    this.frames.push({ t: (performance.now() - this.startedAt) / 1000, ...frame });
  }

  export(): string { return JSON.stringify(this.frames); }
}
