import React from 'react'
import { Switch, Redirect } from 'react-router-dom'
import RouteWithLayout from 'components/RouteWithLayout'
import Authenticated from 'components/Authenticated'
import Unauthenticated from 'components/Unauthenticated'
import Loadable from 'react-loadable'
import ComponentLoader from 'components/ComponentLoader'
import { Minimal as MinimalLayout, Brand as BrandLayout } from 'layouts/'
// import {
//   Dashboard as DashboardView,
//   ProductList as ProductListView,
//   UserList as UserListView,
//   Typography as TypographyView,
//   Icons as IconsView,
//   Account as AccountView,
//   Settings as SettingsView,
//   SignUp as SignUpView,
//   SignIn as SignInView,
//   NotFound as NotFoundView,
// } from './pages'

const LoginPage = Loadable({
  loader: () => import(/* webpackChunkName: "login" */ 'pages/auth/Login'),
  loading: ComponentLoader,
})
const MFALoginPage = Loadable({
  loader: () => import(/* webpackChunkName: "login-2fa" */ 'pages/auth/MFALogin'),
  loading: ComponentLoader,
})

const SignupPage = Loadable({
  loader: () => import(/* webpackChunkName: "signup" */ 'pages/auth/Signup'),
  loading: ComponentLoader,
})

const RecoverPasswordPage = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "recover-password" */ 'pages/auth/RecoverPassword'
    ),
  loading: ComponentLoader,
})

const ResetPasswordPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "reset-password" */ 'pages/auth/ResetPassword'),
  loading: ComponentLoader,
})

const TokensPage = Loadable({
  loader: () => import(/* webpackChunkName: "tokens" */ 'pages/auth/Tokens'),
  loading: ComponentLoader,
})

const ProfileVerifiedPage = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "profile-verified" */ 'pages/ProfileVerified'
    ),
  loading: ComponentLoader,
})

const AccountSelectionPage = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "account-selection" */ 'pages/AccountSelection'
    ),
  loading: ComponentLoader,
})

const OnboardingPage = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "onboarding" */ 'pages/Onboarding'
    ),
  loading: ComponentLoader,
})

const UnapprovedLocationPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "unapproved-location" */ 'pages/errors/UnapprovedLocation'),
  loading: ComponentLoader,
})

const NotFoundPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "not-found" */ 'pages/errors/NotFound'),
  loading: ComponentLoader,
})

const Routes = () => {
  return (
    <Switch>
      <Redirect exact from="/" to="/switch-team" />
      <Authenticated
        path="/switch-team"
        layout={MinimalLayout}
        component={AccountSelectionPage}
      />
      <Authenticated
        path="/onboarding"
        layout={MinimalLayout}
        component={OnboardingPage}
      />
      <Unauthenticated
        path="/auth/login"
        layout={BrandLayout}
        component={LoginPage}
      />
      <Unauthenticated
        path="/auth/2fa"
        layout={BrandLayout}
        component={MFALoginPage}
      />
      <Unauthenticated
        path="/auth/signup"
        layout={MinimalLayout}
        component={SignupPage}
      />
      <RouteWithLayout
        path="/auth/recover"
        layout={BrandLayout}
        component={RecoverPasswordPage}
      />
      <RouteWithLayout
        path="/auth/reset"
        layout={BrandLayout}
        component={ResetPasswordPage}
      />
      <RouteWithLayout
        path="/verified"
        layout={MinimalLayout}
        component={ProfileVerifiedPage}
      />
      <RouteWithLayout
        path="/auth/token"
        layout={MinimalLayout}
        component={TokensPage}
      />
      <RouteWithLayout
        path="/errors/unapproved-location"
        layout={MinimalLayout}
        component={UnapprovedLocationPage}
      />
      <RouteWithLayout
        layout={MinimalLayout}
        component={NotFoundPage}
      />
    </Switch>
  )
}

export default Routes
