import { configure } from 'mobx'
import ViewStore from './view.store'
import AuthStore from './auth.store'
import UserStore from './user.store'
import MemberStore from './member.store'
import DashboardStore from './dashboard.store'
import ProjectStore from './project.store'
import ProjectTemplateStore from './project-template.store'
import EntityStore from './entity.store'
import GroupStore from './group.store'
import FlowStore from './flow.store'
import FlowPresetStore from './flow-preset.store'
import FlowPricingStore from './flow-pricing.store'
import FlowForecastingStore from './flow-forecasting.store'
import ReportStore from './report.store'
import TokenStore from './token.store'
import OrganizationStore from './organization.store'
import ApiKeyStore from './api-key.store'

// Force strict mode so mutations are only allowed within actions.
configure({ enforceActions: 'always' })

export const viewStore = new ViewStore()
export const userStore = new UserStore()
export const memberStore = new MemberStore()
export const authStore = new AuthStore(userStore)
export const dashboardStore = new DashboardStore(authStore)
export const projectStore = new ProjectStore(authStore)
export const projectTemplateStore = new ProjectTemplateStore()
export const entityStore = new EntityStore(projectStore)
export const groupStore = new GroupStore()
export const flowStore = new FlowStore(
  groupStore,
  authStore
)
export const flowPresetStore = new FlowPresetStore()
export const flowPricingStore = new FlowPricingStore()
export const flowForecastingStore = new FlowForecastingStore()
export const reportStore = new ReportStore()
export const tokenStore = new TokenStore()
export const organizationStore = new OrganizationStore()
export const apiKeyStore = new ApiKeyStore()
