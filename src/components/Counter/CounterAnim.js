/**
 * Usage example
 *
 *
 const el = document.getElementById('value');

 const counter = new Counter({
  cb: (val) => {
    el.innerHTML = val;
  },
  start: 1000,
  end: 1025
});

 counter.start();

 */
export default class CounterAnim {

  constructor(params) {
    this.cb = params.cb;
    this.startValue = params.start || 0;
    this.endValue = params.end || 0;
    this.duration = params.duration || 2000;
    this.easingFn = params.easingFn || this.easeOutExpo;
  }

  defaultEasingFn(t) {
    const startVal = this.startValue;

    if (this._range < 0) {
      // count down
      return startVal - this.easingFn(t - this._startTime, 0, - this._range, this.duration);
    } else {
      return this.easingFn(t - this._startTime, startVal, this._range, this.duration);
    }
  }
  // Robert Penner's easeOutExpo
  // t: current time, b: begInnIng value, c: change In value, d: duration
  easeOutExpo(t, b, c, d) {
    return c * (-Math.pow(2, -10 * t / d) + 1) * 1024 / 1023 + b;
  }

  start() {
    // assumes integer values for start and end
    if (this.timer) {
      clearInterval(this.timer);
    }

    this._range = this.endValue - this.startValue;
    // no timer shorter than 50ms (not really visible any way)
    const minTimer = 50;
    // calc step time to show all interediate values
    let stepTime = Math.abs(Math.floor(this.duration / this._range));

    // never go below minTimer
    stepTime = Math.max(stepTime, minTimer);

    // get current time and calculate desired end time
    this._startTime = new Date().getTime();
    this._endTime = this._startTime + this.duration;

    this.timer = setInterval(this.run.bind(this), stepTime);
    this.run();
  }

  update(end) {
    this.startValue = this.endValue;
    this.endValue = end;
    this.start();
  }

  getValueFromRemaining(v) {
    return Math.round(this.endValue - (v * this._range));
  }

  run() {
    const now = new Date().getTime();
    const remaining = Math.max((this._endTime - now) / this.duration, 0);
    let value = this.getValueFromRemaining(remaining);
    let animValue = this.defaultEasingFn(now);
    if (value === this.endValue) {
      animValue = value;
      clearInterval(this.timer);
    }
    if (typeof this.cb === 'function') {
      this.cb(animValue, value);
    }
  }
}
