import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';
import { FlowForecastingService } from 'core/services';

export default class FlowForecastingStore {

  @observable forecasting = {
    priceGrowthValues: [0,0,0,0,0,0,0,0,0,0],
    priceGrowthType: ['flat','flat','flat','flat','flat','flat','flat','flat','flat','flat'],
    quantityGrowthValues: [0,0,0,0,0,0,0,0,0,0],
    quantityGrowthType: ['flat','flat','flat','flat','flat','flat','flat','flat','flat','flat']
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

  getGrowthChange(currentValue, previousValue) {

    const type = previousValue === 0 ? 'flat' : 'percent';
    const value = type === 'percent' ?
      currentValue / previousValue - 1 :
      currentValue - previousValue;
    return { type, value };
  }

  @action.bound
  setGrowthValues(key, growth) {
    this.viewModel[key] = growth;
    const keys = Object.keys(this.viewModel.model);
    const maxKeyIndex = keys.reduce((maxI,key,i,arr) => this.viewModel[key].length > this.viewModel[arr[maxI]].length ? i : maxI, 0);
    const maxSize = Math.floor((this.viewModel[keys[maxKeyIndex]].length - 1) / 12) + 1;
    this.setForecastingScope(maxSize);
  }

  @action.bound
  setGrowthValue(key, index, value, fixedGrowth) {

    const growth = [...this.viewModel[key]]; // copy existing row data

    function calculateNewValue(data, value) {
      const newValue =  data.type === 'percent' ? value * (1 + data.value) : value + data.value;
      // round to 3 decimal digits
      return Math.round(newValue * 1000) / 1000;
    }

    if (fixedGrowth) {
      const currentValue = growth[index];
      // capture the existing growth ratios for p[index + 1] and up.
      // note that p[index] is skipped because we already have the new value for it
      const growthChangeProfile = growth.slice(index + 1) // capture
        .map((v, i, arr) => (this.getGrowthChange(v, i === 0 ? currentValue : arr[i-1])));

      const newGrowth = growth.slice(0, index).concat(growthChangeProfile.reduce(
        (acc, curr, i) => {
          const newValue = calculateNewValue(curr, acc[i]);
          acc.push(newValue);
          return acc;
        }, [value])
      );
      this.setGrowthValues(key, newGrowth);
      return;
    }
    growth[index] = value; // change cell data in row.
    this.setGrowthValues(key, growth);
  }

  @action.bound
  clearForecasting(key) {
    this.viewModel[key] = this.getZeroArray(this.forecasting[key].length);
  }

}
