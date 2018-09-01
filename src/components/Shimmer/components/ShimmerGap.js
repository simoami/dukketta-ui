import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';

const styles = theme => ({
  root: {
    width: 10,
    backgroundColor: theme.palette.common.white,
    boxSizing: 'content-box',
    borderTopStyle: 'solid',
    borderBottomStyle: 'solid',
    borderColor: theme.palette.common.white
  }
});

const ShimmerGap = ({ classes, height, width, style, backgroundColor }) => {

  return (
    <div
      className={classes.root}
      style={{
        width: width ? width : null,
        minWidth: typeof width === 'number' ? `${width}px` : 'auto',
        height: `${height}px`,
        backgroundColor: backgroundColor,
        borderColor: backgroundColor,
        ...style
      }}
    >
    </div>
  );
};

ShimmerGap.propTypes = {
  classes: PropTypes.object.isRequired,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  backgroundColor: PropTypes.string
};

ShimmerGap.defaultProps = {
  height: 16,
  width: '100%'
};

export default withStyles(styles)(ShimmerGap);
