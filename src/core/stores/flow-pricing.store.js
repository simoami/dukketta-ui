import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';
import { toJson }          from 'core/helpers/common';
import { FlowPricingService } from 'core/services';

const initialPricing = {
  cash: [0,0,0,0,0,0,0,0,0,0,0,0],
  recognition: [0,0,0,0,0,0,0,0,0,0,0,0],
  invoice: [0,0,0,0,0,0,0,0,0,0,0,0]
};

export default class FlowPricingStore {

  @observable pricing = Object.assign({}, initialPricing);
  @observable key = null;
  @observable loading = false;
  @observable updating = false;
  @observable error = null;
  @observable _viewModel;

  constructor(notificationStore, authStore) {
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }


  get viewModel() {
    if (!this._viewModel) {
      runInAction(() => this._viewModel = createViewModel(this.pricing));
    }
    return this._viewModel;
  }

  @computed get cashTotal() {
    console.warn('cashTotal is deprecated')
    const pricing = this.viewModel;
    const pricingData = pricing.cash;
    return pricingData.reduce((a, b) => a + b, 0);
  }

  @computed get recognitionTotal() {
    console.warn('recognitionTotal is deprecated')
    const pricing = this.viewModel;
    const pricingData = pricing.recognition;
    return pricingData.reduce((a, b) => a + b, 0);
  }

  @computed get invoiceTotal() {
    console.warn('invoiceTotal is deprecated')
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
    this.error = null;

    this.setPricing(Object.assign({}, initialPricing));

    return FlowPricingService.getByFlowId(id)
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
  updateByFlowId(id, attributes) {

    this.updating = true;
    this.error = null;

    FlowPricingService.updateByFlowId(id, toJson(attributes))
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
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }

  // private
  @action.bound
  setPricing(pricing) {
    console.warn('setPricing is deprecated')
    // this.viewModel.reset();
    this.pricing = pricing;
    this._viewModel = createViewModel(this.pricing);
  }

  @action.bound
  setPricingScope(size) {
    console.warn('setPricingScope is deprecated')
    const keys = Object.keys(this.viewModel.model);
    keys.forEach((key) => {
      const months = this.viewModel[key].length;
      const diff = size * 12 - months;
      if (diff === 0) {
        return;
      }
      if (diff > 0) {
        // append zeros
        this.viewModel[key] = this.viewModel[key].concat(this.getZeroArray(diff));
      } else {
        // trim arrays
        this.viewModel[key] = this.viewModel[key].slice(0, (months + diff));
      }
    });
  }

  getZeroArray(size) {
    return Array.apply(null, new Array(size)).map(Number.prototype.valueOf, 0);
  }

  @action.bound
  setPricingElement(key, schedule) {
    console.warn('setPricingElement is deprecated')
    this.viewModel[key] = schedule;
    const keys = Object.keys(this.viewModel.model);
    const maxKeyIndex = keys.reduce((maxI,key,i,arr) => this.viewModel[key].length > this.viewModel[arr[maxI]].length ? i : maxI, 0);
    const maxSize = Math.floor((this.viewModel[keys[maxKeyIndex]].length - 1) / 12) + 1;
    this.setPricingScope(maxSize);
  }

  adjustLength(pricing) {
    const keys = Object.keys(pricing);
    const maxKeyIndex = keys.reduce((maxI, key, i, arr) => pricing[key].length > pricing[arr[maxI]].length ? i : maxI, 0);
    const maxSize = Math.floor((pricing[keys[maxKeyIndex]].length - 1) / 12) + 1;
    return this.applyLength(pricing, maxSize);
  }

  applyLength(pricing, size) {
    const keys = Object.keys(pricing);
    keys.forEach((key) => {
      const months = pricing[key].length;
      const diff = size * 12 - months;
      if (diff === 0) {
        return;
      }
      if (diff > 0) {
        // append zeros
        pricing[key] = this.viewModel[key].concat(this.getZeroArray(diff));
      } else {
        // trim arrays
        pricing[key] = this.viewModel[key].slice(0, (months + diff));
      }
    });
    return pricing;
  }


  @action.bound
  clearPricing(key) {
    this.viewModel[key] = this.getZeroArray(this.pricing[key].length);
  }

  generateSchedule(start, paymentLength, paymentFrequency, totalAmount, preserveDecimals) {

    const totalLength = start + paymentLength;
    const schedule = this.getZeroArray(totalLength);
    const rawAmount = totalAmount / (paymentLength / paymentFrequency);
    const amount = preserveDecimals ? Math.floor(rawAmount * 100) / 100 : Math.floor(rawAmount);
    let cumulativeAmount = 0;
    let i = start;

    for (; i < totalLength; i += paymentFrequency) {
      cumulativeAmount += amount;
      schedule[i] = amount;
    }
    // adjust the last payment
    if (cumulativeAmount !== totalAmount && schedule.length > 1) {
      const last = i - paymentFrequency;
      schedule[last] = Math.round((schedule[last] + totalAmount - cumulativeAmount) * 100) / 100;
    }
    return schedule;
  }

}
