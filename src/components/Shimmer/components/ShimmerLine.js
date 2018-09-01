import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';

const styles = theme => ({
  root: {
    boxSizing: 'content-box',
    position: 'relative',
    borderTopStyle: 'solid',
    borderBottomStyle: 'solid',
    borderColor: theme.palette.common.white
  },
  topLeftCorner: {
    top: 0,
    left: 0,
    position: 'absolute',
    fill: theme.palette.common.white
  },
  topRightCorner: {
    top: 0,
    right: 0,
    position: 'absolute',
    fill: theme.palette.common.white
  },
  bottomRightCorner: {
    bottom: 0,
    right: 0,
    position: 'absolute',
    fill: theme.palette.common.white
  },
  bottomLeftCorner: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    fill: theme.palette.common.white
  }
});

const ShimmerLine = ({ classes, height, width, style, backgroundColor }) => {

  return (
    <div
      className={classes.root}
      style={{
        width: width ? width : '100%',
        minWidth: typeof width === 'number' ? `${width}px` : 'auto',
        height: `${height}px`,
        borderColor: backgroundColor,
        ...style
      }}
    >
      <svg width="2" height="2" className={classes.topLeftCorner} style={{ fill: backgroundColor }}>
        <path d="M0 2 A 2 2, 0, 0, 1, 2 0 L 0 0 Z" />
      </svg>
      <svg width="2" height="2" className={classes.topRightCorner} style={{ fill: backgroundColor }}>
        <path d="M0 0 A 2 2, 0, 0, 1, 2 2 L 2 0 Z" />
      </svg>
      <svg width="2" height="2" className={classes.bottomRightCorner} style={{ fill: backgroundColor }}>
        <path d="M2 0 A 2 2, 0, 0, 1, 0 2 L 2 2 Z" />
      </svg>
      <svg width="2" height="2" className={classes.bottomLeftCorner} style={{ fill: backgroundColor }}>
        <path d="M2 2 A 2 2, 0, 0, 1, 0 0 L 0 2 Z" />
      </svg>
    </div>
  );
};

ShimmerLine.propTypes = {
  classes: PropTypes.object.isRequired,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  backgroundColor: PropTypes.string
};
ShimmerLine.defaultProps = {
  height: 16,
  width: '100%'
};

export default withStyles(styles)(ShimmerLine);
