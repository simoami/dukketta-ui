import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import ReportHeaderRow        from './ReportHeaderRow';

const styles = theme => ({
  root: {
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  }
});

class Report extends React.PureComponent {

  render() {
    const {classes, children, columns} = this.props;

    return (
      <div className={classes.root}>
        <ReportHeaderRow columns={columns}/>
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
  columns: PropTypes.number
};

Report.defaultProps = {
  titleWidth: 250,
  columns: 0
};

export default withStyles(styles)(Report);