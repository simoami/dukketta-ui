import React from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/styles';
import classnames from 'classnames';
// Components
import Tooltip from '@material-ui/core/Tooltip';
import InflowIcon from 'components/SvgIcons/Inflow';
import OutflowIcon from 'components/SvgIcons/Outflow';
import LoanIcon from 'components/SvgIcons/Loan';
import { FormattedMessage } from 'react-intl';
/* component styles */
const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center'
  },
  icon: {},
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  loan: {},
  withLabel: {
    marginRight: theme.spacing(1 / 2)
  }
}));

const FlowLabel = React.forwardRef(function FlowLabel(
  { type, noLabel, noTooltip, tooltip, children, className, ...props },
  ref
) {
  const classes = useStyles();
  const typeLabel = <FormattedMessage id={`flows.common.type.${type}`} />;
  const label = children ? children : typeLabel;
  const iconClassName = classnames({
    [classes.icon]: true,
    [classes.inflow]: type === 'inflow',
    [classes.outflow]: type === 'outflow',
    [classes.loan]: type === 'loan',
    [classes.withLabel]: !noLabel
  });
  const Icon =
    type === 'loan' ? LoanIcon : type === 'outflow' ? OutflowIcon : InflowIcon;
  return (
    <span className={classnames(classes.root, className)} {...props}>
      {noTooltip && <Icon ref={ref} className={iconClassName} />}
      {!noTooltip && (
        <Tooltip id="flow-icon" title={tooltip || typeLabel} placement="top">
          <Icon ref={ref} className={iconClassName} />
        </Tooltip>
      )}
      {!noLabel ? label : null}
    </span>
  );
});

FlowLabel.propTypes = {
  type: PropTypes.string,
  children: PropTypes.node,
  noLabel: PropTypes.bool,
  noTooltip: PropTypes.bool,
  tooltip: PropTypes.node
};

FlowLabel.defaultProps = {
  type: 'inflow'
};

export default FlowLabel;
