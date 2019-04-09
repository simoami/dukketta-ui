import React                from 'react';
import PropTypes            from 'prop-types';
import { withStyles }       from '@material-ui/core/styles';
import cn                   from 'classnames';
import IconButton           from '@material-ui/core/IconButton';
import Tooltip              from '@material-ui/core/Tooltip';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction';
import MoreVertIcon             from '@material-ui/icons/MoreVert';

/* component styles */
const styles = theme => ({
  root: {
    '&.active': {
      background: theme.standards.colors.gray[1000],
      '& $typography, & $listItemIcon, & $actionIcon': {
        color: theme.palette.common.white,
        fill: theme.palette.common.white
      },
      '&+div svg': {
        color: theme.palette.common.white
      }
    }
  },
  title: {
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightRegular,
    paddingLeft: 0,
    paddingRight: 22,
    maxHeight: '3em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    '-webkit-line-clamp': 2,
    '-webkit-box-orient': 'vertical'
  },
  typography: {
    lineHeight: 1.375
  },
  actionIconButton: {
    padding: theme.spacing.unit / 2,
    marginRight: theme.spacing.unit / 4
  },
  actionIcon: {
    width: 18,
    height: 18,
    color: theme.palette.text.secondary
  },
  gutters: {
    paddingLeft: theme.spacing.unit * 5 / 2,
    paddingRight: theme.spacing.unit
  },
  listItemIconWrapper: {
    color: theme.palette.text.secondary,
    marginRight: theme.spacing.unit / 2
  },
  listItemIcon: {
    width: 20,
    height: 20,
    color: theme.palette.text.secondary
  },
  showOnHover: {
    '& $actionIconButton': {
      display: 'none'
    },
    '&:hover $actionIconButton': {
      display: 'block'
    }
  }
});

const Action = ({classes, tooltip = 'Action', onClick, icon: Icon = MoreVertIcon, buttonProps}) => (
  <Tooltip placement="top" title={tooltip}>
    <IconButton className={classes.actionIconButton} onClick={onClick} {...buttonProps}>
      <Icon className={classes.actionIcon}/>
    </IconButton>
  </Tooltip>
);

const DrawerRow = ({ classes, className, primary, secondary, icon: iconProp, action, showActionOnHover, disableGutters, primaryTypographyProps, secondaryTypographyProps, ...props }) => {

  let icon;
  if (iconProp) {
    if (React.isValidElement(iconProp)) {
      icon = React.cloneElement(iconProp, {
        className: cn(classes.listItemIcon, iconProp.props.className)
      });
    } else {
      const Icon = iconProp;
      icon = <Icon className={classes.listItemIcon}/>
    }
  }

  return (
    <ListItem
      className={cn(classes.root, className)}
      dense
      classes={{
        container: showActionOnHover ? classes.showOnHover : '',
        gutters: disableGutters ? '' : classes.gutters
      }}
      {...props}
    >

      { icon && (
        <ListItemIcon classes={{root: classes.listItemIconWrapper}}>
          { icon }
        </ListItemIcon>)}

      <ListItemText
        className={classes.title}
        classes={{
          primary: classes.typography,
          secondary: classes.typography
        }}
        primary={primary}
        secondary={secondary}
        primaryTypographyProps={primaryTypographyProps}
        secondaryTypographyProps={secondaryTypographyProps}
      />
      <ListItemSecondaryAction>
        { action && <Action classes={classes} {...action} /> }
      </ListItemSecondaryAction>
    </ListItem>
  );
};
DrawerRow.propTypes = {
  /**
   * If `true`, disables gutter padding.
   */
  disableGutters: PropTypes.bool,
  primary: PropTypes.node,
  secondary: PropTypes.node,
  action: PropTypes.shape({
    tooltip: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
    onClick: PropTypes.func,
    buttonProps: PropTypes.object
  }),
  showActionOnHover: PropTypes.bool
};

DrawerRow.defaultProps = {
  disableGutters: false
};

export default withStyles(styles, { name: 'DrawerRow'})(DrawerRow);
