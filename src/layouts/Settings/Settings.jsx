import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import cn from 'classnames'
import { useToggle, useKeyPressEvent } from 'react-use'
import { withStyles, IconButton, Tooltip } from '@material-ui/core'
import { MdChevronLeft as ArrowLeftIcon, MdChevronRight as ArrowRightIcon } from 'react-icons/md'
import SettingsHeader from '@/pages/settings/components/settingsHeader'
import SettingsBreadcrumb from '@/pages/settings/components/settingsBreadcrumb'
import compose from '@shopify/react-compose'
import ContainerWithSidebar from '@/layouts/components/ContainerWithSidebar'
import { Trans } from 'react-i18next'

const MaxWidthContainer = withStyles((theme) => ({
  root: {
    display: 'flex',
    maxWidth: theme.standards.containerWidth,
    minWidth: 560 /* for small screen sizes, we need a min width to make it semi digestible */,
    flex: 1,
  },
}))(function MaxWidthContainer({ classes, children, ...props }) {
  return (
    <div className={classes.root} {...props}>
      {children}
    </div>
  )
})

const SidebarWrapper = withStyles((theme) => ({
  root: {
    overflow: 'hidden',
    width: theme.standards.sidebarWidth,
    // backgroundColor: theme.standards.colors.gray[300],
    backgroundColor: theme.palette.common.white,
    borderRight: `1px solid ${theme.palette.divider}`,
  },
  collapsed: {
    width: theme.standards.sidebarShrunkWidth,
  },
  inner: {
    height: '100%',
    boxSizing: 'border-box',
    flexShrink: 0,
    width: theme.standards.sidebarWidth,
    padding: theme.spacing(3.75, 2, 3.75, 3.75),
  },
}))(function SidebarWrapper({ classes, collapsed, children, ...props }) {
  return (
    <div className={cn(classes.root, { [classes.collapsed]: collapsed })}>
      <div className={classes.inner} {...props}>
        {children}
      </div>
    </div>
  )
})

const SidebarResize = withStyles((theme) => ({
  root: {
    width: 24,
    height: '100%',
    position: 'absolute',
    zIndex: 3,
    left: theme.standards.sidebarWidth,
    // borderRight: `1px solid ${theme.palette.divider}`,
  },
  collapsed: {
    left: theme.standards.sidebarShrunkWidth,
  },
}))(function SidebarResize({ classes, collapsed, onToggle, children, ...props }) {
  return (
    <div className={cn(classes.root, { [classes.collapsed]: collapsed })}>
      <SidebarToggle collapsed={collapsed} onToggle={onToggle} />
      <div className={classes.inner} {...props}>
        {children}
      </div>
    </div>
  )
})

const SidebarToggle = withStyles((theme) => ({
  root: {
    // boxSizing: 'border-box',
    // flexShrink: 0,
    // width: theme.standards.sidebarWidth,
    top: 30,
    cursor: 'pointer',
    position: 'absolute',
    backgroundColor: theme.palette.common.white,
    boxShadow: theme.shadows[2],
    transform: 'translate(-50%)',
    '&:hover,&:focus': {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.common.white,
    },
  },
}))(function SidebarToggle({ classes, collapsed, onToggle, ...props }) {
  return (
    <Tooltip
      title={
        collapsed ? (
          <Trans i18nKey="common.actions.expand" />
        ) : (
          <Trans i18nKey="common.actions.collapse" />
        )
      }
      placement="right"
      enterDelay={1500}
    >
      <IconButton
        size="small"
        className={cn(classes.root, { [classes.collapsed]: collapsed })}
        onClick={onToggle}
        {...props}
      >
        {collapsed ? <ArrowRightIcon size={18} /> : <ArrowLeftIcon size={18} />}
      </IconButton>
    </Tooltip>
  )
})

const HeaderContent = withStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
  },
}))(function HeaderContent({ classes, children, ...props }) {
  return (
    <div className={classes.root} {...props}>
      {children}
    </div>
  )
})

const SettingsColumn = withStyles((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative' /* used to position SidebarResize coordinates */,
    flex: 1 /* so this stretches vertically so that footer is fixed at bottom */,
    minWidth: 0 /* fixes problem when child content stretches beyond layout width */,
    '& footer': {
      marginTop: 0,
    },
  },
}))(function SettingsColumn({ classes, children, ...props }) {
  return (
    <div className={classes.root} {...props}>
      {children}
    </div>
  )
})

/**
 * Note: `overflow: hidden` will cause some buttons in `SettingsPageHeader` to be cut off because it has negative margin.
 * Will also cut off tooltips.
 */
const Content = withStyles((theme) => ({
  root: {
    flex: 1,
    padding: theme.spacing(3.75),
    minWidth: 0 /* keep children from stretching container */,
  },
}))(function Content({ classes, children, ...props }) {
  return (
    <main id="main-content" className={classes.root} {...props}>
      {children}
    </main>
  )
})

const Settings = (props) => {
  const { params, routes, route, renderNavigation, children, hideLoadingMask } = props
  // We want child's view's props
  const childProps = children && React.isValidElement(children) ? children.props : props
  const childRoutes = childProps.routes || routes || []
  const childRoute = childProps.route || route || {}
  const [sidebarCollapsed, toggleSidebarCollapsed] = useToggle(false)

  useKeyPressEvent(']', toggleSidebarCollapsed)

  useEffect(() => {
    hideLoadingMask()
  }, [hideLoadingMask])

  return (
    <ContainerWithSidebar>
      <SettingsColumn>
        <SettingsHeader>
          <HeaderContent>
            <SettingsBreadcrumb
              style={{ flex: 1 }}
              params={params}
              routes={childRoutes}
              route={childRoute}
            />
            {/* <SettingsSearch routes={routes} router={router} params={params} /> */}
          </HeaderContent>
        </SettingsHeader>

        <MaxWidthContainer>
          {typeof renderNavigation === 'function' && (
            <>
              <SidebarWrapper collapsed={sidebarCollapsed}>{renderNavigation()}</SidebarWrapper>
              <SidebarResize collapsed={sidebarCollapsed} onToggle={toggleSidebarCollapsed} />
            </>
          )}
          <Content>{children}</Content>
        </MaxWidthContainer>
      </SettingsColumn>
    </ContainerWithSidebar>
  )
}

Settings.propTypes = {
  children: PropTypes.node,
  renderNavigation: PropTypes.func,
  route: PropTypes.object,
  // router: PropTypes.object,
  routes: PropTypes.array,
  hideLoadingMask: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  isSidebarCollapsed: stores.viewStore.isGlobalSidebarCollapsed,
  hideLoadingMask: stores.viewStore.hideLoadingMask,
})

export default compose(inject(mapStateToProps))(Settings)
