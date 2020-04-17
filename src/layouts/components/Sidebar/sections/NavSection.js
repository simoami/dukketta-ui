import React from 'react'
import { Trans } from 'react-i18next'
// import SettingsIcon from '@material-ui/icons/Settings'
// import DashboardIcon from '@material-ui/icons/Dashboard'
import ShoppingBasketIcon from '@material-ui/icons/ShoppingBasket'
// import AccountBoxIcon from '@material-ui/icons/AccountBox'

export default [
  {
    title: <Trans i18nKey="navigation.title" />,
    mobileOnly: true,
    pages: [
      // {
      //   title: 'Dashboard',
      //   href: '/dashboard',
      //   icon: <DashboardIcon />,
      // },
      {
        title: <Trans i18nKey="navigation.projects" />,
        href: '/projects',
        icon: <ShoppingBasketIcon />,
      },
      {
        title: <Trans i18nKey="navigation.reports" />,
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
