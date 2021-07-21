import React from 'react'
import { Trans } from 'react-i18next'
import AccountCircleIcon from '@material-ui/icons/AccountCircle'
import SwapHorizIcon from '@material-ui/icons/SwapHoriz'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
import { getSubdomain } from 'core/helpers/common'

const gotoSwitchAccounts = () => {
  const subdomain = getSubdomain()
  let redirectUrl = `${__CONFIG__.publicUrl.replace(
    '{subdomain}',
    'app',
  )}/switch-team`
  if (subdomain !== 'app') {
    const url = window.location.href
    redirectUrl = `${redirectUrl}?previous=${url}`
  }
  window.location.replace(redirectUrl)
}

export default ({ noSwitchTeam, noProfile, logout }) => {
  let pages = [
    {
      id: 'account-profile',
      title: <Trans i18nKey="navigation.account.title" />,
      href: '/account/profile',
      exact: true,
      icon: <AccountCircleIcon />,
    },
    {
      id: 'switch-team',
      title: <Trans i18nKey="navigation.switchTeam.title" />,
      onClick: gotoSwitchAccounts,
      icon: <SwapHorizIcon />,
    },
    {
      title: <Trans i18nKey="navigation.logout.title" />,
      onClick: () => logout(true),
      icon: <ExitToAppIcon />,
    },
  ]
  if (noProfile) {
    pages = pages.filter(p => p.id !== 'account-profile')
  }
  if (noSwitchTeam) {
    pages = pages.filter(p => p.id !== 'switch-team')
  }
  return [
    {
      title: 'More',
      mobileOnly: true,
      pages,
    },
  ]
}
