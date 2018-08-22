import { observable, action, computed, runInAction } from 'mobx';

export default class ProjectStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  constructor(service, entityService, notificationStore, authStore) {
    this.service = service;
    this.entityService = entityService;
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

    return this.service.getAll()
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
            //alertActions.error(error);
          });
        }
      );
  }

  @action.bound
  getById(id) {

    this.loading = true;
    this.item = null;
    this.error = null;

    this.service.getById(id)
      .then(
        item => {
          runInAction(() => {
            this.loading = false;
            this.item = item;
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = item;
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

  @action.bound
  create(item) {

    this.creating = true;
    this.error = null;

    this.service.create(item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.item = item;
            this.items = this.items.concat(item);
            this.notificationStore.info(`Project "${item.name}" successfully created`);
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

    this.service.update(item)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = item;
            this.notificationStore.info(`Project "${item.name}" successfully updated`);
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

    return this.service.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            this.notificationStore.info(`Project "${item.name}" successfully deleted`);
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

  @action.bound
  deleteProjectEntity(item) {

    this.deleting = true;
    this.error = null;

    return this.entityService.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.removeEntityFromProjects(item);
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
  }

  @action.bound
  addEntityToProjects(item) {

    const projectId = item.projectId;
    const project = this.items.find(p => p.id === projectId);
    if (project) {
      project.entities = (project.entities || []).concat(item);
    }
  }

  @action.bound
  updateEntityInProjects(item) {

    const projectId = item.projectId;
    const project = this.items.find(p => p.id === projectId);
    if (project) {
      const idx = project.entities.findIndex(i => i.id === item.id);
      project.entities[idx] = item;
    }
  }

  @action.bound
  removeEntityFromProjects(item) {

    const entityId = item.id;
    const projectId = item.project.id;
    const project = this.items.find(p => p.id === projectId);
    if (project) {
      project.entities.replace(project.entities.filter(e => e.id !== entityId));
    }
  }
}
