import { observable, action, computed, runInAction } from 'mobx';
import { deserialize }      from 'serializr';
import FlowModel            from './models/flow.model';
import { createViewModel }  from 'mobx-utils';
import { toJson }           from 'core/helpers/common';

export default class FlowStore {

  @observable items = [];
  @observable item = new FlowModel();
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable deletedRecord = null;
  @observable error = null;
  @observable _viewModel;

  constructor(service, assemblyStore, notificationStore, authStore) {
    this.service = service;
    this.assemblyStore = assemblyStore;
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @action
  setActive(item) {
    this.item = item;
  }

  @computed get itemName() {
    return this.item && this.item.name;
  }

  get viewModel() {
    if (!this._viewModel) {
      this._viewModel = createViewModel(this.item);
    }
    return this._viewModel;
  }

  @action
  getAllByAssemblyId(id) {

    this.loading = true;
    this.error = null;

    return this.service.getAllByAssemblyId(id)
      .then(
        items => {
          runInAction(() => {
            this.loading = false;
            this.replaceItems(items);
          });
        },
        error => {
          runInAction(() => {
            this.loading = false;
            this.error = error;
            if (this.error === 'Unauthorized') {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  getById(id) {

    this.loading = true;
    this.error = null;

    this.service.getById(id)
      .then(
        item => {
          runInAction(() => {
            this.loading = false;
            this.setItem(item);
          });
        },
        error => {
          runInAction(() => {
            this.loading = false;
            this.error = error;
            if (this.error === 'Unauthorized') {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  create(item) {

    this.creating = true;
    this.error = null;

    this.service.create(toJson(item))
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            // this.setItem(item);
            // this.items.push(this.item);
            this.assemblyStore.addFlowToAssemblies(item);
            //this.assemblyStore.getById(item.assemblyId);
            this.notificationStore.info(`Flow "${item.name}" successfully created`);
          });
        },
        error => {
          runInAction(() => {
            this.creating = false;
            this.error = error;
            if (this.error === 'Unauthorized') {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  updateById(id, attributes) {

    this.updating = true;
    this.error = null;

    this.service.updateById(id, toJson(attributes))
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.setItem(item);
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = this.item;
            this.assemblyStore.updateFlowInAssemblies(item);
            this.notificationStore.info(`Flow "${item.name}" successfully updated`);
          });
        },
        error => {
          runInAction(() => {
            this.updating = false;
            this.error = error;
            if (this.error === 'Unauthorized') {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  destroy(item) {

    this.deleting = true;
    this.error = null;

    return this.service.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            //this.setItem(item);
            // this will allow us to modify state for the sake of redirecting record
            // if it was selected as the active record
            this.deletedRecord = item;
            this.items = this.items.filter(i => i.id !== item.id);
            this.assemblyStore.removeFlowFromAssemblies(item);
            this.notificationStore.info(`Flow "${item.name}" successfully removed`);
          });
        },
        error => {
          runInAction(() => {
            this.deleting = false;
            this.error = error;
            if (this.error === 'Unauthorized') {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action.bound
  setItem(flow) {
    //this.viewModel.reset();
    // Object.assign(this.item, flow);

    this.item = flow ? deserialize(FlowModel, flow) : new FlowModel();
    this._viewModel = createViewModel(this.item);
  }

  @action.bound
  resetItem() {
    this.setItem(new FlowModel());
  }

  @action.bound
  replaceItems(data) {
    this.items = data.map(flow => deserialize(FlowModel, flow));
  }

  isIntraAsset(flow) {
    if (!flow) {
      return false;
    }
    return flow.type === 'outflow'
      && flow.balanceSheet === 'assets'
      && flow.cashFlow === 'investing'
      && flow.profitLoss === 'none';
  }

}
