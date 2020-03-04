import React from 'react'
import { FormattedMessage } from 'react-intl'
// import SettingsIcon from '@material-ui/icons/Settings'
// import DashboardIcon from '@material-ui/icons/Dashboard'
import ShoppingBasketIcon from '@material-ui/icons/ShoppingBasket'
// import AccountBoxIcon from '@material-ui/icons/AccountBox'

export default [
  {
    title: <FormattedMessage id="navigation.title" />,
    mobileOnly: true,
    pages: [
      // {
      //   title: 'Dashboard',
      //   href: '/dashboard',
      //   icon: <DashboardIcon />,
      // },
      {
        title: <FormattedMessage id="navigation.projects" />,
        href: '/projects',
        icon: <ShoppingBasketIcon />,
      },
      {
        title: <FormattedMessage id="navigation.reports" />,
        href: '/reports',
        icon: <ShoppingBasketIcon />,
      },
      // {
      //   title: 'Settings',
      //   href: '/settings',
      //   icon: <SettingsIcon />,
      // },
    ],
  },
]
