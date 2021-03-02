import Loadable from '@react-loadable/revised'
import ComponentLoader from 'components/ComponentLoader'
import { Minimal as MinimalLayout, Brand as BrandLayout } from 'layouts/'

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

export const redirects = [
  {
    from: '/',
    to: '/switch-team',
    exact: true,
  },
]

export const routes = [
  {
    name: 'Switch Team',
    path: '/switch-team',
    layout: MinimalLayout,
    component: AccountSelectionPage,
    secured: true,
  },
  {
    name: 'Onboarding',
    path: '/onboarding',
    layout: MinimalLayout,
    component: OnboardingPage,
    secured: true,
  },
  {
    name: 'Login',
    path: '/auth/login',
    layout: BrandLayout,
    component: LoginPage,
  },
  {
    name: 'MFA Login',
    path: '/auth/2fa',
    layout: BrandLayout,
    component: MFALoginPage,
  },
  {
    name: 'Sign Up',
    path: '/auth/signup',
    layout: MinimalLayout,
    component: SignupPage,
  },
  {
    name: 'Sign Up',
    path: '/auth/signup',
    layout: MinimalLayout,
    component: SignupPage,
  },
  {
    name: 'Password Recovery',
    path: '/auth/recover',
    layout: BrandLayout,
    component: RecoverPasswordPage,
  },
  {
    name: 'Password Reset',
    path: '/auth/reset',
    layout: BrandLayout,
    component: ResetPasswordPage,
  },
  {
    name: 'Profile Verified',
    path: '/verified',
    layout: MinimalLayout,
    component: ProfileVerifiedPage,
  },
  {
    name: 'Token Verification',
    path: '/auth/token',
    layout: MinimalLayout,
    component: TokensPage,
  },
  {
    name: 'Unapproved Location',
    path: '/errors/unapproved-location',
    layout: MinimalLayout,
    component: UnapprovedLocationPage,
  },
]
