import { observable, action, runInAction } from 'mobx';
import { projectService as service, entityService } from 'core/services';
import notificationStore from 'core/stores/notification.store';

class ProjectStore {

  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;

  @action
  getAll() {

    this.loading = true;

    return service.getAll()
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
            //alertActions.error(error);
          });
        }
      );
  }

  @action
  getById(id) {

    this.loading = true;

    service.getById(id)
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
            notificationStore.info(`Project "${item.name}" successfully created`);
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
  update(item) {

    this.updating = true;

    service.update(item)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.item = item;
            notificationStore.info(`Project "${item.name}" successfully updated`);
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
  deleteProject(item) {

    this.deleting = true;

    return service.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.item = item;
            this.items = this.items.filter(i => i.id !== item.id);
            notificationStore.info(`Project "${item.name}" successfully deleted`);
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
  deleteProjectEntity(item) {

    this.deleting = true;

    return entityService.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.removeEntityFromProjects(item);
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

  removeEntityFromProjects(item) {
    const entityId = item.id;
    const projectId = item.project.id;
    const project = this.items.find(p => p.id === projectId);
    if (project) {
      project.entities.replace(project.entities.filter(e => e.id !== entityId));
    }
  }


}

const store = new ProjectStore();

export default store;
export { ProjectStore };

/*

  if (module.hot) {
    // Enable Webpack hot module replacement for reducers
    module.hot.accept('../reducers', () => {
      const nextRootReducer = require('../reducers').default;
      store.replaceReducer(nextRootReducer);
    });
  }

 */