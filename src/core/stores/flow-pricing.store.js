import { getZeroArray } from 'core/helpers/common';

export default class FlowPricingStore {
  adjustLength = pricing => {
    const keys = Object.keys(pricing);
    const maxKeyIndex = keys.reduce(
      (maxI, key, i, arr) =>
        pricing[key].length > pricing[arr[maxI]].length ? i : maxI,
      0
    );
    const maxSize =
      Math.floor((pricing[keys[maxKeyIndex]].length - 1) / 12) + 1;
    return this.applyLength(pricing, maxSize);
  };

  applyLength = (source, size) => {
    const keys = Object.keys(source);
    const target = {};
    keys.forEach(key => {
      const months = source[key].length;
      const diff = size * 12 - months;
      if (diff === 0) {
        target[key] = source[key].slice();
      } else if (diff > 0) {
        // append zeros
        target[key] = source[key].concat(getZeroArray(diff));
      } else {
        // trim arrays
        target[key] = source[key].slice(0, months + diff);
      }
    });
    return target;
  };

  getYears = pricing => {
    const keys = Object.keys(pricing);
    const months = keys.reduce((x, k) => Math.max(x, pricing[k].length), 0);
    return Math.ceil(months / 12);
  };

  generateSchedule = (
    start,
    paymentLength,
    paymentFrequency,
    totalAmount,
    preserveDecimals
  ) => {
    const totalLength = start + paymentLength;
    const schedule = getZeroArray(totalLength);
    const rawAmount = totalAmount / (paymentLength / paymentFrequency);
    const amount = preserveDecimals
      ? Math.floor(rawAmount * 100) / 100
      : Math.floor(rawAmount);
    let cumulativeAmount = 0;
    let i = start;

    for (; i < totalLength; i += paymentFrequency) {
      cumulativeAmount += amount;
      schedule[i] = amount;
    }
    // adjust the last payment
    if (cumulativeAmount !== totalAmount && schedule.length > 1) {
      const last = i - paymentFrequency;
      schedule[last] =
        Math.round((schedule[last] + totalAmount - cumulativeAmount) * 100) /
        100;
    }
    return schedule;
  };
}
