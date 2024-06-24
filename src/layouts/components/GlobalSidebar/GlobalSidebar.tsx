import { useState, useCallback, PropsWithChildren, FC } from 'react'
import cn from 'classnames'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { Drawer, MuiThemeProvider, darken, useTheme, useMediaQuery } from '@material-ui/core'
import { IoIosArrowDropleft } from 'react-icons/io'
import { RiFolderChartLine as ProjectIcon } from 'react-icons/ri'
import { FiSettings as SettingsIcon } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { useRouteMatch } from 'react-router'
import { useKeyPressEvent } from 'react-use'
// import Logo from '@/components/Logo'
import compose from '@shopify/react-compose'
import { inject } from 'mobx-react'
import Logo from '@/components/Logo'
import theme, { appThemeDefaults } from '@/theme'
import { darkTheme } from '../DarkTheme'
import SidebarItem from './SidebarItem'
import SidebarDropdown from '../SidebarDropdown'

const useStyles = makeStyles<typeof theme>((theme) => ({
  // drawer: {
  //   boxSizing: 'border-box',
  //   // backgroundColor: appThemeDefaults.colors.gray[300],
  //   paddingTop: theme.mixins.toolbar.minHeight,
  //   width: drawerWidth,
  // },
  drawer: {
    background: `linear-gradient(${theme.palette.primary.main}, ${darken(
      theme.palette.primary.main,
      theme.palette.tonalOffset * 2.5,
    )})`,
    borderRight: 'none',
    boxSizing: 'border-box',
    width: appThemeDefaults.drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    padding: theme.spacing(1.5, 0, 0.25),
    lineHeight: 1,
    justifyContent: 'space-between',
  },
  drawerExpanded: {
    // width: appThemeDefaults.drawerWidth,
    // transition: theme.transitions.create('width', {
    //   easing: theme.transitions.easing.sharp,
    //   duration: theme.transitions.duration.enteringScreen,
    // }),
  },
  drawerCollapsed: {
    // transition: theme.transitions.create('width', {
    //   easing: theme.transitions.easing.sharp,
    //   duration: theme.transitions.duration.leavingScreen,
    // }),
    overflowX: 'hidden',
    width: appThemeDefaults.drawerCollapsedWidth,
    // [theme.breakpoints.up('sm')]: {
    //   width: theme.spacing(9) - 2,
    // },
  },
  sections: {
    // display: 'flex',
    // flexDirection: 'column',
    // height: '100%',
    // padding: theme.spacing(1.5, 0, 0.25),
    // lineHeight: 1,
    // justifyContent: 'space-between',
    // responsiveFlex: '',
    // '& > .sidebar-section:first-child': {
    //   paddingTop: 14,
    //   paddingBottom: 14,
    // },
    // '& > .sidebar-section:not(first-child)': {
    //   paddingTop: 8,
    //   paddingBottom: 8,
    // },
    // '& > .sidebar-section:not(:last-child)': {
    //   borderBottom: `1px solid ${theme.palette.divider}`,
    // },
  },
  divider: {
    margin: theme.spacing(2, 0),
  },
  sectionGroup: {
    /* necessary for child flexing on msedge and ff */
    minHeight: 0,
    minWidth: 0,
    flex: 1,
    // /* expand to fill the entire height on mobile */
    // @media(max-width: ${ p => p.theme.breakpoints[1] }) {
    //   height: 100 %;
    //   align - items: center;
    // }
  },
  responsiveFlex: {
    display: 'flex',
    flexDirection: 'column',
  },
  section: {
    margin: theme.spacing(1, 0),
    padding: theme.spacing(0, 1.5),
    // [theme.breakpoints.down('sm')]: {
    //   margin: 0,
    //   padding: 0,
    // },
    '& .no-margin': {
      margin: 0,
    },
    '& .no-padding': {
      padding: 0,
    },
    // @media(max-width: ${ p => p.theme.breakpoints[0] }) {
    //   margin: 0;
    //   padding: 0;
    // }
    '&:empty': {
      display: 'none',
    },
  },
  primaryItems: {
    overflow: 'auto',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    '-ms-overflow-style': '-ms-autohiding-scrollbar',
    // @media (max-height: 600px) and (min-width: ${p => p.theme.breakpoints[1]}) {
    //   border-bottom: 1px solid ${p => p.theme.gray3};
    //   padding-bottom: ${space(1)};
    //   box-shadow: rgba(0, 0, 0, 0.15) 0px -10px 10px inset;
    //   &::-webkit-scrollbar {
    //     background-color: transparent;
    //     width: 8px;
    //   }
    //   &::-webkit-scrollbar-thumb {
    //     background: ${p => p.theme.gray3};
    //     border-radius: 8px;
    //   }
    // }
    // @media (max-width: ${p => p.theme.breakpoints[1]}) {
    //   overflow-y: visible;
    //   flex-direction: row;
    //   height: 100%;
    //   align-items: center;
    //   border-right: 1px solid ${p => p.theme.gray3};
    //   padding-right: ${space(1)};
    //   margin-right: ${space(0.5)};
    //   box-shadow: rgba(0, 0, 0, 0.15) -10px 0px 10px inset;
    //   ::-webkit-scrollbar {
    //     display: none;
    //   }
    // }
  },
  collapseIcon: {
    width: 24,
    height: 24,
    transition: 'transform 0.12s ease 0s',
    '&.collapsed': {
      transform: 'rotate(180deg)',
    },
  },
  collapsedIcon: {},
  logo: {
    animation: '$bounce 1s 0.5s',
    animationFillMode: 'both',
    marginBottom: theme.spacing(2),
  },
  '@keyframes bounce': {
    '0%,20%,40%,60%,80%,to': { animationTimingFunction: 'cubic-bezier(.215, .61, .355, 1)' },
    '0%': { opacity: 0, transform: 'scale3d(0.3, 0.3, 0.3)' },
    '20%': { transform: 'scale3d(1.1, 1.1, 1.1)' },
    '40%': { transform: 'scale3d(0.9, 0.9, 0.9)' },
    '60%': { opacity: 1, transform: 'scale3d(1.03, 1.03, 1.03)' },
    '80%': { transform: 'scale3d(.97, .97, .97)' },
    to: { opacity: 1, transform: 'scaleX(1)' },
  },
}))

interface SidebarSectionGroupProps extends PropsWithChildren {
  className?: string
}

const SidebarSectionGroup: FC<SidebarSectionGroupProps> = ({ children, className, ...props }) => {
  const classes = useStyles()
  return (
    <div className={cn(classes.responsiveFlex, className)} {...props}>
      {children}
    </div>
  )
}

interface SidebarSectionGroupPrimaryProps extends PropsWithChildren {}

const SidebarSectionGroupPrimary: FC<SidebarSectionGroupPrimaryProps> = ({
  children,
  ...props
}) => {
  const classes = useStyles()
  return (
    <SidebarSectionGroup className={classes.sectionGroup} {...props}>
      {children}
    </SidebarSectionGroup>
  )
}

interface SidebarSectionProps extends PropsWithChildren {
  noMargin?: boolean
  noPadding?: boolean
}

const SidebarSection: FC<SidebarSectionProps> = ({ children, noMargin, noPadding }) => {
  const classes = useStyles()
  return (
    <SidebarSectionGroup
      className={cn(classes.section, {
        'no-margin': noMargin,
        'no-padding': noPadding,
      })}
    >
      {children}
    </SidebarSectionGroup>
  )
}

interface StyledIconChevronProps {
  collapsed?: boolean
}

const StyledIconChevron: FC<StyledIconChevronProps> = ({ collapsed }) => {
  const classes = useStyles()
  return <IoIosArrowDropleft className={cn(classes.collapseIcon, { collapsed })} />
}

interface PrimaryItemsProps extends PropsWithChildren {
  collapsed?: boolean
}

const PrimaryItems: FC<PrimaryItemsProps> = ({ children }) => {
  const classes = useStyles()
  return <div className={classes.primaryItems}>{children}</div>
}

interface GlobalSidebarProps {
  collapsed?: boolean
  temporary?: boolean
  onClose?: () => void
  toggleCollapse: () => void
  toggleTemporary: () => void
}

const GlobalSidebar: FC<GlobalSidebarProps> = ({
  temporary = false,
  collapsed,
  onClose,
  toggleCollapse,
  toggleTemporary,
}) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const theme = useTheme()
  const match = useRouteMatch<{ tenantId: string }>()
  const isDesktop = useMediaQuery(theme.breakpoints.up('sm'), {
    defaultMatches: true,
  })
  const shouldHideSidebar = isDesktop ? false : temporary
  const shouldCollapseSidebar = isDesktop ? collapsed : false
  const [currentPanel, setCurrentPanel] = useState('')
  const [, setShowPanel] = useState(false)
  const [horizontal] = useState(false)
  useKeyPressEvent('[', toggleCollapse)

  // const [collapsed, setCollapsed] = useState(defaultCollapsed || false)
  // const toggleSidebar = useCallback(() => setCollapsed(!collapsed), [collapsed, setCollapsed])
  const hasPanel = !!currentPanel
  const orientation = horizontal ? 'top' : 'left'
  const sidebarItemProps = {
    orientation,
    collapsed: shouldCollapseSidebar,
    hasPanel,
  } as const
  const hidePanel = useCallback(() => {
    if (!currentPanel) return
    setShowPanel(false)
    setCurrentPanel('')
  }, [currentPanel])

  const handleHideSidebar = useCallback(() => {
    toggleTemporary()
    onClose && onClose()
  }, [toggleTemporary, onClose])

  return (
    <MuiThemeProvider theme={darkTheme}>
      <Drawer
        anchor="left"
        classes={{
          paper: cn(classes.drawer, {
            [classes.drawerExpanded]: !shouldCollapseSidebar,
            [classes.drawerCollapsed]: shouldCollapseSidebar,
          }),
        }}
        onClose={handleHideSidebar}
        open={!shouldHideSidebar}
        variant={isDesktop ? 'persistent' : 'temporary'}
      >
        <SidebarSectionGroupPrimary>
          <SidebarSection>
            <Logo className={classes.logo} size={22} vertical={collapsed} dark noGutters />
          </SidebarSection>
          <SidebarSection>
            <SidebarDropdown
              orientation={orientation}
              collapsed={shouldCollapseSidebar}
              // org={organization}
              // user={user}
              // config={config}
            />
          </SidebarSection>
          <PrimaryItems>
            <SidebarSection>
              <SidebarItem
                {...sidebarItemProps}
                onClick={hidePanel}
                icon={<ProjectIcon size={20} />}
                label={t<string, string>('navigation.projects')}
                to={`/${match.params.tenantId}/projects`}
                id="projects"
              />
            </SidebarSection>
            <SidebarSection>
              <SidebarItem
                {...sidebarItemProps}
                onClick={hidePanel}
                icon={<SettingsIcon size={20} />}
                label={t<string, string>('navigation.settings.title')}
                to={`/${match.params.tenantId}/settings`}
                id="settings"
              />
            </SidebarSection>
          </PrimaryItems>
        </SidebarSectionGroupPrimary>
        <SidebarSectionGroup>
          <SidebarSection>
            {isDesktop && (
              <SidebarItem
                id="collapse"
                data-test-id="sidebar-collapse"
                {...sidebarItemProps}
                icon={<StyledIconChevron collapsed={shouldCollapseSidebar} />}
                label={
                  shouldCollapseSidebar
                    ? t<string, string>('common.actions.expand')
                    : t<string, string>('common.actions.collapse')
                }
                onClick={toggleCollapse}
              />
            )}
          </SidebarSection>
        </SidebarSectionGroup>
      </Drawer>
    </MuiThemeProvider>
  )
}

GlobalSidebar.propTypes = {
  onClose: PropTypes.func,
  temporary: PropTypes.bool.isRequired,
  collapsed: PropTypes.bool.isRequired,
  toggleCollapse: PropTypes.func.isRequired,
  toggleTemporary: PropTypes.func.isRequired,
}

const mapStateToProps = (stores: any) => ({
  temporary: stores.viewStore.isGlobalSidebarTemporary,
  collapsed: stores.viewStore.isGlobalSidebarCollapsed,
  toggleCollapse: stores.viewStore.toggleGlobalSidebarCollapsed,
  toggleTemporary: stores.viewStore.toggleGlobalSidebarTemporary,
})

export default compose(inject(mapStateToProps))(GlobalSidebar)
