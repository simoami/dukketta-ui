import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';

export default class FlowPricingStore {

  @observable pricing = {};
  @observable key = null;
  @observable loading = false;
  @observable updating = false;
  @observable error = null;
  @observable _viewModel;

  constructor(service, notificationStore) {
    this.service = service;
    this.notificationStore = notificationStore;
  }

  get viewModel() {
    if (!this._viewModel) {
      this._viewModel = createViewModel(this.pricing);
    }
    return this._viewModel;
  }

  @computed get cashTotal() {
    const pricing = this.viewModel;
    const pricingData = pricing.cash;
    return pricingData.reduce((a, b) => a + b, 0);
  }

  @computed get recognitionTotal() {
    const pricing = this.viewModel;
    const pricingData = pricing.recognition;
    return pricingData.reduce((a, b) => a + b, 0);
  }

  @computed get invoiceTotal() {
    // key can either be cash, depreciation or invoice
    const pricing = this.viewModel;
    const pricingData = pricing.invoice;
    return pricingData.reduce((a, b) => a + b, 0);
  }

  @computed get years() {
    const pricing = this.viewModel;
    const keys = Object.keys(pricing.model);
    const months = keys.reduce((x, k) => Math.max(x, pricing[k].length), 0);
    return Math.ceil(months / 12);

  }

  @action
  setActive(key) {
    this.key = key;
  }

  @action
  getByFlowId(id) {

    this.loading = true;

    return this.service.getByFlowId(id)
      .then(
        pricing => {
          runInAction(() => {
            this.setPricing(pricing);
            this.loading = false;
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
  updateByFlowId(id, attributes) {

    this.updating = true;

    this.service.updateByFlowId(id, attributes)
      .then(
        pricing => {
          runInAction(() => {
            this.updating = false;
            this.setPricing(pricing);
            this.notificationStore.info('Pricing successfully updated');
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

  // private
  @action.bound
  setPricing(pricing) {
    // this.viewModel.reset();
    this.pricing = pricing;
    this._viewModel = createViewModel(this.pricing);
  }

  @action.bound
  setPricingScope(size) {
    const keys = Object.keys(this.viewModel.model);
    const years = Math.ceil(this.viewModel[keys[0]].length / 12);
    const diff = size - years;
    if (diff === 0) {
      return;
    }
    if (diff > 0) {
      // append zeros
      keys.forEach((key) => {
        this.viewModel[key] = this.viewModel[key].concat(this.getZeroArray(diff * 12));
      });
    } else {
      // trim arrays
      keys.forEach((key) => {
        this.viewModel[key] = this.viewModel[key].slice(0, (years + diff) * 12);
      });
    }
  }

  getZeroArray(size) {
    return Array.apply(null, new Array(size)).map(Number.prototype.valueOf, 0);
  }


  @action.bound
  clearPricing(key) {
    this.viewModel[key] = this.getZeroArray(this.pricing[key].length);
  }

}
