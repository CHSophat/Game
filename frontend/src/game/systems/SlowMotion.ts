export class SlowMotion {
  scale = 1;
  remaining = 0;

  trigger(duration = 1.5, scale = 0.35) {
    this.scale = scale;
    this.remaining = duration;
  }

  update(realDt: number): number {
    if (this.remaining > 0) {
      this.remaining -= realDt;
      if (this.remaining <= 0) this.scale = 1;
    }
    return realDt * this.scale;
  }
}
