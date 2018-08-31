import { configure }  from 'mobx';
import ViewStore from './view.store';
import NotificationStore from './notification.store';
import AuthStore from './auth.store';
import UserStore from './user.store';
import ProjectStore  from './project.store';
import EntityStore  from './entity.store';
import AssemblyStore  from './assembly.store';
import FlowStore  from './flow.store';
import FlowPresetStore  from './flow-preset.store';
import FlowPricingStore  from './flow-pricing.store';
import FlowForecastingStore  from './flow-forecasting.store';
import ReportStore  from './report.store';
import {
  projectService,
  entityService,
  assemblyService,
  flowService,
  flowPresetService,
  flowPricingService,
  flowForecastingService,
  userService
} from 'core/services';

// Force strict mode so mutations are only allowed within actions.
configure({ enforceActions: true });

export const viewStore = new ViewStore();
export const notificationStore = new NotificationStore();
export const userStore = new UserStore(userService, notificationStore);
export const authStore = new AuthStore(userService, userStore, notificationStore);
export const projectStore = new ProjectStore(projectService, entityService, notificationStore, authStore);
export const entityStore = new EntityStore(entityService, projectStore, notificationStore, authStore);
export const assemblyStore = new AssemblyStore(assemblyService, flowService, notificationStore, authStore);
export const flowStore = new FlowStore(flowService, assemblyStore, notificationStore, authStore);
export const flowPresetStore = new FlowPresetStore(flowPresetService);
export const flowPricingStore = new FlowPricingStore(flowPricingService, notificationStore, authStore);
export const flowForecastingStore = new FlowForecastingStore(flowForecastingService, notificationStore, authStore);
export const reportStore = new ReportStore(notificationStore, authStore);

window.viewStore = viewStore;
window.notificationStore = notificationStore;
window.reportStore = reportStore;
