import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';

const styles = theme => ({
  root: {
    boxSizing: 'content-box',
    borderTopStyle: 'solid',
    borderBottomStyle: 'solid',
    borderColor: theme.palette.common.white
  },
  svg: {
    display: 'block',
    fill: theme.palette.common.white
  }
});

const ShimmerCircle = ({ classes, height, style, backgroundColor }) => {

  return (
    <div
      className={classes.root}
      style={{
        width: height,
        minWidth: height,
        height: height,
        borderColor: backgroundColor,
        ...style
      }}
    >
      <svg viewBox="0 0 10 10" width={height} height={height} className={classes.svg} style={{ fill: backgroundColor }}>
        <path
          // eslint:disable-next-line:max-line-length
          d="M0,0 L10,0 L10,10 L0,10 L0,0 Z M0,5 C0,7.76142375 2.23857625,10 5,10 C7.76142375,10 10,7.76142375 10,5 C10,2.23857625 7.76142375,2.22044605e-16 5,0 C2.23857625,-2.22044605e-16 0,2.23857625 0,5 L0,5 Z"
        />
      </svg>
    </div>
  );
};

ShimmerCircle.propTypes = {
  classes: PropTypes.object.isRequired,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  backgroundColor: PropTypes.string
};

ShimmerCircle.defaultProps = {
  height: 24
};

export default withStyles(styles)(ShimmerCircle);
