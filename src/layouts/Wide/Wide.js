import React, { useState, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { inject } from 'mobx-react'
import SkipToContent from 'components/SkipToContent'
import { Sidebar, Topbar, Footer } from '../components'
import { navSection, moreSection } from '../components/Sidebar/sections'

const useStyles = makeStyles(theme => ({
  root: {
    marginTop: 56,
    height: 'calc(100% - 56px)',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.up('sm')]: {
      height: 'calc(100% - 48px)',
      marginTop: 48,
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

const Wide = props => {
  const { children, viewStore, userStore, authStore } = props

  const classes = useStyles()
  // const theme = useTheme()
  // const isDesktop = useMediaQuery(theme.breakpoints.up('md'), {
  //   defaultMatches: true,
  // })
  const noSwitchTeam = !(userStore.profile && userStore.profile.memberships.length > 1)
  const bottomSections = useMemo(() => moreSection({ noSwitchTeam, logout: authStore.logout }), [authStore.logout, noSwitchTeam])

  const [openSidebar, setOpenSidebar] = useState(false)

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
      <div className={classes.root}>
        <Topbar onToggleSidebar={handleToggleSidebar} />
        <Sidebar
          topSections={navSection}
          bottomSections={bottomSections}
          onClose={handleSidebarClose}
          open={openSidebar}
          variant="temporary"
        />
        <main id="main-content" className={classes.content}>
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}

Wide.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
  userStore: PropTypes.object.isRequired,
  authStore: PropTypes.object.isRequired,
}

export default inject('viewStore', 'userStore', 'authStore')(Wide)
