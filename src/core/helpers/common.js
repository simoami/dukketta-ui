import { isObservableObject, toJS } from 'mobx'
import { formatDistanceToNow as formatDistanceToNowFn, format as formatFn, parseISO } from 'date-fns'

export function isLocal() {
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    return true
  }
  // todo add check for local.*
  return false
}

export function copy(obj, include = [], exclude = []) {
  return Object.keys(obj || {}).reduce((target, k) => {
    if (exclude.length) {
      if (exclude.indexOf(k) < 0) target[k] = obj[k]
    } else if (include.indexOf(k) > -1) target[k] = obj[k]
    return target
  }, {})
}

export function isFunction(functionToCheck) {
  const getType = {}
  return (
    functionToCheck &&
    getType.toString.call(functionToCheck) === '[object Function]'
  )
}

export const isDate = date => date instanceof Date && !isNaN(date.valueOf())

export function isKeyPrintable(keycode) {
  return (
    (keycode > 47 && keycode < 58) || // number keys
    keycode === 32 ||
    keycode === 13 || // spacebar & return key(s) (if you want to allow carriage returns)
    (keycode > 64 && keycode < 91) || // letter keys
    (keycode > 95 && keycode < 112) || // numpad keys
    (keycode > 185 && keycode < 193) || // ;=,-./` (in order)
    (keycode > 218 && keycode < 223) // [\]' (in order)
  )
}

export function isCtrlKeyHeldDown(e) {
  return (e.ctrlKey === true || e.metaKey === true) && e.key !== 'Control'
}

export function toJson(value) {
  if (isObservableObject(value)) {
    return toJS(value)
  }
  return value
}

/**
 * Helper to get the document object.
 *
 * @public
 */
export function getDocument(rootElement) {
  return rootElement && rootElement.ownerDocument
    ? rootElement.ownerDocument
    : document
}

/**
 * Gets the rtl state of the page (returns true if in rtl.)
 */

// Default to undefined so that we initialize on first read.
let _isRTL

export function getRTL() {
  if (_isRTL === undefined) {
    const doc = getDocument()
    if (_isRTL === undefined && doc) {
      _isRTL = doc.documentElement.getAttribute('dir') === 'rtl'
    }
  }
  return !!_isRTL
}

/**
 * Pick specific props in an object.
 * Example:
 *    <WrappedComponent
 *      {...omit(this.props, 'excludeProp1', 'excludeProp2')}
 *    />
 */
export function pick(obj, ...keysToPick) {
  if (!obj) return obj
  return Object.keys(obj).reduce((acc, key) => {
    if (keysToPick.includes(key)) acc[key] = obj[key]
    return acc
  }, {})
}

/**
 * Omit specific props from an object. Opposite of pick()
 * Example:
 *    <WrappedComponent
 *      {...omit(this.props, 'excludeProp1', 'excludeProp2')}
 *    />
 */
export function omit(obj, ...keysToOmit) {
  if (!obj) return obj
  return Object.keys(obj).reduce((acc, key) => {
    if (!keysToOmit.includes(key)) acc[key] = obj[key]
    return acc
  }, {})
}

export function monthsBetween(dateFrom, dateTo) {
  return (
    dateTo.getMonth() -
    dateFrom.getMonth() +
    12 * (dateTo.getFullYear() - dateFrom.getFullYear())
  )
}

/**
 * Parses a date string in iso format to a date object
 * @param value
 * @returns {Date}
 */
export function parseDate(value) {
  if (isDate(value)) {
    return value
  }
  const d = value.split(/\D/)
  return new Date(d[0], d[1] - 1, d[2])
}

/**
 * Return iso like date string without the time portion
 * @param date
 * @param offset in months
 * @returns {string}
 */
export function stringDateWithOffset(date, offset = 0) {
  date.setMonth(date.getMonth() + offset)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  return `${year}-${month > 9 ? month : `0${month}`}-01`
}

/**
 * retuns an array filled with [start, start+1,...start + length]
 * @param start
 * @param length
 * @returns {*[]}
 */
export function numberRange(start, length) {
  return Array.from({ length }, (v, k) => k + start)
}

/**
 * Generate an array of zero values
 * @param {number} size The size of the array to generate
 * @returns {number[]}
 */
export function getZeroArray(size) {
  return Array.apply(null, new Array(size)).map(Number.prototype.valueOf, 0)
}

/**
 * Sums the elements of a given array and return the total
 * @param {array} list The list to sum up
 * @returns {number} The total of the sum
 */
export function sumList(list = []) {
  return list.reduce((a, b) => a + b, 0)
}

export const getFiscalQuarter = (date, fiscalStartMonth = 1) => {
  const qs = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4]
  const quarterRanges = [0, 3, 6, 9]
  const fiscalQuarter = qs[(date.getMonth() + 13 - fiscalStartMonth) % 12]
  const firstMonth =
    (quarterRanges[fiscalQuarter - 1] + fiscalStartMonth + 11) % 12
  const lastMonth = (firstMonth + 2) % 12
  return {
    quarter: fiscalQuarter,
    firstMonth,
    lastMonth,
  }
}

export const getFiscalYear = (date, fiscalStartMonth = 1) => {
  const month = date.getMonth()
  return (
    date.getFullYear() + (month >= ((fiscalStartMonth + 10) % 12) + 1 ? 1 : 0)
  )
}

export const getPeriodLabel = (
  period = 'yearly',
  startDate,
  offset = 0,
  fiscalStartMonth = 1,
) => {
  // if (!startDate) {
  //   switch(period) {
  //     case 'monthly': return `M${offset + 1}`
  //     case 'quarterly': return `Q${offset + 1}`
  //     default: return `Y${offset + 1}`
  //   }
  // }
  let date =
    startDate && typeof startDate === 'string'
      ? parseDate(startDate)
      : new Date(startDate.valueOf())
  if (!date) {
    // set to january 1st of current year
    date = new Date()
    date.setDate(1)
    date.setMonth(0)
  }
  const isFiscalYear = fiscalStartMonth > 1
  let fiscalYear
  let fiscalQuarter
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]
  switch (period) {
    case 'monthly':
      date.setMonth(date.getMonth() + offset)
      fiscalYear = getFiscalYear(date, fiscalStartMonth)
      if (isFiscalYear) {
        return `${months[date.getMonth()]} ${fiscalYear} FY`
      }
      return `${months[date.getMonth()]} ${fiscalYear}`
    case 'quarterly':
      date.setMonth(date.getMonth() + offset * 3)
      fiscalYear = getFiscalYear(date, fiscalStartMonth)
      fiscalQuarter = getFiscalQuarter(date, fiscalStartMonth)
      // return `${months[fiscalQuarter.firstMonth]}-${months[fiscalQuarter.lastMonth]} ${fiscalYear}`
      if (isFiscalYear) {
        return `Q${fiscalQuarter.quarter} ${fiscalYear} FY`
      }
      return `Q${fiscalQuarter.quarter} ${fiscalYear}`
    default:
      date.setMonth(date.getMonth() + offset * 12)
      if (isFiscalYear) {
        fiscalYear = getFiscalYear(date, fiscalStartMonth)
        // const fiscalYearShort = String(fiscalYear).substr(-2)
        // const fiscalNextYear = fiscalYear + 1
        // const fiscalNextYearShort = String(fiscalNextYear).substr(-2)
        return `${fiscalYear} FY`
      }
      return getFiscalYear(date, fiscalStartMonth)
  }
}

export const getSubdomain = () => {
  const hostname = window.location.hostname
  const parts = hostname.split('.')
  return parts.length > 2 ? parts[0] : ''
}

export const isSubdomainValid = (organizations, subdomain) => {
  return organizations.map(a => a.subdomain).indexOf(subdomain) > -1
}

export function getQueryParam(name) {
  const parts = window.location.search.substr(1).split(/[&=]/)
  const idx = parts.indexOf(name)
  return idx > -1 ? parts[idx + 1] : undefined
}

/**
 * Convert a string to a color. Useful for colored avatars
 *
 * @param str The string to generate the color from
 * @param s The saturation of returned color: a number between 0 and 100
 * @param l The lightness (l) of returned color: a number between 0 and 100
 * @returns {string} The css color string in hsl format
 *
 * Example:
 *
 *     stringToHslColor('Simo Moujami', 30, 80);
 *     // => hsl(98, 30%, 80%)
 */
export const stringToHslColor = (str = '', s, l) => {
  let hash = 0
  /* eslint-disable no-bitwise */
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  /* eslint-enable no-bitwise */
  const h = Math.abs((hash * 8191) % 360)
  return `hsl(${h}, ${s}%, ${l}%)`
}

/**
 * Get first initials of each word concatenated together, max 2 letters.
 * @param name
 * @returns {string}
 */
export const getInitials = name =>
  name
    ? name
      .split(' ')
      .filter(w => w !== '')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase()
    : ''

/**
 * Memoize function for caching past execution given the same parameters
 * @param {Function} fn The function to memoize
 */
export function memoize(fn) {
  return function () {
    var args =
      Array.prototype.slice.call(arguments)
    fn.cache = fn.cache || {}
    return fn.cache[args] ? fn.cache[args] : (fn.cache[args] = fn.apply(this, args))
  }
}

export function extractError(error, defValue) {
  let result
  if (error.response) {
    const message = error.response.data?.message || error.response.data?.error
    if (message) {
      result = message
    } else if (error.response.data.errors) {
      result = error.response.data.errors.map(error => error.message).join(', ')
    } else { result = 'Internal error!' }
  } else {
    result = defValue || error.message
  }
  return result
}

/**
 * Splits an array into chunks of set size.
 * @param {*[]} arr
 * @param {number} size
 * @returns {*[][]}
 */
export function chunkArray(arr, size = 1) {
  const arrCopy = arr.slice(0)
  const chunks = []
  if (size <= 0) return []
  while (arrCopy.length) chunks.push(arrCopy.splice(0, size))
  return chunks
}

export function formatDistanceToNow(date, options) {
  if (!date) return ''
  if (typeof date === 'string') {
    date = parseISO(date)
  }
  if (date.getFullYear() > 2200) {
    return 'Never'
  }
  return formatDistanceToNowFn(date, options)
}

export function formatDate(date, options) {
  if (!date) return ''
  if (typeof date === 'string') {
    date = parseISO(date)
  }
  if (date.getFullYear() > 2200) {
    return ''
  }
  return formatFn(date, options)
}
