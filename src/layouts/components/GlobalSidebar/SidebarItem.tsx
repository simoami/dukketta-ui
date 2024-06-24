import { FC, MouseEvent, ReactNode } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
// import TextOverflow from 'app/components/textOverflow'
// import localStorage from 'app/utils/localStorage'
import { Tooltip, makeStyles, fade } from '@material-ui/core'
import { useLocation } from 'react-router'
import { Link } from 'react-router-dom'
import FeatureBadge from '@/components/FeatureBadge'

const useStyles = makeStyles((theme) => ({
  styledLink: {
    display: 'flex',
    color: 'inherit',
    position: 'relative',
    cursor: 'pointer',
    fontSize: 15,
    lineHeight: '32px',
    height: 34,
    flexShrink: 0,
    transition: '0.15s color linear',
    '&:before': {
      display: 'block',
      content: '""',
      position: 'absolute',
      pointerEvents: 'none',
      top: 4,
      left: -theme.spacing(1.5), // opposite of GlobalNavigation .section: { padding left }
      bottom: 6,
      width: 5,
      borderRadius: '0 3px 3px 0',
      backgroundColor: 'transparent',
      transition: ' 0.15s background-color linear',
    },
    // @media(max - width: ${ p => p.theme.breakpoints[1] }) {
    //   margin: 0 4px;
    //     &: before {
    //     top: auto;
    //     left: 5px;
    //     bottom: -10px;
    //     height: 5px;
    //     width: auto;
    //     right: 5px;
    //     border - radius: 3px 3px 0 0;
    //   }
    // }
    '&:hover,&:focus,&:active': {
      color: theme.palette.grey[200],
      outline: 'none',
    },
    '&:focus:before': {
      backgroundColor: fade(theme.palette.secondary.main, 0.5),
    },
    '&.focus-visible': {
      outline: 'none',
      background: '#584c66',
      padding: theme.spacing(0, 2.5),
      margin: theme.spacing(0, 2.5),
      '&:before': {
        left: 0,
      },
    },
    // ${ getActiveStyle };
  },
  activeLink: {
    color: theme.palette.common.white,
    '&:active,&:focus,&:hover': {
      color: theme.palette.common.white,
    },
    '&:before': {
      backgroundColor: theme.palette.secondary.main,
    },
  },
  itemWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  itemIcon: {
    content: '""',
    display: 'inline-flex',
    width: 32,
    height: 22,
    fontSize: 20,
    alignItems: 'center',
    '& svg': {
      display: 'block',
      margin: '0 auto',
    },
  },
  itemLabel: {
    marginLeft: theme.spacing(1.5),
    whiteSpace: 'nowrap',
    opacity: 1,
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgeCollapsed: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
}))

interface SidebarItemProps {
  id?: string
  href?: string
  to?: string
  icon: ReactNode
  label: ReactNode
  // badge: string
  active?: boolean
  hasPanel?: boolean
  isNew?: boolean
  isBeta?: boolean
  collapsed?: boolean
  className?: string
  orientation?: 'top' | 'left'
  'data-test-id'?: string
  onClick?: (id?: string, event?: MouseEvent) => void
}

const SidebarItem: FC<SidebarItemProps> = ({
  id,
  href,
  to,
  icon,
  label,
  // badge,
  active,
  hasPanel,
  isNew = false,
  isBeta = false,
  collapsed,
  className,
  orientation,
  onClick,
  'data-test-id': dataTestId,
  ...other
}) => {
  const classes = useStyles()
  const location = useLocation()
  // If there is no active panel open and if path is active according to react-router
  const isActiveRouter =
    (!hasPanel && to && location.pathname.startsWith(to)) ||
    (label === 'Settings' && location.pathname.startsWith('/settings/organization'))

  const isActive = active || isActiveRouter
  const isTop = orientation === 'top'
  const placement = isTop ? 'bottom' : 'right'

  const isNewSeenKey = `sidebar-new-seen:${id}`
  const showIsNew = isNew && !localStorage.getItem(isNewSeenKey)
  return (
    <Link
      data-test-id={dataTestId}
      to={to || href || '#'}
      // active={isActive ? 'true' : undefined}

      className={cn(classes.styledLink, className, { [classes.activeLink]: isActive })}
      onClick={(event) => {
        typeof onClick === 'function' && onClick(id, event)
        showIsNew && localStorage.setItem(isNewSeenKey, 'true')
      }}
    >
      <div className={classes.itemWrapper}>
        <Tooltip title={collapsed ? label : ''} placement={placement}>
          <span className={classes.itemIcon}>{icon}</span>
        </Tooltip>
        {!collapsed && !isTop && (
          <span className={classes.itemLabel}>
            <span id={id}>
              {label}
              {/* <TextOverflow>{label}</TextOverflow> */}
              {showIsNew && <FeatureBadge type="new" />}
              {isBeta && <FeatureBadge type="beta" />}
            </span>
          </span>
        )}
        {collapsed && showIsNew && (
          <FeatureBadge
            className={classes.badgeCollapsed}
            variant="indicator"
            noTooltip
            type="new"
          />
        )}
        {collapsed && isBeta && (
          <FeatureBadge
            className={classes.badgeCollapsed}
            variant="indicator"
            noTooltip
            type="beta"
          />
        )}
        {/*
          {badge !== undefined && badge > 0 && (
            <SidebarItemBadge collapsed={collapsed}>{badge}</SidebarItemBadge>
          )} */}
      </div>
    </Link>
  )
}

export default SidebarItem

SidebarItem.propTypes = {
  // onClick: PropTypes.func,
  className: PropTypes.string,
  href: PropTypes.string,
  to: PropTypes.string,

  /**
   * Key of the sidebar item. Used for label hooks
   */
  id: PropTypes.string,
  /**
   * Is this sidebar item active
   */
  active: PropTypes.bool,
  /**
   * Is sidebar in a collapsed state
   */
  collapsed: PropTypes.bool,
  /**
   * Sidebar has a panel open
   */
  hasPanel: PropTypes.bool,
  /**
   * Icon to display
   */
  icon: PropTypes.element.isRequired,
  /**
   * Label to display (only when expanded)
   */
  label: PropTypes.element.isRequired,
  /**
   * Additional badge to display after label
   */
  // badge: PropTypes.number,
  /**
   * Additional badge letting users know a tab is new.
   */
  isNew: PropTypes.bool,
  /**
   * Additional badge letting users know a tab is in beta.
   */
  isBeta: PropTypes.bool,
  /**
   * Sidebar is at "top" or "left" of screen
   */
  orientation: PropTypes.oneOf(['top', 'left']),
}

// const getCollapsedBadgeStyle = ({ collapsed, theme }) => {
//   if (!collapsed) {
//     return ''
//   }

//   return css`
//     text-indent: -99999em;
//     position: absolute;
//     right: 0;
//     top: 1px;
//     background: ${theme.red};
//     width: ${theme.sidebar.smallBadgeSize};
//     height: ${theme.sidebar.smallBadgeSize};
//     border-radius: ${theme.sidebar.smallBadgeSize};
//     line-height: ${theme.sidebar.smallBadgeSize};
//     box-shadow: 0 3px 3px ${theme.sidebar.background};
//   `
// }

// const SidebarItemBadge = styled(({ collapsed: _, ...props }) => <span {...props} />)`
//   display: block;
//   text-align: center;
//   color: ${p => p.theme.white};
//   font-size: 12px;
//   background: ${p => p.theme.red};
//   width: ${p => p.theme.sidebar.badgeSize};
//   height: ${p => p.theme.sidebar.badgeSize};
//   border-radius: ${p => p.theme.sidebar.badgeSize};
//   line-height: ${p => p.theme.sidebar.badgeSize};
//   ${getCollapsedBadgeStyle};
// `

// const CollapsedFeatureBadge = styled(FeatureBadge)`
//   position: absolute;
//   top: 0;
//   right: 0;
// `

// CollapsedFeatureBadge.defaultProps = {
//   variant: 'indicator',
//   noTooltip: true,
// }
