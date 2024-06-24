export interface User {
  readonly id: string
  firstName: string
  lastName: string
  name: string
  username: string
  password?: string
  twoFactorEnabled?: boolean
  primaryEmail: number
  email: string
  lastLogin?: string
  lockoutSince?: string
  accessFailedCount: number
  active: boolean
  title?: string
  phone?: string
  language?: string
  countryCode?: string
  timezone?: string
  profilePicture?: string
  notificationEmails?: NotificationEmails
  checkLocationOnLogin?: boolean
  sortOrder: number
  identities?: any[]
  memberships?: Membership[]
  currentMembership?: Membership
  role?: Role
}

export interface Email {
  readonly id: string
  email: string
  isVerified: boolean
  isPrimary: boolean
  createdAt: Date
}

export interface Project {
  readonly id: string
  name: string
  description?: string
  startPeriod?: Date
  currency?: 'usd' | 'eur'
  forecastYears?: number
  fiscalStartMonth?: number
  visibility: ProjectVisibility
  isOwner?: boolean
  templateId?: number
  organizationId: number
  sortOrder: number
  entities?: Entity[]
  projectMembership?: ProjectMembership
  projectMemberships?: ProjectMembership[]
  stats?: ProjectStats
}

export enum ProjectRole {
  PROJECT_OWNER = 'project_owner',
  COLLABORATOR = 'collaborator',
  OBSERVER = 'observer',
  GUEST = 'guest',
}

export enum ProjectVisibility {
  PRIVATE = 'private',
  TEAM = 'team',
  COLLABORATORS = 'collaborators',
}

export interface ProjectMembership {
  readonly id: string
  projectId: number
  membershipId: number
  roleId: number
  user?: User
  role?: Role
}

export interface ProjectFlowStats {
  inflow: number
  outflow: number
  loan: number
}

export interface ProjectStats {
  entityCount: number
  groupCount: number
  flowCount: number
  flowStats: ProjectFlowStats
}

export interface Entity {
  readonly id: string
  name: string
  description?: string
  createDefaultGroup?: boolean
  projectId: number
  organizationId: number
  sortOrder: number
  groups?: Group[]
  project?: Project
  user?: User
}

export interface Group {
  readonly id: string
  name: string
  description?: string
  entityId: number
  organizationId: number
  sortOrder: number
  flows?: Flow[]
  entity?: Entity
  user?: User
}

interface FlowPricing {
  cash: number[]
  recognition: number[]
  invoice: number[]
}
interface FlowForecast {
  price: number[]
  quantity: number[]
}

type ProfitLossSubcategory =
  | ''
  | 'revenue'
  | 'cogs'
  | 'sga'
  | 'unusual-income'
  | 'unusual-expense'
  | 'other-income'
  | 'other-expense'
  | 'interest-income'
  | 'interest-expense'
  | 'taxes-operating'
  | 'taxes-financing'
  | 'taxes-investing'
  | 'dividends'
  | 'depreciation'

type BalanceSheetSubcategory =
  | ''
  | 'cash'
  | 'receivables'
  | 'prepaid-expenses'
  | 'accrued-income'
  | 'inventory'
  | 'securities'
  | 'other-assets'
  | 'accrued-expenses'
  | 'payables'
  | 'unearned-income'
  | 'debt'
  | 'other-liabilities'
  | 'retained-earnings'
  | 'other-equity'
  | 'funding'

export interface Flow {
  readonly id: string
  name: string
  description?: string
  groupId: number
  organizationId: number
  type: 'inflow' | 'outflow' | 'loan'
  cashFlow: 'operating' | 'investing' | 'financing'
  profitLoss: 'direct' | 'indirect' | 'taxes' | 'dividends' | 'none'
  profitLossSubcategory: ProfitLossSubcategory

  balanceSheet: 'assets' | 'liabilities' | 'equity'
  balanceSheetSubcategory: BalanceSheetSubcategory
  startOffset: number
  disabled: boolean
  pricing: FlowPricing
  forecast: FlowForecast
  seasonality: number[]
  loanData: object
  source: string
  sortOrder: number
  group?: Group
  user?: User
}

export interface Organization {
  readonly id: string
  planId?: number
  name: string
  subdomain: string
  logoUrl?: string
  ipRestrictions?: string
  forceTwoFactor: boolean
  autoJoinDomain: boolean
  onlyAllowDomain: boolean
  currentPeriodEnds?: Date
  stripeSubscriptionId?: number
  stripeCustomerId?: number
  apiKey?: string
  active: boolean
  price: number
  maxProjects: number
  maxUsers: number
  maxForecastYears: number
  features?: string[]
  sortOrder: number
  memberships?: Membership[]
}

export interface Membership {
  readonly id: string
  organizationId: number
  userId?: number
  roleId: number
  accountEmail?: string
  accountPhone?: string
  // activationKey?: string
  accepted: boolean
  grantRoleOnNewProjects: boolean
  role: Role
  user?: User
  organization: Organization
}

export interface Role {
  readonly id: string
  name: string
  description?: string
  scope: 'user' | 'project'
  slug: string
  permissions?: Permission[]
}

export interface Permission {
  readonly id: string
  name: string
  slug: string
}

export enum NotificationEmails {
  SECURITY = 0,
  ACCOUNT = 1,
  GENERAL = 2,
  PROMOTIONS = 3,
}
