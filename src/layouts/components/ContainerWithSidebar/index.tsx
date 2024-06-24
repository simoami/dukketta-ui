import { FC, PropsWithChildren } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, useTheme } from '@material-ui/core/styles'
import { useMediaQuery } from '@material-ui/core'
import { SkipToContent } from '@/components/SkipToContent'
import compose from '@shopify/react-compose'
import { inject } from 'mobx-react'
import GlobalSidebar from '../GlobalSidebar'
import theme, { appThemeDefaults } from '@/theme'
import Footer from '../Footer/Footer'

const useStyles = makeStyles<typeof theme>((theme) => ({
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
    paddingLeft: appThemeDefaults.drawerCollapsedWidth,
  },
  desktopContentExpanded: {
    paddingLeft: appThemeDefaults.drawerWidth,
  },
  mobileContent: {
    paddingLeft: 0,
  },
}))

interface ContainerWithSidebarProps extends PropsWithChildren {
  isSidebarCollapsed?: boolean
}

const ContainerWithSidebar: FC<ContainerWithSidebarProps> = ({ children, isSidebarCollapsed }) => {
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
  // children: PropTypes.node,
  isSidebarCollapsed: PropTypes.bool,
}

const mapStateToProps = (stores: any) => ({
  isSidebarCollapsed: stores.viewStore.isGlobalSidebarCollapsed,
})

export default compose(inject(mapStateToProps))(ContainerWithSidebar)
