const pathPrefix = '/settings/account'

const navigation = ({ t, match }) => [
  {
    name: t('Account'),
    items: [
      {
        path: `/${match.params.tenantId}${pathPrefix}`,
        title: t('Account Details'),
        index: true,
        description: t(
          'Change your account details and preferences (e.g. timezone/clock, avatar, language)',
        ),
        id: 'profile',
      },
      {
        path: `/${match.params.tenantId}${pathPrefix}/security`,
        title: t('Security'),
        description: t('Change your account password and/or two factor authentication'),
        id: 'security',
      },
      {
        path: `/${match.params.tenantId}${pathPrefix}/emails`,
        title: t('Emails'),
        description: t(
          'Add or remove secondary emails, change your primary email, verify your emails',
        ),
      },
    ],
  },
]

export default navigation
