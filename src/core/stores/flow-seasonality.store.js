import { observable, action, runInAction } from 'mobx';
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
      this._viewModel = createViewModel(this.data);
    }
    return this._viewModel;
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
  updateByFlowId(id, attributes) {

    this.updating = true;
    this.error = null;

    FlowSeasonalityService.updateByFlowId(id, attributes)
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

  @action.bound
  addRow() {
    const lastRowIdx = Math.ceil(this.viewModel.seasonality.length / 12) - 1;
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
  spreadEqually(rowIndex) {
    const offset = rowIndex * 12;
    // round to 2 decimal digits
    const monthValue = Math.round(1 / 12 * 10000) / 10000;
    let sum = 0;
    let i = offset;
    for (; i < offset + 11; i++) {
      sum = sum + monthValue;
      this.viewModel.seasonality[i] = monthValue;
    }
    this.viewModel.seasonality[i] = 1 - sum;
  }

  @action.bound
  clearValues(rowIndex) {
    const offset = rowIndex * 12;
    for (let i = offset; i < offset + 12; i++) {
      this.viewModel.seasonality[i] = 0;
    }
  }

}
