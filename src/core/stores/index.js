import { configure } from 'mobx';
import ViewStore from './view.store';
import NotificationStore from './notification.store';
import AuthStore from './auth.store';
import AccountStore from './account.store';
import UserStore from './user.store';
import DashboardStore from './dashboard.store';
import ProjectStore from './project.store';
import ProjectTemplateStore from './project-template.store';
import EntityStore from './entity.store';
import GroupStore from './group.store';
import FlowStore from './flow.store';
import FlowPresetStore from './flow-preset.store';
import FlowPricingStore from './flow-pricing.store';
import FlowForecastingStore from './flow-forecasting.store';
import FlowSeasonalityStore from './flow-seasonality.store';
import ReportStore from './report.store';

// Force strict mode so mutations are only allowed within actions.
configure({ enforceActions: 'always' });

export const viewStore = new ViewStore();
export const notificationStore = new NotificationStore();
export const userStore = new UserStore(notificationStore);
export const authStore = new AuthStore(userStore, notificationStore);
export const accountStore = new AccountStore(authStore, notificationStore);
export const dashboardStore = new DashboardStore(authStore, notificationStore);
export const projectStore = new ProjectStore(notificationStore, authStore);
export const projectTemplateStore = new ProjectTemplateStore(
  notificationStore,
  authStore
);
export const entityStore = new EntityStore(
  projectStore,
  notificationStore,
  authStore
);
export const groupStore = new GroupStore(notificationStore, authStore);
export const flowStore = new FlowStore(
  groupStore,
  notificationStore,
  authStore
);
export const flowPresetStore = new FlowPresetStore();
export const flowPricingStore = new FlowPricingStore(
  notificationStore,
  authStore
);
export const flowForecastingStore = new FlowForecastingStore(
  notificationStore,
  authStore
);
export const flowSeasonalityStore = new FlowSeasonalityStore(
  notificationStore,
  authStore
);
export const reportStore = new ReportStore(notificationStore, authStore);

window.viewStore = viewStore;
window.notificationStore = notificationStore;
window.flowStore = flowStore;
