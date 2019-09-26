import { observable, action, computed, runInAction } from 'mobx';
import { ProjectTemplateService } from 'core/services';

export default class ProjectTemplateStore {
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

  @action.bound
  setActive(item) {
    this.item = item;
  }

  @action
  getAll = async () => {
    this.busy = true;
    this.error = null;

    try {
      const res = await ProjectTemplateService.list();
      const {
        data: { templates }
      } = res;
      runInAction(() => (this.items = templates));
      return templates;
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
      const res = await ProjectTemplateService.create(item);
      const {
        data: { template }
      } = res;
      runInAction(() => {
        this.item = item;
        this.items = this.items.concat(item);
      });
      this.notificationStore.info(
        `Project template "${item.name}" successfully created`
      );
      return template;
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
    this.busy = true;
    this.error = null;

    try {
      const res = await ProjectTemplateService.update(item.id, item);
      const {
        data: { template }
      } = res;
      runInAction(() => {
        this.item = template;
        const idx = this.items.findIndex(i => i.id === template.id);
        this.items[idx] = template;
      });
      this.notificationStore.info(
        `Project template "${template.name}" successfully updated`
      );
      return template;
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
      await ProjectTemplateService.destroy(item.id);
      runInAction(() => {
        this.item = item;
        this.items = this.items.filter(i => i.id !== item.id);
      });
      this.notificationStore.info(
        `Project template "${item.name}" successfully deleted`
      );
      return item;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };
}
