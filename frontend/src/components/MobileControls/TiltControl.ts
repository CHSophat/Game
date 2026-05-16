export interface TiltInput { x: number; y: number }
export type TiltHandler = (v: TiltInput) => void;

export class TiltControl {
  private handler: TiltHandler;
  private bound = (e: DeviceOrientationEvent) => {
    const gamma = (e.gamma || 0) / 45;  // left/right
    const beta = ((e.beta || 0) - 30) / 45; // forward/back, centered on a held tilt
    this.handler({
      x: Math.max(-1, Math.min(1, gamma)),
      y: Math.max(-1, Math.min(1, beta)),
    });
  };

  constructor(handler: TiltHandler) { this.handler = handler; }

  async start() {
    const anyDOE = (window as any).DeviceOrientationEvent;
    if (anyDOE?.requestPermission) {
      try { await anyDOE.requestPermission(); } catch { return false; }
    }
    window.addEventListener("deviceorientation", this.bound);
    return true;
  }

  stop() { window.removeEventListener("deviceorientation", this.bound); }
}
