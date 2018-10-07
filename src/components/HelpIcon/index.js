import React              from 'react';
import PropTypes          from 'prop-types';
import Tooltip            from '@material-ui/core/Tooltip';
import HelpOutlineIcon    from '@material-ui/icons/HelpOutline';
import { withStyles }     from '@material-ui/core/styles';
import classNames         from 'classnames';

const styles = theme => ({
  tooltip: {
    maxWidth: 300
  },
  infoTip: {
    color: theme.palette.text.secondary,
    marginTop: -1,
    marginLeft: theme.spacing.unit / 2,
    marginRight: theme.spacing.unit / 2,
    width: 14,
    height: 14,
    verticalAlign: 'middle'
  }
});


function HelpIcon({ classes, className, placement, text }) {

  return (
    <Tooltip classes={{ popper: classes.tooltip}} placement={placement} title={text}>
      <HelpOutlineIcon className={classNames(classes.infoTip, className)}/>
    </Tooltip>
  );
}

HelpIcon.propTypes = {
  classes: PropTypes.object.isRequired,
  className: PropTypes.string,
  placement: PropTypes.string,
  text: PropTypes.node.isRequired
};

HelpIcon.defaultProps = {
  placement: 'top'
};

export default withStyles(styles)(HelpIcon);
