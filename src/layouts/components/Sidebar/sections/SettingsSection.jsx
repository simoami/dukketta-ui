import React from 'react'
import SettingsIcon from '@material-ui/icons/Settings'
import AccountCircleIcon from '@material-ui/icons/AccountCircle'
import LockIcon from '@material-ui/icons/Lock'
import EmailMultipleIcon from '@/components/SvgIcons/EmailMultipleOutline'
import AccountGroupIcon from '@/components/SvgIcons/AccountGroup'
import { Trans } from 'react-i18next'

export default [
  {
    title: <Trans i18nKey="navigation.account.title" />,
    pages: [
      // {
      //   title: 'Dashboard',
      //   href: '/dashboard',
      //   icon: <DashboardIcon />,
      // },
      {
        title: <Trans i18nKey="navigation.profile.title" />,
        href: '/account/profile',
        exact: true,
        icon: <AccountCircleIcon />,
      },
      {
        title: <Trans i18nKey="navigation.security.title" />,
        href: '/account/security',
        icon: <LockIcon />,
      },
      {
        title: <Trans i18nKey="navigation.emailAddresses.title" />,
        href: '/account/emails',
        exact: true,
        icon: <EmailMultipleIcon />,
      },
      // {
      //   title: 'Settings',
      //   href: '/settings',
      //   icon: <SettingsIcon />,
      // },
    ],
  },
  {
    title: <Trans i18nKey="navigation.organizations.title" />,
    pages: [
      // {
      //   title: 'Dashboard',
      //   href: '/dashboard',
      //   icon: <DashboardIcon />,
      // },
      {
        title: <Trans i18nKey="navigation.organizations.members.title" />,
        href: '/organization/members',
        icon: <AccountGroupIcon />,
      },
      {
        title: <Trans i18nKey="navigation.organizations.settings.title" />,
        href: '/settings/organization',
        icon: <SettingsIcon />,
      },
      // {
      //   title: <Trans i18nKey="navigation.organizations.apiKeys.title" />,
      //   href: '/organization/api-keys',
      //   icon: <SettingsIcon />,
      // },
    ],
  },
]
