import { lazy } from 'react'
import { Wide as WideLayout } from '@/layouts'
import OrganizationSettingsLayout from '@/pages/settings/organization/organizationSettingsLayout'
import AccountSettingsLayout from '@/pages/settings/account/accountSettingsLayout'
import ProjectsLayout from '@/pages/projects/projectsLayout'
import ProjectLayout from '@/pages/projects/projectLayout'

const Dashboard = lazy(() => import(/* webpackChunkName: "dashboard" */ '@/pages/Dashboard'))

const Projects = lazy(() => import(/* webpackChunkName: "projects" */ '@/pages/projects/Projects'))

const Project = lazy(() => import(/* webpackChunkName: "project" */ '@/pages/projects/Project'))

const ReportOverview = lazy(() =>
  import(/* webpackChunkName: "project" */ '@/pages/projects/Reports/Overview'),
)

const Flow = lazy(() => import(/* webpackChunkName: "entity" */ '@/pages/flows/Flow'))

const Reports = lazy(() => import(/* webpackChunkName: "reports" */ '@/pages/Reports'))

const Profile = lazy(() =>
  import(/* webpackChunkName: "account-profile" */ '@/pages/settings/account/Profile'),
)

const Emails = lazy(() =>
  import(/* webpackChunkName: "account-emails" */ '@/pages/settings/account/Emails'),
)

const ProfilePassword = lazy(() =>
  import(/* webpackChunkName: "account-password" */ '@/pages/settings/account/Password'),
)

const Members = lazy(() =>
  import(/* webpackChunkName: "members" */ '@/pages/settings/organization/Members'),
)

const OrganizationSettings = lazy(() =>
  import(/* webpackChunkName: "organization-settings" */ '@/pages/settings/organization/Settings'),
)

const ApiKeys = lazy(() =>
  import(/* webpackChunkName: "api-keys" */ '@/pages/settings/organization/ApiKeys/ApiKeys'),
)

const ApiKey = lazy(() =>
  import(/* webpackChunkName: "api-key" */ '@/pages/settings/organization/ApiKeys/ApiKey'),
)

export const redirects = [
  {
    from: '/:tenantId/',
    to: '/:tenantId/projects',
    exact: true,
  },
  {
    from: '/:tenantId/settings',
    to: '/:tenantId/settings/organization',
    exact: true,
  },
]

export const routes = [
  {
    name: 'Dashboard',
    path: 'dashboard',
    exact: true,
    layout: WideLayout,
    component: Dashboard,
    secured: true,
  },
  {
    id: 'projects',
    name: 'Projects',
    path: '/:tenantId/projects',
    exact: true,
    layout: ProjectsLayout,
    component: Projects,
    secured: true,
  },
  {
    id: 'project',
    name: 'Project',
    path: '/:tenantId/projects/:projectId',
    exact: true,
    layout: ProjectLayout,
    component: Project,
    secured: true,
  },
  {
    name: 'Reports',
    path: '/:tenantId/projects/:projectId/reports',
    // exact: true,
    layout: ProjectLayout,
    component: ReportOverview,
    secured: true,
  },
  {
    id: 'flow',
    name: 'Flow',
    path: '/:tenantId/flows/:flowId',
    layout: ProjectLayout,
    component: Flow,
    secured: true,
  },
  {
    name: 'Reports',
    path: '/:tenantId/reports',
    layout: WideLayout,
    component: Reports,
    secured: true,
  },
  // {
  //   name: 'Settings',
  //   path: '/settings',
  //   exact: true,
  //   layout: WideLayout,
  //   component: SettingsIndex,
  //   secured: true,
  // },
  {
    name: 'Account',
    path: '/:tenantId/settings/account',
    exact: true,
    layout: AccountSettingsLayout,
    component: Profile,
    secured: true,
  },
  {
    name: 'Emails',
    path: '/:tenantId/settings/account/emails',
    layout: AccountSettingsLayout,
    component: Emails,
    secured: true,
  },
  {
    name: 'Security',
    path: '/:tenantId/settings/account/security',
    layout: AccountSettingsLayout,
    component: ProfilePassword,
    secured: true,
  },
  {
    name: 'Organization',
    path: '/:tenantId/settings/organization',
    exact: true,
    layout: OrganizationSettingsLayout,
    component: OrganizationSettings,
    secured: true,
  },
  {
    name: 'Members',
    path: '/:tenantId/settings/organization/members',
    layout: OrganizationSettingsLayout,
    component: Members,
    secured: true,
  },
  {
    id: 'api-keys',
    name: 'API Keys',
    path: '/:tenantId/settings/organization/api-keys',
    exact: true,
    layout: OrganizationSettingsLayout,
    component: ApiKeys,
    secured: true,
  },
  {
    id: 'api-key',
    name: 'API Key',
    path: '/:tenantId/settings/organization/api-keys/:apiKey',
    layout: OrganizationSettingsLayout,
    component: ApiKey,
    secured: true,
  },
]
