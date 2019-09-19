import React from 'react'
import PropTypes from 'prop-types'
import numeral from 'numeral'

const FormattedNumeral = ({ value, format = 'full' }) => {
  switch (format) {
    case 'thousands':
      return <>{numeral(value / 1000).format('0,0.00')}</>
    case 'millions':
      return <>{numeral(value / 1000000).format('0,0.00')}</>
    default:
      return <>{numeral(value).format('$0,0.00')}</>
  }
}

FormattedNumeral.propTypes = {
  value: PropTypes.number.isRequired,
  format: PropTypes.string.isRequired
}

export default FormattedNumeral
