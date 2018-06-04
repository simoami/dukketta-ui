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
export const notificationStore = window.notificationStore = new NotificationStore();
export const authStore = new AuthStore(userService);
export const userStore = new UserStore(userService, notificationStore);
export const projectStore = new ProjectStore(projectService, entityService, notificationStore);
export const entityStore = new EntityStore(entityService, projectStore, notificationStore);
export const assemblyStore = new AssemblyStore(assemblyService, flowService, notificationStore);
export const flowStore = new FlowStore(flowService, assemblyStore, notificationStore);
export const flowPresetStore = new FlowPresetStore(flowPresetService);
export const flowPricingStore = new FlowPricingStore(flowPricingService, notificationStore);
export const flowForecastingStore = new FlowForecastingStore(flowForecastingService, notificationStore);

window.flowStore = flowStore;
window.viewStore = viewStore;

