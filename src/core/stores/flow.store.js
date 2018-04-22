import { observable, action, computed, runInAction } from 'mobx';
import { deserialize } from 'serializr';
import FlowModel from './models/flow.model';
import { createViewModel } from 'mobx-utils';

export default class FlowStore {

  @observable items = [];
  @observable item = new FlowModel();
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable error = null;
  @observable _viewModel;

  constructor(service, notificationStore) {
    this.service = service;
    this.notificationStore = notificationStore;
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

  // @action
  // setActive(item) {
  //   this.item = item;
  // }

  @action
  getAllByAssemblyId(id) {

    this.loading = true;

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
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  getById(id) {

    this.loading = true;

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
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  create(item) {

    this.creating = true;

    this.service.create(item)
      .then(
        item => {
          runInAction(() => {
            this.creating = false;
            this.setItem(item);
            this.items.push(this.item);
            this.notificationStore.info(`Flow "${item.name}" successfully created`);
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
  updateById(id, attributes) {

    this.updating = true;

    this.service.updateById(id, attributes)
      .then(
        item => {
          runInAction(() => {
            this.updating = false;
            this.setItem(item);
            const idx = this.items.findIndex(i => i.id === item.id);
            this.items[idx] = this.item;
            this.notificationStore.info(`Flow "${item.name}" successfully updated`);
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
  destroy(item) {

    this.deleting = true;

    return this.service.deleteById(item.id)
      .then(
        () => {
          runInAction(() => {
            this.deleting = false;
            this.setItem(item);
            this.items = this.items.filter(i => i.id !== item.id);
            this.notificationStore.info(`Flow "${item.name}" successfully removed`);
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

  @action.bound
  setItem(flow) {
    this.viewModel.reset();
    // Object.assign(this.item, flow);

    this.item = deserialize(FlowModel, flow);
    this._viewModel = createViewModel(this.item);
    // this._viewModel.model = this.item;
  }

  @action.bound
  resetItem() {
    this.setItem(new FlowModel());
  }

  @action.bound
  replaceItems(data) {
    this.items = data.map(flow => deserialize(FlowModel, flow));
  }

}
