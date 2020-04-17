import React, { useState, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, useTheme } from '@material-ui/core/styles'
import { inject } from 'mobx-react'
import { useMediaQuery } from '@material-ui/core'
import SkipToContent from 'components/SkipToContent'
import { Sidebar, Topbar, Footer } from '../components'
import { navSection, settingsSection, moreSection } from '../components/Sidebar/sections'

const useStyles = makeStyles(theme => ({
  root: {
    marginTop: 56,
    height: 'calc(100% - 56px)',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.up('sm')]: {
      marginTop: 48,
      height: 'calc(100% - 48px)',
    },
  },
  shiftContent: {
    paddingLeft: 240,
  },
  content: {
    flex: '1 1 auto',
    // overflow: 'auto',
  },
}))

const Settings = props => {
  const { children, userStore, authStore, viewStore } = props

  const classes = useStyles()
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), {
    defaultMatches: true,
  })

  const noSwitchTeam = !(userStore.profile && userStore.profile.memberships.length > 1)
  const bottomSections = useMemo(() => settingsSection.concat(moreSection({ noSwitchTeam, noProfile: true, logout: authStore.logout })), [authStore.logout, noSwitchTeam])

  const [openSidebar, setOpenSidebar] = useState(false)

  const handleToggleSidebar = () => {
    setOpenSidebar(!openSidebar)
  }

  const handleSidebarClose = () => {
    setOpenSidebar(false)
  }

  const shouldOpenSidebar = isDesktop ? true : openSidebar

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
        />
        <main id="main-content" className={classes.content}>
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}

Settings.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
  userStore: PropTypes.object.isRequired,
  authStore: PropTypes.object.isRequired,
}

export default inject('viewStore', 'userStore', 'authStore')(Settings)
