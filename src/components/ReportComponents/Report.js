import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import ReportHeaderRow        from './ReportHeaderRow';
import { Provider }           from './ReportConfigContext';

const styles = () => ({
  root: {
    overflow: 'auto'
  },
  wrapper: {
    display: 'table',
    margin: 'auto'
  }
});

class Report extends React.PureComponent {

  render() {
    const {classes, children, columns, period, startPeriod, currency, columnWidth} = this.props;
    const config = {
      columns, columnWidth, startPeriod, currency
    };
    return (
      <Provider value={config}>
        <div className={classes.root}>
          <div className={classes.wrapper}>
            <ReportHeaderRow columns={columns} period={period} startPeriod={startPeriod}/>
            {children}
          </div>
        </div>
      </Provider>
    );
  }
}

Report.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  columns: PropTypes.number,
  startPeriod: PropTypes.string,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  columnWidth: PropTypes.number
};

Report.defaultProps = {
  titleWidth: 250,
  columns: 0,
  columnWidth: 100,
  currency: 'usd'
};

export default withStyles(styles)(Report);
