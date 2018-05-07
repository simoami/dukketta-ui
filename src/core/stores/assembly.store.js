import { observable, action, computed, runInAction } from 'mobx';

export default class AssemblyStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  constructor(service, notificationStore) {
    this.service = service;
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
  getAll(id) {

    this.loading = true;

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
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  getById(entityId, id) {

    this.loading = true;
    this.item = null;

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
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  create(entityId, item) {

    this.creating = true;

    this.service.create(entityId, item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = item;
            this.items.push(item);
            this.notificationStore.info(`Assembly "${item.name}" successfully created`);
          });
        },
        error => {
          runInAction(() => {
            this.creating = false;
            this.error = error;
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  updateById(entityId, item, attributes) {

    this.updating = true;

    this.service.updateById(entityId, item.id, attributes)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = item;
            this.notificationStore.info(`Assembly "${item.name}" successfully updated`);
          });
        },
        error => {
          runInAction(() => {
            this.updating = false;
            this.error = error;
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  destroy(entityId, item) {

    this.deleting = true;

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
            this.notificationStore.error(error);
          });
        }
      );
  }

}
