import { observable, action, runInAction } from 'mobx';
import { entityService as service } from 'core/services';
import notificationStore from 'core/stores/notification.store';
import projectStore from 'core/stores/project.store';

class EntityStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  @action
  getAllByProjectId(id) {

    this.loading = true;
    this.error = null;

    return service.getAllByProjectId(id)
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
    this.error = null;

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
    this.item = null;
    this.error = null;

    service.create(item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = item;
            projectStore.getById(item.projectId);
            notificationStore.info(`Entity "${item.name}" successfully created`);
          });
        },
        error => {
          runInAction(() => {
            this.creating = false;
            this.error = error;
            // notificationStore.error(error);
          });
        }
      );
  }

  @action
  update(item) {

    this.updating = true;
    this.item = null;
    this.error = null;

    service.update(item)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            notificationStore.info(`Entity "${item.name}" successfully updated`);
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
  deleteEntity(item) {

    this.deleting = true;
    this.item = null;
    this.error = null;

    return service.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            notificationStore.info(`Entity "${item.name}" successfully deleted`);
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

  @action
  clear() {
    this.item = null;
    this.loading = false;
    this.creating = false;
    this.updating = false;
    this.deleting = false;
    this.error = null;
  }

}

const store = new EntityStore();

export default store;
export { EntityStore };
