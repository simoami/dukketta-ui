import { isObservableObject, toJS } from 'mobx';

export function isLocal() {
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    return true;
  }
  // todo add check for local.*
  return false;
}

export function copy(obj, include=[], exclude=[]) {

  return Object.keys(obj || {}).reduce((target, k) => {

    if (exclude.length) {
      if (exclude.indexOf(k) < 0) target[k] = obj[k];
    } else if (include.indexOf(k) > -1) target[k] = obj[k];
    return target;
  }, {});
}

export function isFunction(functionToCheck) {
  let getType = {};
  return functionToCheck && getType.toString.call(functionToCheck) === '[object Function]';
}

export function isKeyPrintable(keycode) {
  return (
    (keycode > 47 && keycode < 58) || // number keys
    keycode === 32 || keycode === 13 || // spacebar & return key(s) (if you want to allow carriage returns)
    (keycode > 64 && keycode < 91) || // letter keys
    (keycode > 95 && keycode < 112) || // numpad keys
    (keycode > 185 && keycode < 193) || // ;=,-./` (in order)
    (keycode > 218 && keycode < 223) // [\]' (in order)
  );
}

export function isCtrlKeyHeldDown(e) {
  return (e.ctrlKey === true || e.metaKey === true) && e.key !== 'Control';
}

export function toJson(value) {
  if (isObservableObject(value)) {
    return toJS(value);
  }
  return value;
}

export function handleResponse(response) {
  if (!response.ok) {
    const error = new Error(response.statusText);
    error.statusCode = response.status;
    return Promise.reject(error);
  }

  if (response.status === 204 || response.status === 205) {
    return Promise.resolve(null);
  }

  return response.json()
    .then((json) => {

      if (json && json.error) {
        return Promise.reject(json.error);
      }
      return json;
    })
    .catch( err => {
      console.log(err);
      const error = new Error(err.message);
      error.statusCode = err.status || response.status;
      return Promise.reject(error);
    });
}


/**
 * Helper to get the document object.
 *
 * @public
 */
export function getDocument(rootElement) {
  return rootElement && rootElement.ownerDocument ? rootElement.ownerDocument : document;
}

/**
 * Gets the rtl state of the page (returns true if in rtl.)
 */

// Default to undefined so that we initialize on first read.
let _isRTL;

export function getRTL() {
  if (_isRTL === undefined) {

    let doc = getDocument();
    if (_isRTL === undefined && doc) {
      _isRTL = doc.documentElement.getAttribute('dir') === 'rtl';
    }
  }
  return !!_isRTL;
}


/**
 * Omit specific props from a props object. Useful when passing props to nested component
 * Example:
 *    <WrappedComponent
 *      {...omit(this.props, 'excludeProp1', 'excludeProp2')}
 *    />
 */
export function omit(obj, ...keysToOmit) {
  return Object.keys(obj).reduce((acc, key) => {
    if (keysToOmit.indexOf(key) === -1) acc[key] = obj[key];
    return acc;
  }, {});
}

export function monthsBetween( date1, date2 ) {
  // Get 1 month in milliseconds
  const oneMonth = 1000 * 60 * 60 * 24 * 31;

  // Convert both dates to milliseconds
  const date1Ms = date1.getTime();
  const date2Ms = date2.getTime();

  // Calculate the difference in milliseconds
  const differenceMs = date2Ms - date1Ms;

  // Convert back to days and return
  return Math.round(differenceMs / oneMonth);
}

/**
 * Parses a date string in iso format to a date object
 * @param value
 * @returns {Date}
 */
export function parseDate(value) {
  const d = value.split(/\D/);
  return new Date(d[0], d[1]-1, d[2]);
}

/**
 * Return iso like date string without the time portion
 * @param date
 * @param offset in months
 * @returns {string}
 */
export function stringDateWithOffset(date, offset = 0) {
  date.setMonth(date.getMonth() + offset);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  return `${year}-${month > 9 ? month : '0' + month}-01`;
}

/**
 * retuns an array filled with [start, start+1,...start + length]
 * @param start
 * @param length
 * @returns {*[]}
 */
export function numberRange(start, length) {
  return Array.from({ length }, (v, k) => k + start);
}

/**
 * Generate an array of zero values
 * @param {number} size The size of the array to generate
 * @returns {number[]}
 */
export function getZeroArray(size) {
  return Array.apply(null, new Array(size)).map(Number.prototype.valueOf, 0);
}

/**
 * Sums the elements of a given array and return the total
 * @param {array} list The list to sum up
 * @returns {number} The total of the sum
 */
export function sumList(list = []) {
  return list.reduce((a, b) => a + b, 0);
}