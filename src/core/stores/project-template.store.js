import { observable, action, computed, runInAction } from 'mobx';
import { ProjectTemplateService } from 'core/services';

export default class ProjectTemplateStore {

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

  @action.bound
  setActive(item) {
    this.item = item;
  }

  @action.bound
  getAll() {

    this.loading = true;
    this.error = null;

    return ProjectTemplateService.getAll()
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
              // return;
            }
            //alertActions.error(error);
          });
        }
      );
  }

  @action.bound
  create(item) {

    this.creating = true;
    this.error = null;

    ProjectTemplateService.create(item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = item;
            this.items = this.items.concat(item);
            this.notificationStore.info(`Project template "${item.name}" successfully created`);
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

  @action.bound
  update(item) {

    this.updating = true;
    this.error = null;

    ProjectTemplateService.update(item)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = item;
            this.notificationStore.info(`Project template "${item.name}" successfully updated`);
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

  @action.bound
  destroy(item) {

    this.deleting = true;
    this.error = null;

    return ProjectTemplateService.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            this.notificationStore.info(`Project template "${item.name}" successfully deleted`);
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

}
