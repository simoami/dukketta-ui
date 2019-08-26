import { observable, action, computed, runInAction } from 'mobx';
import { ProjectService, EntityService } from 'core/services';

export default class ProjectStore {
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

    return ProjectService.getAll().then(
      data => {
        runInAction(() => {
          this.loading = false;
          this.items = data.projects.map(p =>
            Object.assign({ entities: [] }, p)
          );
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
  getById(id, options) {
    this.loading = true;
    // this.item = null;
    this.error = null;

    return ProjectService.getById(id, options).then(
      data => {
        runInAction(() => {
          this.loading = false;
          this.item = Object.assign({ entities: [] }, data.project);
          // const idx = this.items.findIndex(i => i.id === item.id);
          // this.items[idx] = item;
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

    return ProjectService.create(item).then(
      data => {
        runInAction(() => {
          this.creating = false;
          const project = Object.assign({ entities: [] }, data.project);
          this.item = project;
          // this.items = this.items.concat(project);
          this.notificationStore.info(
            `Project "${project.name}" successfully created`
          );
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

    return ProjectService.update(item).then(
      data => {
        const project = Object.assign({ entities: [] }, data.project);
        runInAction(() => {
          this.updating = false;
          this.item = project;
          const idx = this.items.findIndex(i => i.id === project.id);
          this.items[idx] = project;
          this.notificationStore.info(
            `Project "${project.name}" successfully updated`
          );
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
  updateVisibility(item) {
    this.updating = true;
    this.error = null;

    return ProjectService.updateVisibility(item).then(
      () => {
        runInAction(() => {
          this.updating = false;
          this.notificationStore.info('Visibility updated');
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

    return ProjectService.deleteById(item.id).then(
      () => {
        runInAction(() => {
          this.deleting = false;
          this.item = item;
          this.items = this.items.filter(i => i.id !== item.id);
          this.notificationStore.info(
            `Project "${item.name}" successfully deleted`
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
  }

  @action.bound
  deleteProjectEntity(item) {
    this.deleting = true;
    this.error = null;

    return EntityService.deleteById(item.id).then(
      () => {
        runInAction(() => {
          this.deleting = false;
          this.removeEntityFromProjects(item);
          this.notificationStore.info(
            `Entity "${item.name}" successfully deleted`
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
    const projectId = item.projectId;
    const project = this.items.find(p => p.id === projectId);
    if (project) {
      project.entities.replace(project.entities.filter(e => e.id !== entityId));
    }
  }
}
