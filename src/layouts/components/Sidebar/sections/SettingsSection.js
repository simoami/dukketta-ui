import React from 'react'
import { FormattedMessage } from 'react-intl'
import SettingsIcon from '@material-ui/icons/Settings'
import AccountCircleIcon from '@material-ui/icons/AccountCircle'
import TextboxPasswordIcon from 'components/SvgIcons/TextboxPassword'
import EmailMultipleIcon from 'components/SvgIcons/EmailMultipleOutline'
import AccountGroupIcon from 'components/SvgIcons/AccountGroup'

export default [
  {
    title: <FormattedMessage id="navigation.account.title" />,
    pages: [
      // {
      //   title: 'Dashboard',
      //   href: '/dashboard',
      //   icon: <DashboardIcon />,
      // },
      {
        title: <FormattedMessage id="navigation.profile.title" />,
        href: '/account/profile',
        exact: true,
        icon: <AccountCircleIcon />,
      },
      {
        title: <FormattedMessage id="navigation.emailAddresses.title" />,
        href: '/account/emails',
        exact: true,
        icon: <EmailMultipleIcon />,
      },
      {
        title: <FormattedMessage id="navigation.password.title" />,
        href: '/account/password',
        icon: <TextboxPasswordIcon />,
      },
      // {
      //   title: 'Settings',
      //   href: '/settings',
      //   icon: <SettingsIcon />,
      // },
    ],
  },
  {
    title: <FormattedMessage id="navigation.organization.title" />,
    pages: [
      // {
      //   title: 'Dashboard',
      //   href: '/dashboard',
      //   icon: <DashboardIcon />,
      // },
      {
        title: <FormattedMessage id="navigation.members.title" />,
        href: '/organization/members',
        icon: <AccountGroupIcon />,
      },
      {
        title: <FormattedMessage id="navigation.settings.title" />,
        href: '/organization/settings',
        icon: <SettingsIcon />,
      },
      // {
      //   title: 'Settings',
      //   href: '/settings',
      //   icon: <SettingsIcon />,
      // },
    ],
  },
]
