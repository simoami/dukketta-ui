import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';
import { FlowForecastingService } from 'core/services';

export default class FlowForecastingStore {

  @observable forecasting = {
    priceGrowthValues: [0,0,0,0,0,0,0,0,0,0],
    priceGrowthType: ['percent','percent','percent','percent','percent','percent','percent','percent','percent','percent'],
    priceValues: [0,0,0,0,0,0,0,0,0,0],
    quantityGrowthValues: [0,0,0,0,0,0,0,0,0,0],
    quantityGrowthType: ['percent','percent','percent','percent','percent','percent','percent','percent','percent','percent'],
    quantityValues: [0,0,0,0,0,0,0,0,0,0]
  };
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
      this._viewModel = createViewModel(this.forecasting);
    }
    return this._viewModel;
  }

  @computed get years() {

    const forecasting = this.viewModel;
    const keys = Object.keys(forecasting.model);
    const months = keys.reduce((x, k) => Math.max(x, forecasting[k].length), 0);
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

    return FlowForecastingService.getByFlowId(id)
      .then(
        forecasting => {
          runInAction(() => {
            this.setForecasting(forecasting);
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

    FlowForecastingService.updateByFlowId(id, attributes)
      .then(
        forecasting => {
          runInAction(() => {
            this.updating = false;
            this.setForecasting(forecasting);
            this.notificationStore.info('Forecasting successfully updated');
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
  setForecasting(forecasting) {

    this.forecasting = forecasting;
    this._viewModel = createViewModel(this.forecasting);
    this.viewModel.submit();
  }

  @action.bound
  setForecastingScope(size) {

    const keys = Object.keys(this.viewModel.model);
    keys.forEach((key) => {
      const years = Math.ceil(this.viewModel[key].length / 12);
      const diff = size - years;
      if (diff === 0) {
        return;
      }
      if (diff > 0) {
        // append zeros
        this.viewModel[key] = this.viewModel[key].concat(this.getZeroArray(diff * 12));
      } else {
        // trim arrays
        this.viewModel[key] = this.viewModel[key].slice(0, (years + diff) * 12);
      }
    });
  }

  getZeroArray(size) {

    return Array.apply(null, new Array(size)).map(Number.prototype.valueOf, 0);
  }

  @action.bound
  setForecastingElement(key, schedule) {
    this.viewModel[key] = schedule;
    const keys = Object.keys(this.viewModel.model);
    const maxKeyIndex = keys.reduce((maxI,key,i,arr) => this.viewModel[key].length > this.viewModel[arr[maxI]].length ? i : maxI, 0);
    const maxSize = Math.floor((this.viewModel[keys[maxKeyIndex]].length - 1) / 12) + 1;
    this.setForecastingScope(maxSize);
  }

  @action.bound
  clearForecasting(key) {
    this.viewModel[key] = this.getZeroArray(this.forecasting[key].length);
  }

  @action.bound
  regenerateValues(unitPrice, initialQuantity) {

    const forecasting = this.viewModel;
    const priceArray = [];
    const quantityArray = [];

    forecasting.priceGrowthValues.forEach((v, index) => {

      const isFirst = index === 0;
      const priceGrowth = isFirst ? unitPrice : forecasting.priceGrowthValues[index];
      const quantityGrowth = isFirst ? initialQuantity : forecasting.quantityGrowthValues[index];
      const priceGrowthType = isFirst ? 'flat' : forecasting.priceGrowthType[index];
      const quantityGrowthType = isFirst ? 'flat' : forecasting.quantityGrowthType[index];

      const priorPrice = index === 0 ? (unitPrice || 0) : priceArray[index - 1];
      const priorQuantity = index === 0 ? (initialQuantity || 0) : quantityArray[index - 1];
      const price = isFirst ? unitPrice : priceGrowthType === 'percent' ? Math.round(priorPrice * (100 + priceGrowth)) / 100 : priceGrowth;
      const quantity = isFirst ? initialQuantity : quantityGrowthType === 'percent' ? Math.round(priorQuantity * (100 + quantityGrowth)) / 100 : quantityGrowth;

      priceArray.push(price);
      quantityArray.push(quantity);
    });
    forecasting.priceValues = priceArray;
    forecasting.quantityValues = quantityArray;
  }



}
