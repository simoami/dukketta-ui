import { observable, action, computed, runInAction } from 'mobx';
import { GroupService, FlowService } from 'core/services';
import { toJson } from 'core/helpers/common';

export default class GroupStore {
  @observable items = [];
  @observable item = null;
  @observable busy = false;
  @observable error = null;

  constructor(notificationStore) {
    this.notificationStore = notificationStore;
  }

  @computed get itemName() {
    return this.item && this.item.name;
  }

  @action
  setActive(item) {
    this.item = item;
  }

  @action
  getAll = async entityId => {
    this.items = [];
    this.busy = true;
    this.error = null;
    try {
      const res = await GroupService.list(entityId);
      const {
        data: { groups }
      } = res;
      runInAction(() => (this.items = groups));
      return groups;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  getById = async id => {
    this.item = null;
    this.busy = true;
    this.error = null;

    try {
      const res = await GroupService.get(id);
      const {
        data: { group }
      } = res;
      runInAction(() => (this.item = group));
      return group;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  create = async item => {
    this.busy = true;
    this.error = null;

    try {
      const res = await GroupService.create(item);
      const {
        data: { group }
      } = res;
      runInAction(() => {
        this.item = Object.assign({ flows: [] }, group);
        const items = this.items.toJSON();
        items.push(this.item);
        this.items = items;
      });
      this.notificationStore.info(`Group "${group.name}" successfully created`);
      return group;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  updateById = async item => {
    this.busy = true;
    this.error = null;

    try {
      const res = await GroupService.update(item.id, item);
      const {
        data: { group }
      } = res;
      runInAction(() => {
        this.item = group;
        const items = this.items.toJSON();
        const idx = items.findIndex(i => i.id === item.id);
        items[idx] = Object.assign({ flows: this.items[idx].flows }, group);
        this.items = items;
      });
      this.notificationStore.info(`Group "${item.name}" successfully updated`);
      return group;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  destroy = async item => {
    this.busy = true;
    this.error = null;

    try {
      await GroupService.destroy(item.id);
      runInAction(() => {
        this.item = item;
        this.items = this.items.filter(i => i.id !== item.id);
      });
      this.projectStore.removeEntityFromProjects(item);
      this.notificationStore.info(`Group "${item.name}" successfully deleted`);
      return item;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  setStatus = async (item, enabled) => {
    item.disabled = !enabled;
    const items = this.items.toJSON();
    const idx = items.findIndex(i => i.id === item.id);
    items[idx] = Object.assign({ flows: this.items[idx].flows }, item);
    this.items = items;

    try {
      const res = await GroupService.update(item.id, item);
      const {
        data: { group }
      } = res;
      return group;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    }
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
  deleteGroupFlow = async item => {
    this.busy = true;
    this.error = null;

    try {
      await FlowService.destroy(item.id);
      runInAction(() => {
        this.busy = false;
        this.removeFlowFromGroups(item);
      });
      this.notificationStore.info(`Flow "${item.name}" successfully deleted`);
      return item;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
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
  rearrange = async (fromIndex, toIndex) => {
    const items = this.items.toJSON();
    const group = items.splice(fromIndex, 1)[0];
    items.splice(toIndex, 0, group);
    this.items = items;

    this.busy = true;
    this.error = null;

    try {
      await GroupService.rearrange(group.id, fromIndex, toIndex);
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  rearrangeFlow = async (fromIndex, toIndex, fromGroupId, toGroupId) => {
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

      try {
        await FlowService.rearrange(flow.id, fromIndex, toIndex, toGroupId);
      } catch (err) {
        runInAction(() => (this.error = err));
        this.notificationStore.error(err.message);
        throw err;
      } finally {
        runInAction(() => (this.busy = false));
      }
    }
  };
}
