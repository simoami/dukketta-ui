import React from 'react'
import { Switch, Redirect } from 'react-router-dom'
import Loadable from 'react-loadable'
import ComponentLoader from 'components/ComponentLoader'
import { Main as MainLayout, Wide as WideLayout, Settings as SettingsLayout } from 'layouts'
import RouteWithLayout from 'components/RouteWithLayout'
import Authenticated from 'components/Authenticated'

const DashboardPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "dashboard" */ 'pages/Dashboard'),
  loading: ComponentLoader,
})

const ProjectsPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "projects" */ 'pages/projects/Projects'),
  loading: ComponentLoader,
})

const ProjectPage = Loadable({
  loader: () => import(/* webpackChunkName: "project" */ 'pages/projects/Project'),
  loading: ComponentLoader,
})

const EntityPage = Loadable({
  loader: () => import(/* webpackChunkName: "entity" */ 'pages/entities/Entity'),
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
  loader: () => import(/* webpackChunkName: "account-profile" */ 'pages/account/Profile'),
  loading: ComponentLoader,
})
const EmailsPage = Loadable({
  loader: () => import(/* webpackChunkName: "account-emails" */ 'pages/account/Emails'),
  loading: ComponentLoader,
})
const ProfilePasswordPage = Loadable({
  loader: () => import(/* webpackChunkName: "account-password" */ 'pages/account/Password'),
  loading: ComponentLoader,
})

const MembersPage = Loadable({
  loader: () => import(/* webpackChunkName: "members" */ 'pages/settings/organization/Members'),
  loading: ComponentLoader,
})

const OrganizationSettingsPage = Loadable({
  loader: () => import(/* webpackChunkName: "organization-settings" */ 'pages/settings/organization/Settings'),
  loading: ComponentLoader,
})

const ApiKeysPage = Loadable({
  loader: () => import(/* webpackChunkName: "api-keys" */ 'pages/settings/organization/ApiKeys'),
  loading: ComponentLoader,
})

const NotFoundPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "not-found" */ 'pages/errors/NotFound'),
  loading: ComponentLoader,
})

const ClientRoutes = () => {
  return (
    <Switch>
      <Redirect
        exact
        from="/"
        to="/projects"
      />
      <Authenticated
        path="/dashboard"
        layout={WideLayout}
        component={DashboardPage}
      />
      <Authenticated
        exact
        path="/projects"
        layout={WideLayout}
        component={ProjectsPage}
      />
      <Authenticated
        exact
        path="/projects/:projectId"
        layout={MainLayout}
        component={ProjectPage}
      />
      <Authenticated
        path="/entities/:entityId"
        layout={MainLayout}
        component={EntityPage}
      />
      <Authenticated
        path="/flows/:flowId"
        layout={MainLayout}
        component={FlowPage}
      />
      <Authenticated
        path="/reports"
        layout={WideLayout}
        component={ReportsPage}
      />
      <Authenticated
        path="/account/profile"
        exact
        layout={SettingsLayout}
        component={ProfilePage}
      />
      <Authenticated
        path="/account/emails"
        exact
        layout={SettingsLayout}
        component={EmailsPage}
      />
      <Authenticated
        path="/account/security"
        layout={SettingsLayout}
        component={ProfilePasswordPage}
      />
      <Authenticated
        path="/organization/members"
        layout={SettingsLayout}
        component={MembersPage}
      />
      <Authenticated
        path="/organization/settings"
        layout={SettingsLayout}
        component={OrganizationSettingsPage}
      />
      <Authenticated
        path="/organization/api-keys"
        layout={SettingsLayout}
        component={ApiKeysPage}
      />
      <RouteWithLayout
        layout={WideLayout}
        component={NotFoundPage}
      />
    </Switch>
  )
}

export default ClientRoutes
