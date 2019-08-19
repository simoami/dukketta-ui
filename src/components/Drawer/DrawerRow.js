import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import cn from 'classnames';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction';
import MoreVertIcon from '@material-ui/icons/MoreVert';

/* component styles */
const styles = theme => ({
  root: {
    minHeight: 32,
    '&$selected, &$selected:hover, &.active': {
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
  selected: {},
  title: {
    paddingLeft: 0,
    paddingRight: 22
  },
  typography: {
    display: 'block',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    // following lines enable ellipsis on second row
    maxHeight: '3em',
    // display: '-webkit-box',
    // '-webkit-line-clamp': 2,
    // '-webkit-box-orient': 'vertical',
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightRegular,
    lineHeight: 1.375
  },
  secondaryActions: {
    display: 'flex',
    alignItems: 'center',
    paddingRight: theme.spacing(0.25)
  },
  actionIconButton: {
    padding: theme.spacing(1 / 2),
    marginRight: theme.spacing(1 / 4)
  },
  actionIcon: {
    width: 18,
    height: 18,
    color: theme.palette.text.secondary
  },
  gutters: {
    paddingLeft: theme.spacing(5 / 2),
    paddingRight: theme.spacing(1)
  },
  listItemIconWrapper: {
    minWidth: 24,
    color: theme.palette.text.secondary,
    marginRight: theme.spacing(1 / 2)
  },
  listItemIcon: {
    width: 20,
    height: 20,
    color: theme.palette.text.secondary
  },
  disabled: {
    opacity: 0.5
  },
  hoverDisplay: {
    '&:not(:hover) .show-on-hover': {
      display: 'none'
    },
    '&:hover .show-on-hover': {},
    '& .hide-on-hover': {},
    '&:hover .hide-on-hover': {
      display: 'none'
    }
  }
});

const Action = ({
  classes,
  component: Component,
  tooltip = 'Action',
  className,
  icon: Icon = MoreVertIcon,
  ...props
}) => (
  <Tooltip placement="top" title={tooltip}>
    <>
      {Component && (
        <Component
          className={cn(classes.actionIconButton, className)}
          {...props}
        />
      )}
      {!Component && (
        <IconButton
          className={cn(classes.actionIconButton, className)}
          {...props}
        >
          <Icon className={classes.actionIcon} />
        </IconButton>
      )}
    </>
  </Tooltip>
);

const DrawerRow = ({
  classes,
  className,
  primary,
  secondary,
  icon: iconProp,
  action,
  disabled,
  disableGutters,
  primaryTypographyProps,
  secondaryTypographyProps,
  ...props
}) => {
  let icon;
  if (iconProp) {
    if (React.isValidElement(iconProp)) {
      icon = React.cloneElement(iconProp, {
        className: cn(classes.listItemIcon, iconProp.props.className)
      });
    } else {
      const Icon = iconProp;
      icon = <Icon className={classes.listItemIcon} />;
    }
  }

  const actions = Array.isArray(action) ? action : action ? [action] : [];

  return (
    <ListItem
      className={cn(classes.root, className)}
      dense
      classes={{
        container: classes.hoverDisplay,
        gutters: disableGutters ? '' : classes.gutters,
        selected: classes.selected
      }}
      {...props}
    >
      {icon && (
        <ListItemIcon classes={{ root: classes.listItemIconWrapper }}>
          {icon}
        </ListItemIcon>
      )}
      <Tooltip
        placement="top"
        enterDelay={800}
        title={
          <>
            <div>{primary}</div>
            <div>{secondary}</div>
          </>
        }
      >
        <ListItemText
          className={cn(classes.title, {
            [classes.disabled]: disabled
          })}
          classes={{
            primary: classes.typography,
            secondary: classes.typography
          }}
          primary={primary}
          secondary={secondary}
          primaryTypographyProps={primaryTypographyProps}
          secondaryTypographyProps={secondaryTypographyProps}
        />
      </Tooltip>
      {actions && (
        <ListItemSecondaryAction className={classes.secondaryActions}>
          {actions.map((a, i) => (
            <Action key={`drawer-row-action-${i}`} classes={classes} {...a} />
          ))}
        </ListItemSecondaryAction>
      )}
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
  action: PropTypes.oneOfType([
    PropTypes.shape({
      tooltip: PropTypes.string,
      icon: PropTypes.elementType,
      onClick: PropTypes.func,
      buttonProps: PropTypes.object
    }),
    PropTypes.arrayOf(
      PropTypes.shape({
        tooltip: PropTypes.string,
        icon: PropTypes.elementType,
        onClick: PropTypes.func,
        buttonProps: PropTypes.object
      })
    )
  ]),
  disabled: PropTypes.bool
};

DrawerRow.defaultProps = {
  disableGutters: false
};

export default withStyles(styles, { name: 'DrawerRow' })(DrawerRow);
