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
  icon: {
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

function FlowLabel({classes, type, noLabel, noTooltip, children, className, ...props}) {

  const typeLabel = (<FormattedMessage id={`flows.common.type.${type}`} />);
  const label = children ? children : typeLabel;
  const iconClassName = classnames({
    [classes.icon]: true,
    [classes.inflow]: type === 'inflow',
    [classes.outflow]: type === 'outflow',
    [classes.withLabel]: !noLabel
  });
  const Icon = type === 'inflow' ? InflowIcon : OutflowIcon;
  return (
    <span className={classnames(classes.root, className)} {...props}>
      { noTooltip && <Icon className={iconClassName} /> }
      { !noTooltip &&
        <Tooltip id="flow-icon" title={typeLabel} placement="top">
          <Icon className={iconClassName}/>
        </Tooltip>
      }
      { !noLabel ? label : null }
    </span>
  );
}

FlowLabel.propTypes = {
  type: PropTypes.string,
  children: PropTypes.node,
  noLabel: PropTypes.bool,
  noTooltip: PropTypes.bool
};

FlowLabel.defaultProps = {
  type: 'inflow'
};

export default withStyles(styles)(FlowLabel);
