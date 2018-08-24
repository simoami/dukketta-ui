import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import ReportHeaderRow        from './ReportHeaderRow';

const styles = theme => ({
  root: {
    overflow: 'auto'
  },
  wrapper: {
    backgroundColor: theme.palette.common.white,
    display: 'table',
    margin: 'auto'
  }
});

class Report extends React.PureComponent {

  render() {
    const {classes, children, columns, period, startYear} = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.wrapper}>
          <ReportHeaderRow columns={columns} period={period} startYear={startYear}/>
          {children}
        </div>
      </div>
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
  startYear: PropTypes.number,
  period: PropTypes.oneOf(['year', 'month'])
};

Report.defaultProps = {
  titleWidth: 250,
  columns: 0
};

export default withStyles(styles)(Report);
