import { lazy } from 'react'
import { Minimal as MinimalLayout, Brand as BrandLayout } from '@/layouts/'

const Login = lazy(() => import(/* webpackChunkName: "login" */ '@/pages/auth/Login'))

const MFALogin = lazy(() => import(/* webpackChunkName: "login-2fa" */ '@/pages/auth/MFALogin'))

const Signup = lazy(() => import(/* webpackChunkName: "signup" */ '@/pages/auth/Signup'))

const RecoverPassword = lazy(() =>
  import(/* webpackChunkName: "recover-password" */ '@/pages/auth/RecoverPassword'),
)

const ResetPassword = lazy(() =>
  import(/* webpackChunkName: "reset-password" */ '@/pages/auth/ResetPassword'),
)

const Tokens = lazy(() => import(/* webpackChunkName: "tokens" */ '@/pages/auth/Tokens'))

const ProfileVerified = lazy(() =>
  import(/* webpackChunkName: "profile-verified" */ '@/pages/ProfileVerified'),
)

const AccountSelection = lazy(() =>
  import(/* webpackChunkName: "account-selection" */ '@/pages/AccountSelection'),
)

const Onboarding = lazy(() => import(/* webpackChunkName: "onboarding" */ '@/pages/Onboarding'))

const UnapprovedLocation = lazy(() =>
  import(/* webpackChunkName: "unapproved-location" */ '@/pages/errors/UnapprovedLocation'),
)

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
    component: AccountSelection,
    secured: true,
  },
  {
    name: 'Onboarding',
    path: '/onboarding',
    layout: MinimalLayout,
    component: Onboarding,
    secured: true,
  },
  {
    name: 'Login',
    path: '/auth/login',
    layout: BrandLayout,
    component: Login,
  },
  {
    name: 'MFA Login',
    path: '/auth/2fa',
    layout: BrandLayout,
    component: MFALogin,
  },
  {
    name: 'Sign Up',
    path: '/auth/signup',
    layout: MinimalLayout,
    component: Signup,
  },
  {
    name: 'Sign Up',
    path: '/auth/signup',
    layout: MinimalLayout,
    component: Signup,
  },
  {
    name: 'Password Recovery',
    path: '/auth/recover',
    layout: BrandLayout,
    component: RecoverPassword,
  },
  {
    name: 'Password Reset',
    path: '/auth/reset',
    layout: BrandLayout,
    component: ResetPassword,
  },
  {
    name: 'Profile Verified',
    path: '/auth/verified',
    layout: MinimalLayout,
    component: ProfileVerified,
  },
  {
    name: 'Token Verification',
    path: '/auth/token',
    layout: MinimalLayout,
    component: Tokens,
  },
  {
    name: 'Unapproved Location',
    path: '/errors/unapproved-location',
    layout: MinimalLayout,
    component: UnapprovedLocation,
  },
]
