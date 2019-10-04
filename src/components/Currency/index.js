import React from 'react'
import PropTypes from 'prop-types'
import { FormattedNumber } from 'react-intl'

const currencies = {
  usd: { symbol: '$', code: 'USD', name: 'US Dollars' },
  eur: { symbol: '€', code: 'EUR', name: 'Euros' },
}
const Currency = ({
  currency,
  display,
  value,
  noDecimals,
  minDecimals,
  maxDecimals,
}) => {
  const unit = currencies[currency || 'usd']
  if (typeof value === 'undefined') {
    return <span>{unit[display]}</span>
  }
  let newMinDecimals = minDecimals
  let newMaxDecimals = maxDecimals
  if (noDecimals) {
    newMinDecimals = 0
    newMaxDecimals = 0
  }
  return (
    <span>
      <FormattedNumber
        value={value}
        style="currency"
        minimumFractionDigits={newMinDecimals}
        maximumFractionDigits={newMaxDecimals}
        currency={currency}
        currencyDisplay="symbol"
      />
    </span>
  )
}

Currency.propTypes = {
  currency: PropTypes.oneOf(['usd', 'eur']),
  display: PropTypes.oneOf(['symbol', 'code', 'name']),
  value: PropTypes.number,
  noDecimals: PropTypes.bool,
  minDecimals: PropTypes.number,
  maxDecimals: PropTypes.number,
}

Currency.defaultProps = {
  currency: 'usd',
  display: 'symbol',
  noDecimals: false,
}

export default Currency
