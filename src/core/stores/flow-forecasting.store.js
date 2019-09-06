import { getZeroArray } from 'core/helpers/common';

export default class FlowForecastingStore {
  getGrowthChange = (currentValue = 0, previousValue = 0) => {
    const type = previousValue > 0 ? 'percent' : 'flat';
    const value =
      type === 'percent'
        ? currentValue / previousValue - 1
        : currentValue - previousValue;
    return { type, value };
  };

  adjustLength = source => {
    const keys = Object.keys(source);
    const maxKeyIndex = keys.reduce(
      (maxI, key, i, arr) =>
        source[key].length > source[arr[maxI]].length ? i : maxI,
      0
    );
    const maxSize = source[keys[maxKeyIndex]].length;
    return this.applyLength(source, maxSize);
  };

  applyLength = (source, size) => {
    const keys = Object.keys(source);
    const target = {};
    keys.forEach(key => {
      let values = source[key];
      const diff = size - values.length;
      // trim array if array size is bigger than target size
      values = diff < 0 ? values.slice(0, size) : values;
      // normalize zeros, create a copy with normalized numbers.
      values = values.map(v => v || 0);
      if (diff > 0) {
        // append zeros
        values = [...values, ...getZeroArray(diff)];
      }
      target[key] = values;
    });
    return target;
  };

  applyGrowth = (source, index, value, preserveGrowth) => {
    function calculateNewValue(data, value) {
      const newValue =
        data.type === 'percent' ? value * (1 + data.value) : value + data.value;
      // round to 3 decimal digits
      return Math.round(newValue * 1000) / 1000;
    }
    const diff = Math.max(0, index - source.length + 1);
    // right pad with zeros if changing index is out of the array bounds.
    // Typically happens when project forecast years is increased and user changes forecast data in later years
    const growth = [...source, ...getZeroArray(diff)];
    if (preserveGrowth) {
      const currentValue = growth[index];
      // capture the existing growth ratios for p[index + 1] and up.
      // note that p[index] is skipped because we already have the new value for it
      const growthChangeProfile = growth
        .slice(index + 1) // capture
        .map((v, i, arr) =>
          this.getGrowthChange(v, i === 0 ? currentValue : arr[i - 1])
        );

      return [
        ...growth.slice(0, index),
        ...growthChangeProfile.reduce(
          (acc, curr, i) => {
            const newValue = calculateNewValue(curr, acc[i]);
            acc.push(newValue);
            return acc;
          },
          [value]
        )
      ];
    }
    growth[index] = value; // change cell data in row.
    return growth;
  };
}
