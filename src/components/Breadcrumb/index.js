import React              from 'react';
import PropTypes          from 'prop-types';
import { withStyles }     from '@material-ui/core/styles';
import Avatar             from '@material-ui/core/Avatar';
import Chip               from '@material-ui/core/Chip';
import ExpandMoreIcon     from '@material-ui/icons/ExpandMore';
import NavigateBeforeIcon from '@material-ui/icons/NavigateBefore';
import NavigateNextIcon   from '@material-ui/icons/NavigateNext';
import { Link }           from 'react-router-dom';
import { emphasize }      from '@material-ui/core/styles/colorManipulator';

const height = 24;
const styles = theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap'
  },
  chip: {
    backgroundColor: theme.standards.colors.gray[100],
    fontSize: theme.typography.pxToRem(11),
    height: height,
    color: theme.palette.grey[800],
    fontWeight: theme.typography.fontWeightRegular,
    '&:hover, &:focus': {
      backgroundColor: theme.standards.colors.gray[300]
    },
    '&:active': {
      boxShadow: theme.shadows[1],
      backgroundColor: emphasize(theme.standards.colors.gray[300], 0.12)
    },
    '&:not(:last-child)': {
      [theme.breakpoints.down('xs')]: {
        display: 'none'
      }
    }
  },
  avatar: {
    background: 'none',
    marginRight: -theme.spacing.unit * 1.5
  },
  back: {
    backgroundColor: theme.standards.colors.gray[300],
    width: 40,
    height: height,
    marginRight: -theme.spacing.unit,
    borderRadius: '16px 0 0 16px',
    '&:hover, &:focus': {
      backgroundColor: theme.standards.colors.gray[400]
    },
    '&:active': {
      boxShadow: theme.shadows[1],
      backgroundColor: emphasize(theme.standards.colors.gray[400], 0.12)
    }
  },
  separator: {
    width: 20,
    height: height,
    background: 'none',
    color: theme.palette.grey[300],
    //marginLeft: -theme.spacing.unit / 2,
    //marginRight: -theme.spacing.unit / 2
    [theme.breakpoints.down('xs')]: {
      display: 'none'
    }
  }
});

class Breadcrumb extends React.PureComponent {

  render() {

    const {classes, data, back, ...rest} = this.props;
    return (
      <div className={classes.root} {...rest}>
        { back && <Chip
          label={<NavigateBeforeIcon/>}
          className={classes.back}
          component={withStyles({})(Link)}
          to={back}
          clickable={"true"}
        /> }
        { data.map((part, index) => (
            <React.Fragment key={`bc-chip-${index}`}>
              { index > 0 && <Avatar className={classes.separator}><NavigateNextIcon/></Avatar> }
              <Chip
                avatar={<Avatar>{part.icon}</Avatar>}
                label={part.label}
                className={classes.chip}
                classes={{avatar: classes.avatar}}
                deleteIcon={<ExpandMoreIcon/>}
                onClick={part.onClick}
                onDelete={part.onClick}
              />
            </React.Fragment>
        ))}
      </div>
    );
  }
}

Breadcrumb.propTypes = {
  classes: PropTypes.object.isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired
};

export default withStyles(styles)(Breadcrumb);
