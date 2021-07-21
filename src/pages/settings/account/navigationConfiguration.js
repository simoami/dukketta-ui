
const pathPrefix = '/settings/account'

const navigation = ({ t }) => ([
  {
    name: t('Account'),
    items: [
      {
        path: `${pathPrefix}`,
        title: t('Account Details'),
        index: true,
        description: t(
          'Change your account details and preferences (e.g. timezone/clock, avatar, language)',
        ),
        id: 'profile',
      },
      {
        path: `${pathPrefix}/security`,
        title: t('Security'),
        description: t('Change your account password and/or two factor authentication'),
        id: 'security',
      },
      {
        path: `${pathPrefix}/emails`,
        title: t('Emails'),
        description: t(
          'Add or remove secondary emails, change your primary email, verify your emails',
        ),
      },
    ],
  },
])

export default navigation
