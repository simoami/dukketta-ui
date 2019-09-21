import React from 'react'
import PropTypes from 'prop-types'
import numeral from 'numeral'

const NegativeRedValue = ({ children }) => (
  <span style={{ color: 'red' }}>({children})</span>
)

const FormattedNumeral = ({ value, config }) => {
  if (!config) return value

  const { displayNumbersIn, showNegativeNumbersAs, hideZeroValues } = config

  // If the value is 0 bail here
  if (hideZeroValues && value === 0) return '--'

  // Format the value
  let val
  switch (displayNumbersIn) {
    case 'thousands':
      val = numeral(Math.abs(value) / 1000).format('0,0.00')
      break
    case 'millions':
      val = numeral(Math.abs(value) / 1000000).format('0,0.00')
      break
    default:
      val = numeral(Math.abs(value)).format('$0,0.00')
  }

  // If the value is a positive number we can bail now
  if (value >= 0) return val

  // If the value is a negative number, format according to user settings for both the value and the negative appearance
  switch (showNegativeNumbersAs) {
    case 'parens':
      return `(${val})`
    case 'parens-red':
      return <NegativeRedValue>{val}</NegativeRedValue>
    default:
      return `-${val}`
  }
}

FormattedNumeral.propTypes = {
  value: PropTypes.number.isRequired,
  config: PropTypes.object.isRequired
}

export default FormattedNumeral
