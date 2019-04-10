import { observable, action, computed, runInAction } from 'mobx';
import { EntityService } from 'core/services';

export default class EntityStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  constructor(projectStore, notificationStore, authStore) {
    this.projectStore = projectStore;
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @computed get itemName() {
    return this.item && this.item.name;
  }

  @action.bound
  setActive(item) {
    this.item = item;
  }

  @action
  getAllByProjectId = (id) => {

    this.loading = true;
    // this.items = [];
    this.error = null;

    return EntityService.getAllByProjectId(id)
      .then(
        items => {
          runInAction(() => {
            this.loading = false;
            this.items = items;
          });
          return items;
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
  };

  @action.bound
  getById(id) {

    this.loading = true;
    // this.item = null;
    this.error = null;

    return EntityService.getById(id)
      .then(
        item => {
          runInAction(() => {
            this.loading = false;
            this.item = item;
          });
          return item;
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
  create = (data) => {

    this.creating = true;
    // this.item = null;
    this.error = null;

    return EntityService.create(data)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            //this.item = item;
            this.projectStore.addEntityToProjects(item);
            this.notificationStore.info(`Entity "${item.name}" successfully created`);
          });
          return item;
        },
        error => {
          runInAction(() => {
            this.creating = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
            }
            // this.notificationStore.error(error.message);
          });
        }
      );
  };

  @action
  update = (item) => {

    this.updating = true;
    // this.item = null;
    this.error = null;

    return EntityService.update(item)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            this.projectStore.updateEntityInProjects(item);
            this.notificationStore.info(`Entity "${item.name}" successfully updated`);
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
    this.item = null;
    this.error = null;

    return EntityService.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            this.projectStore.removeEntityFromProjects(item);
            this.notificationStore.info(`Entity "${item.name}" successfully deleted`);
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

  @action.bound
  clear() {
    this.item = null;
    this.loading = false;
    this.creating = false;
    this.updating = false;
    this.deleting = false;
    this.error = null;
  }

}
