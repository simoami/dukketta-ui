const pathPrefix = '/settings/organization'

const navigation = ({ t, match }) => [
  {
    name: t('Organization'),
    items: [
      {
        path: `/${match.params.tenantId}${pathPrefix}`,
        title: t('General Settings'),
        index: true,
        description: t('Configure general settings for an organization'),
        id: 'general',
      },
      {
        path: `/${match.params.tenantId}${pathPrefix}/members`,
        title: t('Members'),
        // show: ({ access }) => access.has('member:read'),
        description: t('Manage user membership for an organization'),
        id: 'members',
      },
      {
        path: `/${match.params.tenantId}${pathPrefix}/api-keys`,
        title: t('API Keys'),
        // show: ({ access, features }) => features.has('api-keys') && access.has('org:admin'),
        id: 'api-keys',
        badge: () => 'new',
      },
    ],
  },
  // {
  //   name: t('Usage & Billing'),
  //   items: [
  //     {
  //       path: `${pathPrefix}/auth`,
  //       title: t('Auth'),
  //       description: t('Configure single sign-on'),
  //       id: 'sso',
  //     },
  //     {
  //       path: `${pathPrefix}/audit-log`,
  //       title: t('Audit Log'),
  //       // show: ({ access }) => access.has('org:write'),
  //       description: t('View the audit log for an organization'),
  //       id: 'audit-log',
  //     },
  //     {
  //       path: `${pathPrefix}/developer-settings/`,
  //       title: t('Developer Settings'),
  //       description: t('Manage developer applications'),
  //       id: 'developer-settings',
  //     },
  //   ],
  // },
]

export default navigation
