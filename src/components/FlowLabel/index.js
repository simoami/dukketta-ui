import React          from 'react';
import PropTypes      from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { classnames } from 'core/helpers/common';

// Components
import Tooltip from '@material-ui/core/Tooltip';
import InflowIcon             from 'components/SvgIcons/Inflow';
import OutflowIcon            from 'components/SvgIcons/Outflow';
import { FormattedMessage }   from 'react-intl';
/* component styles */
const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'center'
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  withLabel: {
    marginRight: theme.spacing.unit / 2
  }
});

function FlowLabel({classes, type, noLabel, children, ...props}) {

  const typeLabel = (<FormattedMessage id={`flows.common.type.${type}`} />);
  const label = children ? children : typeLabel;
  return (
    <span className={classes.root} {...props}>
      <Tooltip id="flow-icon" title={typeLabel} placement="top">
        <React.Fragment>
        { type === 'inflow' && (<InflowIcon className={classnames({ [classes.inflow]: true, [classes.withLabel]: !noLabel})}/>) }
        { type === 'outflow' && (<OutflowIcon className={classnames({ [classes.outflow]: true, [classes.withLabel]: !noLabel})}/>) }
        </React.Fragment>
      </Tooltip>
      { !noLabel ? label : null }
    </span>
  );
}

FlowLabel.propTypes = {
  type: PropTypes.string,
  children: PropTypes.node,
  noLabel: PropTypes.bool
};

FlowLabel.defaultProps = {
  type: 'inflow'
};

export default withStyles(styles)(FlowLabel);
