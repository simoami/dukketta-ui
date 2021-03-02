import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, useTheme } from '@material-ui/core/styles'
import { useMediaQuery } from '@material-ui/core'
import SkipToContent from 'components/SkipToContent'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import Footer from '../Footer'
import GlobalSidebar from '../GlobalSidebar'

const useStyles = makeStyles(theme => ({
  root: {
    // marginTop: 56,
    height: '100%', // 'calc(100% - 56px)',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
    // [theme.breakpoints.up('sm')]: {
    //   // marginTop: 48,
    //   height: 'calc(100% - 48px)',
    // },
  },
  desktopContentCollapsed: {
    paddingLeft: theme.standards.drawerCollapsedWidth,
  },
  desktopContentExpanded: {
    paddingLeft: theme.standards.drawerWidth,
  },
  mobileContent: {
    paddingLeft: 0,
  },
}))

const ContainerWithSidebar = ({ children, isSidebarCollapsed }) => {
  const classes = useStyles()
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('sm'), {
    defaultMatches: true,
  })
  const shouldCollapseSidebar = isDesktop ? isSidebarCollapsed : false

  return (
    <>
      <SkipToContent href="#main-content" />
      <div
        className={cn({
          [classes.root]: true,
          [classes.desktopContentCollapsed]: isDesktop && shouldCollapseSidebar,
          [classes.desktopContentExpanded]: isDesktop && !shouldCollapseSidebar,
          [classes.mobileContent]: !isDesktop,
        })}
      >
        {/* <Topbar onToggleSidebar={handleToggleSidebar} /> */}
        <GlobalSidebar />
        {children}
        <Footer />
      </div>
    </>
  )
}

ContainerWithSidebar.propTypes = {
  children: PropTypes.node,
  isSidebarCollapsed: PropTypes.bool,
}

const mapStateToProps = stores => ({
  isSidebarCollapsed: stores.viewStore.isGlobalSidebarCollapsed,
})

export default compose(inject(mapStateToProps))(ContainerWithSidebar)
