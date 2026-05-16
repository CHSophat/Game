export class FuelSystem {
  max: number;
  current: number;
  cruiseUse = 0.6;   // units / sec
  boostUse = 3.0;

  constructor(max = 100) { this.max = max; this.current = max; }

  consume(dt: number, boosting: boolean) {
    this.current -= dt * (boosting ? this.boostUse : this.cruiseUse);
    if (this.current < 0) this.current = 0;
  }

  refuel(amount: number) {
    this.current = Math.min(this.max, this.current + amount);
  }

  get ratio() { return this.current / this.max; }
  get empty() { return this.current <= 0; }
}
