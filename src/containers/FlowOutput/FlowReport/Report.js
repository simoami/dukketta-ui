import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import ReportHeaderRow        from './ReportHeaderRow';

const styles = theme => ({
  root: {
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white,
    overflow: 'auto',
    display: 'table',
    margin: 'auto'
  }
});

class Report extends React.PureComponent {

  render() {
    const {classes, children, columns, period} = this.props;

    return (
      <div className={classes.root}>
        <ReportHeaderRow columns={columns} period={period}/>
        {children}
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
  period: PropTypes.oneOf(['year', 'month'])
};

Report.defaultProps = {
  titleWidth: 250,
  columns: 0
};

export default withStyles(styles)(Report);