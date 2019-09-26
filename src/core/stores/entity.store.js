import { observable, action, computed, runInAction } from 'mobx';
import { EntityService } from 'core/services';

export default class EntityStore {
  @observable items = [];
  @observable item = null;
  @observable busy = false;
  @observable error = null;

  constructor(projectStore, notificationStore) {
    this.projectStore = projectStore;
    this.notificationStore = notificationStore;
  }

  @computed get itemName() {
    return this.item && this.item.name;
  }

  @action.bound
  setActive(item) {
    this.item = item;
  }

  @action
  getAllByProjectId = async projectId => {
    // this.items = [];
    this.busy = true;
    this.error = null;

    try {
      const res = await EntityService.list(projectId);
      const {
        data: { entities }
      } = res;
      runInAction(() => (this.items = entities));
      return entities;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action.bound
  async getById(id) {
    // this.item = null;
    this.busy = true;
    this.error = null;

    try {
      const res = await EntityService.get(id);
      const {
        data: { entity }
      } = res;
      runInAction(() => (this.item = entity));
      return entity;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  }

  @action
  create = async data => {
    // this.item = null;
    this.busy = true;
    this.error = null;

    try {
      const res = await EntityService.create(data);
      const {
        data: { entity }
      } = res;
      this.projectStore.addEntityToProjects(entity);
      this.notificationStore.info(
        `Entity "${entity.name}" successfully created`
      );
      return entity;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  update = async item => {
    // this.item = null;
    this.busy = true;
    this.error = null;

    try {
      const res = await EntityService.update(item.id, item);
      const {
        data: { entity }
      } = res;
      runInAction(() => (this.item = entity));
      this.projectStore.updateEntityInProjects(entity);
      this.notificationStore.info(
        `Entity "${entity.name}" successfully updated`
      );
      return entity;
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
    this.item = null;
    this.busy = true;
    this.error = null;

    try {
      await EntityService.destroy(item.id);
      runInAction(() => {
        this.item = item;
        this.items = this.items.filter(i => i.id !== item.id);
      });
      this.projectStore.removeEntityFromProjects(item);
      this.notificationStore.info(`Entity "${item.name}" successfully deleted`);
      return item;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action.bound
  clear() {
    this.item = null;
    this.busy = false;
    this.error = null;
  }
}
