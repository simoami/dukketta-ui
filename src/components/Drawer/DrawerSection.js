import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import IconButton from '@material-ui/core/IconButton'
import AddIcon from '@material-ui/icons/Add'
import Tooltip from '@material-ui/core/Tooltip'

/* component styles */
const styles = theme => ({
  titleWrapper: {
    display: 'flex',
    alignItems: 'center',
  },
  title: {
    textTransform: 'uppercase',
    lineHeight: '3em',
    listStyle: 'none',
    color: theme.palette.text.secondary,
    fontWeight: theme.typography.fontWeightMedium,
    fontSize: theme.typography.pxToRem(11),
    letterSpacing: '.05em',
    marginRight: theme.spacing(1 / 4),
  },
  titleIconButton: {
    padding: theme.spacing(1 / 2),
    marginLeft: theme.spacing(1 / 4),
  },
  titleIcon: {
    width: 18,
    height: 18,
    color: theme.palette.text.secondary,
  },
  gutters: {
    paddingLeft: theme.spacing(5 / 2),
    paddingRight: theme.spacing(3),
  },
  showOnHover: {
    '& $titleIconButton': {
      display: 'none',
    },
    '&:hover $titleIconButton': {
      display: 'block',
    },
  },
})

const DrawerSection = ({
  classes,
  className,
  disableGutters,
  title,
  actions,
  showActionsOnHover,
  children,
  ...props
}) => {
  return (
    <section
      className={cn('drawer-section', className, {
        [classes.showOnHover]: showActionsOnHover,
      })}
      {...props}
    >
      {title && (
        <div className={cn(classes.titleWrapper, classes.gutters)}>
          <div className={classes.title}>{title}</div>
          {actions.map(
            ({ tooltip = 'Action', onClick, icon: Icon = AddIcon }, index) => (
              <Tooltip
                key={`title-section-action-${index}`}
                placement="top"
                title={tooltip}
              >
                <IconButton
                  className={classes.titleIconButton}
                  onClick={onClick}
                >
                  <Icon className={classes.titleIcon} />
                </IconButton>
              </Tooltip>
            )
          )}
        </div>
      )}
      <div className={cn({ [classes.gutters]: !disableGutters })}>
        {children}
      </div>
    </section>
  )
}
DrawerSection.propTypes = {
  /**
   * If `true`, disables gutter padding.
   */
  disableGutters: PropTypes.bool,
  title: PropTypes.node,
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      tooltip: PropTypes.string,
      icon: PropTypes.elementType,
      onClick: PropTypes.func,
    })
  ),
  showActionsOnHover: PropTypes.bool,
}

DrawerSection.defaultProps = {
  disableGutters: false,
  actions: [],
}

export default withStyles(styles, { name: 'DrawerSection' })(DrawerSection)
