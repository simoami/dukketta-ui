import { observable, action, computed, runInAction } from 'mobx';
import { GroupService, FlowService } from 'core/services';
import { toJson } from 'core/helpers/common';

export default class GroupStore {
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

    return GroupService.getAll(id).then(
      data => {
        const groups = data.groups;
        runInAction(() => {
          this.loading = false;
          this.items = groups;
        });
        return groups;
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

    GroupService.getById(id).then(
      data => {
        const group = data.group;
        runInAction(() => {
          this.loading = false;
          this.item = group;
        });
        return group;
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
  create = item => {
    this.creating = true;
    this.error = null;

    return GroupService.create(item).then(
      data => {
        const group = data.group;
        runInAction(() => {
          this.creating = false;
          this.item = Object.assign({ flows: [] }, group);
          const items = this.items.toJSON();
          items.push(this.item);
          this.items = items;
          this.notificationStore.info(
            `Group "${group.name}" successfully created`
          );
        });
        return group;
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
  updateById = item => {
    this.updating = true;
    this.error = null;

    return GroupService.update(item).then(
      data => {
        const group = data.group;
        runInAction(() => {
          this.updating = false;
          this.item = group;
          const items = this.items.toJSON();
          const idx = items.findIndex(i => i.id === item.id);
          items[idx] = Object.assign({ flows: this.items[idx].flows }, group);
          this.items = items;
          this.notificationStore.info(
            `Group "${item.name}" successfully updated`
          );
        });
        return group;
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
  destroy = item => {
    this.deleting = true;
    this.error = null;

    return GroupService.deleteById(item).then(
      () => {
        runInAction(() => {
          this.deleting = false;
          this.item = item;
          this.items = this.items.filter(i => i.id !== item.id);
          this.notificationStore.info(
            `Group "${item.name}" successfully removed`
          );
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
  setStatus = (group, enabled) => {
    group.disabled = !enabled;
    const items = this.items.toJSON();
    const idx = items.findIndex(i => i.id === group.id);
    items[idx] = Object.assign({ flows: this.items[idx].flows }, group);
    this.items = items;
    return GroupService.update(toJson(group)).then(
      () => {},
      error => {
        this.notificationStore.error(error.message);
      }
    );
  };

  @action
  setGroupFlowStatus = (flow, enabled) => {
    // flow.disabled = !enabled;
    const items = this.items.toJSON();
    const idx = items.findIndex(i => i.id === flow.groupId);
    const group = toJson(items[idx]);
    const oldFlow = group.flows.find(i => i.id === flow.id);
    oldFlow.disabled = !enabled;
    items[idx] = group;
    this.items = items;
  };

  @action
  deleteGroupFlow = item => {
    this.deleting = true;
    this.error = null;

    return FlowService.deleteById(item.id).then(
      () => {
        runInAction(() => {
          this.deleting = false;
          this.removeFlowFromGroups(item);
          this.notificationStore.info(
            `Flow "${item.name}" successfully deleted`
          );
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
  removeFlowFromGroups = item => {
    const flowId = item.id;
    const groupId = item.groupId;
    const items = this.items.toJSON();
    const group = items.find(p => p.id === groupId);
    if (group) {
      group.flows.replace(group.flows.filter(e => e.id !== flowId));
      this.items = items;
    }
  };

  @action
  addFlowToGroups = item => {
    const groupId = item.groupId;
    const items = this.items.toJSON();
    const group = items.find(p => p.id === groupId);
    if (group) {
      group.flows = (group.flows || []).concat(item);
      this.items = items;
    }
  };

  @action
  updateFlowInGroups = item => {
    const groupId = item.groupId;
    const items = this.items.toJSON();
    const group = items.find(p => p.id === groupId);
    if (group) {
      const idx = group.flows.findIndex(i => i.id === item.id);
      group.flows[idx] = item;
      this.items = items;
    }
  };

  @action
  rearrange = (fromIndex, toIndex) => {
    const items = this.items.toJSON();
    const group = items.splice(fromIndex, 1)[0];
    items.splice(toIndex, 0, group);
    this.items = items;

    this.updating = true;
    this.error = null;

    GroupService.rearrange(group.id, fromIndex, toIndex).then(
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
  rearrangeFlow = (fromIndex, toIndex, fromGroupId, toGroupId) => {
    const items = this.items.toJSON();
    const fromGroup = items.find(p => p.id === fromGroupId);
    const toGroup = items.find(p => p.id === toGroupId);
    if (fromGroup && toGroup) {
      const fromFlows = fromGroup.flows;
      const toFlows = toGroup.flows;
      const flow = fromFlows.splice(fromIndex, 1)[0];
      if (fromGroup !== toGroup) {
        flow.groupId = toGroupId;
      }
      toFlows.splice(toIndex, 0, flow);
      fromGroup.flows = fromFlows;
      toGroup.flows = toFlows;
      this.items = items;

      FlowService.rearrange(flow.id, fromIndex, toIndex, toGroupId).then(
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
  };
}
