import { observable, action, runInAction } from 'mobx';
import { flowService as service } from 'core/services';
import notificationStore from 'core/stores/notification.store';

class FlowStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  @action
  setActive(item) {
    this.item = item;
  }

  @action
  getAllByAssemblyId(id) {

    this.loading = true;

    return service.getAllByAssemblyId(id)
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
            notificationStore.error(error);
          });
        }
      );
  }

  @action
  getById(id) {

    this.loading = true;
    this.item = null;

    service.getById(id)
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
            notificationStore.error(error);
          });
        }
      );
  }

  @action
  create(item) {

    this.creating = true;

    service.create(item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = item;
            this.items.push(item);
            notificationStore.info(`Flow "${item.name}" successfully created`);
          });
        },
        error => {
          runInAction(() => {
            this.creating = false;
            this.error = error;
            notificationStore.error(error);
          });
        }
      );
  }

  @action
  updateById(item, attributes) {

    this.updating = true;

    service.updateById(item.id, attributes)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = item;
            notificationStore.info(`Flow "${item.name}" successfully updated`);
          });
        },
        error => {
          runInAction(() => {
            this.updating = false;
            this.error = error;
            notificationStore.error(error);
          });
        }
      );
  }

  @action
  destroy(item) {

    this.deleting = true;

    return service.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            notificationStore.info(`Flow "${item.name}" successfully removed`);
          });
        },
        error => {
          runInAction(() => {
            this.deleting = false;
            this.error = error;
            notificationStore.error(error);
          });
        }
      );
  }


}

const store = new FlowStore();

export default store;
export { FlowStore };
