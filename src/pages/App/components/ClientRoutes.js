import Loadable from '@react-loadable/revised'
import ComponentLoader from 'components/ComponentLoader'
import { Wide as WideLayout } from 'layouts'
import OrganizationSettingsLayout from 'pages/settings/organization/organizationSettingsLayout'
import AccountSettingsLayout from 'pages/settings/account/accountSettingsLayout'
import ProjectsLayout from 'pages/projects/projectsLayout'
import ProjectLayout from 'pages/projects/projectLayout'

const DashboardPage = Loadable({
  loader: () => import(/* webpackChunkName: "dashboard" */ 'pages/Dashboard'),
  loading: ComponentLoader,
})

const ProjectsPage = Loadable({
  loader: () => import(/* webpackChunkName: "projects" */ 'pages/projects/Projects'),
  loading: ComponentLoader,
})

const ProjectPage = Loadable({
  loader: () => import(/* webpackChunkName: "project" */ 'pages/projects/Project'),
  loading: ComponentLoader,
})

const ReportOverviewPage = Loadable({
  loader: () => import(/* webpackChunkName: "project" */ 'pages/projects/Reports/Overview'),
  loading: ComponentLoader,
})

const FlowPage = Loadable({
  loader: () => import(/* webpackChunkName: "entity" */ 'pages/flows/Flow'),
  loading: ComponentLoader,
})

const ReportsPage = Loadable({
  loader: () => import(/* webpackChunkName: "reports" */ 'pages/Reports'),
  loading: ComponentLoader,
})

const ProfilePage = Loadable({
  loader: () => import(/* webpackChunkName: "account-profile" */ 'pages/settings/account/Profile'),
  loading: ComponentLoader,
})
const EmailsPage = Loadable({
  loader: () => import(/* webpackChunkName: "account-emails" */ 'pages/settings/account/Emails'),
  loading: ComponentLoader,
})
const ProfilePasswordPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "account-password" */ 'pages/settings/account/Password'),
  loading: ComponentLoader,
})

const MembersPage = Loadable({
  loader: () => import(/* webpackChunkName: "members" */ 'pages/settings/organization/Members'),
  loading: ComponentLoader,
})

const OrganizationSettingsPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "organization-settings" */ 'pages/settings/organization/Settings'),
  loading: ComponentLoader,
})

const ApiKeysPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "api-keys" */ 'pages/settings/organization/ApiKeys/ApiKeys'),
  loading: ComponentLoader,
})
const ApiKeyPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "api-key" */ 'pages/settings/organization/ApiKeys/ApiKey'),
  loading: ComponentLoader,
})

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
    component: DashboardPage,
    secured: true,
  },
  {
    id: 'projects',
    name: 'Projects',
    path: '/:tenantId/projects',
    exact: true,
    layout: ProjectsLayout,
    component: ProjectsPage,
    secured: true,
  },
  {
    id: 'project',
    name: 'Project',
    path: '/:tenantId/projects/:projectId',
    exact: true,
    layout: ProjectLayout,
    component: ProjectPage,
    secured: true,
  },
  {
    name: 'Reports',
    path: '/:tenantId/projects/:projectId/reports',
    // exact: true,
    layout: ProjectLayout,
    component: ReportOverviewPage,
    secured: true,
  },
  {
    id: 'flow',
    name: 'Flow',
    path: '/:tenantId/flows/:flowId',
    layout: ProjectLayout,
    component: FlowPage,
    secured: true,
  },
  {
    name: 'Reports',
    path: '/:tenantId/reports',
    layout: WideLayout,
    component: ReportsPage,
    secured: true,
  },
  // {
  //   name: 'Settings',
  //   path: '/settings',
  //   exact: true,
  //   layout: WideLayout,
  //   component: SettingsIndexPage,
  //   secured: true,
  // },
  {
    name: 'Account',
    path: '/:tenantId/settings/account',
    exact: true,
    layout: AccountSettingsLayout,
    component: ProfilePage,
    secured: true,
  },
  {
    name: 'Emails',
    path: '/:tenantId/settings/account/emails',
    layout: AccountSettingsLayout,
    component: EmailsPage,
    secured: true,
  },
  {
    name: 'Security',
    path: '/:tenantId/settings/account/security',
    layout: AccountSettingsLayout,
    component: ProfilePasswordPage,
    secured: true,
  },
  {
    name: 'Organization',
    path: '/:tenantId/settings/organization',
    exact: true,
    layout: OrganizationSettingsLayout,
    component: OrganizationSettingsPage,
    secured: true,
  },
  {
    name: 'Members',
    path: '/:tenantId/settings/organization/members',
    layout: OrganizationSettingsLayout,
    component: MembersPage,
    secured: true,
  },
  {
    id: 'api-keys',
    name: 'API Keys',
    path: '/:tenantId/settings/organization/api-keys',
    exact: true,
    layout: OrganizationSettingsLayout,
    component: ApiKeysPage,
    secured: true,
  },
  {
    id: 'api-key',
    name: 'API Key',
    path: '/:tenantId/settings/organization/api-keys/:apiKey',
    layout: OrganizationSettingsLayout,
    component: ApiKeyPage,
    secured: true,
  },
]
