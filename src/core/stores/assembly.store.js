import { observable, action, computed, runInAction } from 'mobx';
import { AssemblyService, FlowService } from 'core/services';
import { toJson }           from 'core/helpers/common';

export default class AssemblyStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  constructor(notificationStore, authStore) {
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

    return AssemblyService.getAll(id)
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
  getById(id) {

    this.loading = true;
    this.item = null;
    this.error = null;

    AssemblyService.getById(id)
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
  create = (item) => {

    this.creating = true;
    this.error = null;

    return AssemblyService.create(item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = Object.assign({ flows: [] }, item);
            const items = this.items.toJSON();
            items.push(this.item);
            this.items = items;
            this.notificationStore.info(`Group "${this.item.name}" successfully created`);
          });
          return item;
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
  };

  @action
  updateById = (item) => {

    this.updating = true;
    this.error = null;

    return AssemblyService.update(item)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            const items = this.items.toJSON();
            const idx = items.findIndex(i => i.id === item.id);
            items[idx] = Object.assign({ flows: this.items[idx].flows }, item);
            this.items = items;
            this.notificationStore.info(`Group "${item.name}" successfully updated`);
          });
          return item;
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
  };

  @action
  destroy = (item) => {

    this.deleting = true;
    this.error = null;

    return AssemblyService.deleteById(item)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            this.notificationStore.info(`Group "${item.name}" successfully removed`);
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
  };

  @action
  setStatus = (assembly, enabled) => {
    assembly.disabled = !enabled;
    const items = this.items.toJSON();
    const idx = items.findIndex(i => i.id === assembly.id);
    items[idx] = Object.assign({ flows: this.items[idx].flows }, assembly);
    this.items = items;
    return AssemblyService.update(toJson(assembly))
      .then(
        () => {},
        error => {
          this.notificationStore.error(error.message);
        }
      );

  };

  @action
  setAssemblyFlowStatus = (flow, enabled) => {
    // flow.disabled = !enabled;
    const items = this.items.toJSON();
    const idx = items.findIndex(i => i.id === flow.assemblyId);
    const assembly = toJson(items[idx]);
    const oldFlow = assembly.flows.find(i => i.id === flow.id);
    oldFlow.disabled = !enabled;
    items[idx] = assembly;
    this.items = items;
  };

  @action
  deleteAssemblyFlow = (item) => {

    this.deleting = true;
    this.error = null;

    return FlowService.deleteById(item.id)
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
  };

  @action
  removeFlowFromAssemblies = (item) => {

    const flowId = item.id;
    const assemblyId = item.assemblyId;
    const items = this.items.toJSON();
    const assembly = items.find(p => p.id === assemblyId);
    if (assembly) {
      assembly.flows.replace(assembly.flows.filter(e => e.id !== flowId));
      this.items = items;
    }
  };

  @action
  addFlowToAssemblies = (item) => {

    const assemblyId = item.assemblyId;
    const items = this.items.toJSON();
    const assembly = items.find(p => p.id === assemblyId);
    if (assembly) {
      assembly.flows = (assembly.flows || []).concat(item);
      this.items = items;
    }
  };

  @action
  updateFlowInAssemblies = (item) => {

    const assemblyId = item.assemblyId;
    const items = this.items.toJSON();
    const assembly = items.find(p => p.id === assemblyId);
    if (assembly) {
      const idx = assembly.flows.findIndex(i => i.id === item.id);
      assembly.flows[idx] = item;
      this.items = items;
    }
  };

  @action
  rearrange = (fromIndex, toIndex) => {
    const items = this.items.toJSON();
    const assembly = items.splice(fromIndex, 1)[0];
    items.splice(toIndex, 0, assembly);
    this.items = items;

    this.updating = true;
    this.error = null;

    AssemblyService.rearrange(assembly.id, fromIndex, toIndex)
      .then(
        () => {
          runInAction(() => {
            this.updating = false;
            //this.items = items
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
  };

  @action
  rearrangeFlow = (fromIndex, toIndex, fromAssemblyId, toAssemblyId) => {
    const items = this.items.toJSON();
    const fromAssembly = items.find(p => p.id === fromAssemblyId);
    const toAssembly = items.find(p => p.id === toAssemblyId);
    if (fromAssembly && toAssembly) {
      const fromFlows = fromAssembly.flows;
      const toFlows = toAssembly.flows;
      const flow = fromFlows.splice(fromIndex, 1)[0];
      if (fromAssembly !== toAssembly) {
        flow.assemblyId = toAssemblyId;
      }
      toFlows.splice(toIndex, 0, flow);
      fromAssembly.flows = fromFlows;
      toAssembly.flows = toFlows;
      this.items = items;

      FlowService.rearrange(flow.id, fromIndex, toIndex, toAssemblyId)
        .then(
          () => {
            runInAction(() => {
              this.updating = false;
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


  }

}
