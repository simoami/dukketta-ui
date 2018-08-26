import React from 'react';
import PropTypes from 'prop-types';
import { FormattedNumber } from 'react-intl';

const currencies = {
  usd: { symbol: '$', code: 'USD', name: 'US Dollars'},
  eur: { symbol: '€', code: 'EUR', name: 'Euros'}
};
const Currency = ({ currency, display, value }) => {
  const unit = currencies[currency || 'usd'];
  if (typeof value === 'undefined') {
    return (<span>{unit[display]}</span>);
  }
  return (
    <span>
      <FormattedNumber value={value} style="currency" currency={currency} currencyDisplay="symbol" />
    </span>
  );
};

Currency.propTypes = {
  currency: PropTypes.oneOf(['usd', 'eur']),
  display: PropTypes.oneOf(['symbol', 'code', 'name']),
  value: PropTypes.number
};

Currency.defaultProps = {
  currency: 'usd',
  display: 'symbol'
};

export default Currency;
