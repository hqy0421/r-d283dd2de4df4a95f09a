export class DragTrail {
  constructor() {
    this.points = [];
    this.active = null;
  }

  get recorded() {
    return this.points.length > 0;
  }

  get dragging() {
    return this.active !== null;
  }

  begin(value) {
    const start = Number(value);
    if (!Number.isFinite(start)) return;
    this.active = { last: start, direction: 0, points: [start] };
  }

  track(value) {
    if (!this.active) return;
    const next = Number(value);
    if (!Number.isFinite(next)) return;
    const delta = next - this.active.last;
    if (delta === 0) return;
    const direction = Math.sign(delta);
    if (this.active.direction !== 0 && direction !== this.active.direction) {
      this.active.points.push(this.active.last);
    }
    this.active.direction = direction;
    this.active.last = next;
  }

  end() {
    if (!this.active) return false;
    const { points, last } = this.active;
    this.active = null;
    points.push(last);
    if (points.some(point => point !== points[0])) this.points = points;
    return true;
  }
}
