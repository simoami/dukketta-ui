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

import { easing, tween } from 'popmotion';

export default class CounterAnim {

  constructor(params) {
    this.cb = params.cb;
    this.startValue = params.start || 0;
    this.endValue = params.end || 0;
    this.duration = params.duration || 2000;
    this.easingFn = params.easingFn || easing.cubicBezier(0.3, 1, 0, 1);
  }

  start() {

    tween({
      from: this.startValue,
      to: this.endValue,
      duration: this.duration,
      ease: this.easingFn
      // elapsed: 500,
    }).start(this.cb);
  }

  update(newEndValue) {
    if (newEndValue === this.endValue) return;
    this.startValue = this.endValue;
    this.endValue = newEndValue;
    this.start();
  }
}
