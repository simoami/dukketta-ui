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

function Report({ classes, children, startPeriod, labels, currency = 'usd', columnWidth = 100}) {
  const config = {
    columnWidth, startPeriod, currency
  };
  return (
    <Provider value={config}>
      <div className={classes.root}>
        <ReportHeaderRow labels={labels} />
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
  labels: PropTypes.arrayOf(PropTypes.string),
  startPeriod: PropTypes.instanceOf(Date),
  currency: PropTypes.oneOf(['usd', 'eur']),
  columnWidth: PropTypes.number
};

export default withStyles(styles)(Report);
