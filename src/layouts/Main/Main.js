import React, { useState, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, useTheme } from '@material-ui/core/styles'
import { inject } from 'mobx-react'
import { useMediaQuery } from '@material-ui/core'
import SkipToContent from 'components/SkipToContent'
import ProjectSidebar from 'components/ProjectSidebar'
import { Sidebar, Topbar } from '../components'
import { navSection, moreSection } from '../components/Sidebar/sections'

const useStyles = makeStyles(theme => ({
  root: {
    paddingTop: 56,
    height: 'calc(100% - 48px)',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.up('sm')]: {
      paddingTop: 48,
    },
  },
  shiftContent: {
    paddingLeft: 240,
  },
  content: {
    flex: 1,
    overflow: 'auto',
  },
}))

const Main = props => {
  const { children, viewStore, userStore, authStore } = props

  const classes = useStyles()
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), {
    defaultMatches: true,
  })
  const [openSidebar, setOpenSidebar] = useState(false)
  const shouldOpenSidebar = isDesktop ? true : openSidebar
  const noSwitchTeam = !(userStore.profile && userStore.profile.memberships.length > 1)
  const bottomSections = useMemo(() => moreSection({ noSwitchTeam, logout: authStore.logout }), [authStore.logout, noSwitchTeam])

  const handleToggleSidebar = () => {
    setOpenSidebar(!openSidebar)
  }

  const handleSidebarClose = () => {
    setOpenSidebar(false)
  }

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [viewStore])

  return (
    <>
      <SkipToContent href="#main-content" />
      <div
        className={cn({
          [classes.root]: true,
          [classes.shiftContent]: isDesktop,
        })}
      >
        <Topbar onToggleSidebar={handleToggleSidebar} />
        <Sidebar
          topSections={navSection}
          bottomSections={bottomSections}
          onClose={handleSidebarClose}
          open={shouldOpenSidebar}
          variant={isDesktop ? 'persistent' : 'temporary'}
        >
          <ProjectSidebar />
        </Sidebar>
        <main id="main-content" className={classes.content}>
          {children}
        </main>
      </div>
    </>
  )
}

Main.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
  userStore: PropTypes.object.isRequired,
  authStore: PropTypes.object.isRequired,
}

export default inject('viewStore', 'userStore', 'authStore')(Main)
