import React                    from 'react';
import PropTypes              from 'prop-types';
import { withStyles }           from '@material-ui/core/styles';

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
    color: theme.standards.colors.natural.darkGreen,
    marginRight: theme.spacing.unit / 2
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed,
    marginRight: theme.spacing.unit / 2
  }
});

function FlowLabel({classes, type, children, ...props}) {

  const typeLabel = (<FormattedMessage id={`flows.common.type.${type}`} />);
  const label = children ? children : typeLabel;
  return (
    <span className={classes.root} {...props}>
      <Tooltip id="flow-icon" title={typeLabel} placement="top">
        <span>
        { type === 'inflow' && (<InflowIcon className={classes.inflow}/>) }
        { type === 'outflow' && (<OutflowIcon className={classes.outflow}/>) }
        </span>
      </Tooltip>
      { label }
    </span>
  );
}

FlowLabel.propTypes = {
  type: PropTypes.string,
  children: PropTypes.node
};

FlowLabel.defaultProps = {
  type: 'inflow'
};

export default withStyles(styles)(FlowLabel);
