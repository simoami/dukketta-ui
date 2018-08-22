import { observable, action, computed, runInAction } from 'mobx';

export default class AssemblyStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  constructor(service, flowService, notificationStore, authStore) {
    this.service = service;
    this.flowService = flowService;
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @computed get itemName() {
    return this.item && this.item.name;
  }

  @action
  setActive(item) {
    this.item = item;
  }

  @action
  getAll(id) {

    this.loading = true;
    this.items = [];
    this.error = null;

    return this.service.getAll(id)
      .then(
        items => {
          runInAction(() => {
            this.loading = false;
            this.items = items;
          });
        },
        error => {
          runInAction(() => {
            this.loading = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  @action
  getById(entityId, id) {

    this.loading = true;
    this.item = null;
    this.error = null;

    this.service.getById(entityId, id)
      .then(
        item => {
          runInAction(() => {
            this.loading = false;
            this.item = item;
          });
        },
        error => {
          runInAction(() => {
            this.loading = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  @action
  create(entityId, item) {

    this.creating = true;
    this.error = null;

    this.service.create(entityId, item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = Object.assign({ flows: [] }, item);
            this.items.push(this.item);
            this.notificationStore.info(`Assembly "${this.item.name}" successfully created`);
          });
        },
        error => {
          runInAction(() => {
            this.creating = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  @action
  updateById(entityId, item, attributes) {

    this.updating = true;
    this.error = null;

    this.service.updateById(entityId, item.id, attributes)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = Object.assign({ flows: this.items[idx].flows }, item);
            this.notificationStore.info(`Assembly "${item.name}" successfully updated`);
          });
        },
        error => {
          runInAction(() => {
            this.updating = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  @action
  destroy(entityId, item) {

    this.deleting = true;
    this.error = null;

    return this.service.deleteById(entityId, item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            this.notificationStore.info(`Assembly "${item.name}" successfully removed`);
          });
        },
        error => {
          runInAction(() => {
            this.deleting = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  @action
  deleteAssemblyFlow(item) {

    this.deleting = true;
    this.error = null;

    return this.flowService.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.removeFlowFromAssemblies(item);
            this.notificationStore.info(`Flow "${item.name}" successfully deleted`);
          });
        },
        error => {
          runInAction(() => {
            this.deleting = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  @action
  removeFlowFromAssemblies(item) {

    const flowId = item.id;
    const assemblyId = item.assemblyId;
    const assembly = this.items.find(p => p.id === assemblyId);
    if (assembly) {
      assembly.flows.replace(assembly.flows.filter(e => e.id !== flowId));
    }
  }

  @action
  addFlowToAssemblies(item) {

    const assemblyId = item.assemblyId;
    const assembly = this.items.find(p => p.id === assemblyId);
    if (assembly) {
      assembly.flows = (assembly.flows || []).concat(item);
    }
  }

  @action
  updateFlowInAssemblies(item) {

    const assemblyId = item.assemblyId;
    const assembly = this.items.find(p => p.id === assemblyId);
    if (assembly) {
      const idx = assembly.flows.findIndex(i => i.id === item.id);
      assembly.flows[idx] = item;
    }
  }
}
