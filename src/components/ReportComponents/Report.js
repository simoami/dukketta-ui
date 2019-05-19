import React from 'react';
import PropTypes from 'prop-types';
import {withStyles} from '@material-ui/core/styles';

import ReportHeaderRow from './ReportHeaderRow';
import {Provider} from './ReportConfigContext';

const styles = () => ({
  root: {
    overflowX: 'auto',
    overflowY: 'hidden'
  }
});

function Report({ classes, children, columns = 0, period, startPeriod, fiscalStartMonth, currency = 'usd', columnWidth = 100}) {
  const config = {
    columns, columnWidth, startPeriod, currency
  };
  return (
    <Provider value={config}>
      <div className={classes.root}>
        <ReportHeaderRow columns={columns} period={period} startPeriod={startPeriod} fiscalStartMonth={fiscalStartMonth} />
        {children}
      </div>
    </Provider>
  );
}

Report.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  columns: PropTypes.number,
  startPeriod: PropTypes.instanceOf(Date),
  fiscalStartMonth: PropTypes.number,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  columnWidth: PropTypes.number
};

export default withStyles(styles)(Report);
