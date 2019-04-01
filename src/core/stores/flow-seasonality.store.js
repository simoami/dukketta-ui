import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';
import { FlowSeasonalityService } from 'core/services';

export default class FlowSeasonalityStore {

  @observable data = {
    seasonality: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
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
      runInAction(() => this._viewModel = createViewModel(this.data));
    }
    return this._viewModel;
  }

  @computed get totalYears() {
    return Math.ceil(this.viewModel.seasonality.length / 12);
  }

  @action
  setActive(key) {
    this.key = key;
  }

  @action
  getByFlowId(id) {

    this.loading = true;
    this.error = null;

    return FlowSeasonalityService.getByFlowId(id)
      .then(
        seasonality => {
          runInAction(() => {
            this.setSeasonality(seasonality);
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
  updateByFlowId(id, model) {

    this.updating = true;
    this.error = null;

    FlowSeasonalityService.updateByFlowId(id, model.seasonality)
      .then(
        seasonality => {
          runInAction(() => {
            this.updating = false;
            this.setSeasonality(seasonality);
            this.notificationStore.info('Seasonality successfully updated');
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
  setSeasonality(data) {

    this.data = data;
    this._viewModel = createViewModel(this.data);
    this.viewModel.submit();
  }

  getTotalByRow(rowIndex) {
    const offset = rowIndex * 12;
    // Fetch a 12 period slice to represent a given row
    const values = this.viewModel.seasonality.slice(offset, offset + 12);
    return values.reduce((a, b) => a + b, 0);
  }

  isYearValid(year) {
    return Math.abs(this.getTotalByRow(year - 1) - 100) < 0.001;
  }

  isValid() {
    const years = this.totalYears;
    for (let i = 0; i < years; i++) {
      if (!this.isYearValid(i + 1)) {
        return false;
      }
    }
    return true;
  }

  @action.bound
  addRow() {
    const lastRowIdx = this.totalYears - 1;
    const offset = lastRowIdx * 12;
    const values = this.viewModel.seasonality.slice(offset, offset + 12);
    this.viewModel.seasonality = this.viewModel.seasonality.concat(values);
  }

  @action.bound
  deleteRow(rowIndex) {
    const offset = rowIndex * 12;
    const values = this.viewModel.seasonality.toJSON();
    values.splice(offset, 12);
    this.viewModel.seasonality = values;
  }

  @action.bound
  fillEqually(rowIndex) {
    const offset = rowIndex * 12;
    const seasonality = this.viewModel.seasonality.toJSON();
    // round to 4 decimal digits
    const monthValue = Math.round(100 / 12 * 10000) / 10000;
    let sum = 0;
    let i = offset;
    for (; i < offset + 11; i++) {
      sum = sum + monthValue;
      seasonality[i] = monthValue;
    }
    // fill the last value to tally up to 100%
    seasonality[i] = 100 - sum;
    this.viewModel.seasonality = seasonality;
  }

  @action.bound
  fillZerosEqually(rowIndex) {
    const offset = rowIndex * 12;
    const seasonality = this.viewModel.seasonality.toJSON();
    const values = seasonality.slice(offset, offset + 12);
    const zeroCount = values.filter(x => x === 0).length;
    const total = this.getTotalByRow(rowIndex);
    if (total >= 100) {
      return;
    }
    // round to 4 decimal digits
    const monthValue = Math.round((100 - total) / zeroCount * 10000) / 10000;
    let sum = total;
    const indexes = values.reduce((acc, curr, index) => {
      if (curr === 0) {
        acc.push(index);
      }
      return acc;
    }, []);

    let index;
    for (let i = 0; i < indexes.length; i++) {
      sum = sum + monthValue;
      index = indexes[i] + offset;
      seasonality[index] = monthValue;
    }
    // fill the last value to tally up to 100%
    seasonality[index] = monthValue + 100 - sum;
    this.viewModel.seasonality = seasonality;
  }

  @action.bound
  clearValues(rowIndex) {
    const offset = rowIndex * 12;
    const seasonality = this.viewModel.seasonality.toJSON();
    for (let i = offset; i < offset + 12; i++) {
      seasonality[i] = 0;
    }
    this.viewModel.seasonality = seasonality;
  }

}
