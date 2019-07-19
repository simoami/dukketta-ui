import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';
import { toJson } from 'core/helpers/common';
import { FlowService } from 'core/services';

export default class FlowStore {
  @observable items = [];
  @observable item = null;
  @observable loading = false;
  @observable creating = false;
  @observable updating = false;
  @observable deleting = false;
  @observable deletedRecord = null;
  @observable error = null;
  @observable _viewModel;

  constructor(groupStore, notificationStore, authStore) {
    this.groupStore = groupStore;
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
      runInAction(() => (this._viewModel = createViewModel(this.item || {})));
    }
    return this._viewModel;
  }

  @action
  getAllByGroupId = id => {
    this.loading = true;
    this.error = null;

    return FlowService.getAllByGroupId(id).then(
      data => {
        const flows = data.flows;
        runInAction(() => {
          this.loading = false;
          this.replaceItems(flows);
        });
        return flows;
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
  };

  @action
  getById = id => {
    this.loading = true;
    this.error = null;

    return FlowService.getById(id).then(
      data => {
        const flow = data.flow;
        runInAction(() => {
          this.loading = false;
          this.setItem(flow);
        });
        return flow;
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
  };

  @action
  create = item => {
    this.creating = true;
    this.error = null;

    return FlowService.create(toJson(item)).then(
      data => {
        const flow = data.flow;
        runInAction(() => {
          this.creating = false;
          // this.setItem(item);
          // this.items.push(this.item);
          this.groupStore.addFlowToGroups(flow);
          //this.groupStore.getById(item.groupId);
          this.notificationStore.info(
            `Flow "${flow.name}" successfully created`
          );
        });
        return flow;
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
  };

  @action
  updateById = (id, attributes) => {
    this.updating = true;
    this.error = null;

    return FlowService.updateById(id, toJson(attributes)).then(
      data => {
        const flow = data.flow;
        runInAction(() => {
          this.updating = false;
          this.setItem(flow);
          const idx = this.items.findIndex(i => i.id === flow.id);
          this.items[idx] = this.item;
          this.groupStore.updateFlowInGroups(flow);
          this.notificationStore.info(
            `Flow "${flow.name}" successfully updated`
          );
        });
        return flow;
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
  };

  @action
  destroy = item => {
    this.deleting = true;
    this.error = null;

    return FlowService.deleteById(item.id).then(
      () => {
        runInAction(() => {
          this.deleting = false;
          //this.setItem(item);
          // this will allow us to modify state for the sake of redirecting record
          // if it was selected as the active record
          this.deletedRecord = item;
          this.items = this.items.filter(i => i.id !== item.id);
          this.groupStore.removeFlowFromGroups(item);
          this.notificationStore.info(
            `Flow "${item.name}" successfully removed`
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
  };

  @action
  duplicateById = (id, attributes) => {
    this.creating = true;
    this.error = null;

    return FlowService.duplicateById(id, toJson(attributes)).then(
      data => {
        const flow = data.flow;
        runInAction(() => {
          this.creating = false;
          this.groupStore.addFlowToGroups(flow);
          this.notificationStore.info(
            `Flow "${flow.name}" successfully created`
          );
        });
        return flow;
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
  };

  @action
  setStatus = (flow, enabled) => {
    flow.disabled = !enabled;
    const idx = this.items.findIndex(i => i.id === flow.id);
    this.items[idx] = flow;
    const isSelected = this.item && this.item.id === flow.id;
    if (isSelected) {
      this.setItem(flow);
    }
    this.groupStore.setGroupFlowStatus(flow, enabled);

    return FlowService.updateById(flow.id, { disabled: !enabled }).then(
      item => {
        if (isSelected) {
          this.setItem(flow);
        }
        const idx = this.items.findIndex(i => i.id === item.id);
        runInAction(() => (this.items[idx] = this.item));
      },
      error => {
        this.notificationStore.error(error.message);
      }
    );
  };

  @action
  setItem = flow => {
    this.item = flow;
    this._viewModel = createViewModel(this.item || {});
  };

  @action
  resetItem = () => {
    this.setItem(null);
  };

  @action
  replaceItems = items => {
    this.items = items;
  };

  isCapitalizedAsset(flow) {
    if (!flow) {
      return false;
    }
    return (
      flow.type === 'outflow' &&
      flow.balanceSheet === 'equity' &&
      flow.cashFlow === 'investing' &&
      flow.profitLoss === 'depreciation' &&
      flow.balanceSheetSubcategory === 'retained-earnings'
    );
  }

  get cashFlowOptions() {
    return [
      { id: 'operating', label: 'Operating' },
      { id: 'investing', label: 'Investing' },
      { id: 'financing', label: 'Financing' }
    ];
  }

  get profitLossOptions() {
    return [
      {
        id: 'direct',
        name: 'Direct',
        flowType: 'inflow,outflow',
        cashFlow: 'operating',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings'
      },
      {
        id: 'indirect',
        name: 'Indirect',
        flowType: 'inflow,outflow',
        cashFlow: '',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings'
      },
      {
        id: 'taxes',
        name: 'Taxes',
        flowType: 'outflow',
        cashFlow: '',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings'
      },
      {
        id: 'dividends',
        name: 'Dividends',
        flowType: 'outflow',
        cashFlow: 'financing',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings'
      },
      {
        id: 'none',
        name: 'None',
        flowType: 'inflow,outflow,loan',
        cashFlow: '',
        balanceSheet: 'assets,liabilities,equity'
      }
    ];
  }

  get profitLossSubcategoryOptions() {
    return [
      {
        id: 'revenue',
        name: 'Revenue',
        flowType: 'inflow',
        cashFlow: 'operating',
        profitLoss: 'direct',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 1
      },
      {
        id: 'cogs',
        name: 'COGS',
        flowType: 'outflow',
        cashFlow: 'operating',
        profitLoss: 'direct',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 2
      },
      {
        id: 'sga',
        name: 'SG&A',
        flowType: 'outflow',
        cashFlow: 'operating',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 3
      },
      {
        id: 'unusual-income',
        name: 'Unusual Income',
        flowType: 'inflow',
        cashFlow: 'operating',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 4
      },
      {
        id: 'unusual-expense',
        name: 'Unusual Expense',
        flowType: 'outflow',
        cashFlow: 'operating',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 5
      },
      {
        id: 'other-income',
        name: 'Other Income',
        flowType: 'inflow',
        cashFlow: '',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 6
      },
      {
        id: 'other-expense',
        name: 'Other Expense',
        flowType: 'outflow',
        cashFlow: '',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 7
      },
      {
        id: 'interest-income',
        name: 'Interest Income',
        flowType: 'inflow',
        cashFlow: '',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 8
      },
      {
        id: 'interest-expense',
        name: 'Interest Expense',
        flowType: 'outflow',
        cashFlow: '',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 9
      },
      {
        id: 'taxes-operating',
        name: 'Taxes - Operating',
        flowType: 'outflow',
        cashFlow: 'operating',
        profitLoss: 'taxes',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 12
      },
      {
        id: 'taxes-financing',
        name: 'Taxes - Financing',
        flowType: 'outflow',
        cashFlow: 'financing',
        profitLoss: 'taxes',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 13
      },
      {
        id: 'taxes-investing',
        name: 'Taxes - Investing',
        flowType: 'outflow',
        cashFlow: 'investing',
        profitLoss: 'taxes',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 14
      },
      {
        id: 'dividends',
        name: 'Dividends',
        flowType: 'outflow',
        cashFlow: 'financing',
        profitLoss: 'dividends',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 15
      },
      {
        id: 'depreciation',
        name: 'Depreciation & Amortization',
        flowType: 'outflow',
        cashFlow: 'investing',
        profitLoss: 'indirect',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        sortOrder: 16
      }
    ];
  }

  get balanceSheetOptions() {
    return [
      { id: 'assets', label: 'Assets' },
      { id: 'liabilities', label: 'Liabilities' },
      { id: 'equity', label: 'Equity' }
    ];
  }

  get balanceSheetSubcategoryOptions() {
    return [
      {
        id: 'cash',
        name: 'Cash',
        selectable: false,
        flowType: 'inflow,outflow',
        cashFlow: '',
        profitLoss: 'none',
        balanceSheet: '',
        sortOrder: 1
      },
      {
        id: 'receivables',
        name: 'Receivables',
        selectable: false,
        flowType: 'inflow',
        cashFlow: '',
        profitLoss: 'none',
        balanceSheet: '',
        sortOrder: 1
      },
      {
        id: 'prepaid-expenses',
        name: 'Prepaid Expenses',
        selectable: false,
        flowType: 'outflow',
        cashFlow: '',
        profitLoss: 'none',
        balanceSheet: '',
        sortOrder: 1
      },
      {
        id: 'accrued-income',
        name: 'Accrued Income',
        selectable: false,
        flowType: 'inflow',
        cashFlow: '',
        profitLoss: '',
        balanceSheet: '',
        sortOrder: 1
      },
      {
        id: 'inventory',
        name: 'Inventory',
        selectable: true,
        flowType: 'outflow',
        cashFlow: 'operating',
        profitLoss: '',
        balanceSheet: 'assets',
        sortOrder: 2
      },
      {
        id: 'securities',
        name: 'Securities',
        selectable: true,
        flowType: 'inflow,outflow',
        cashFlow: 'investing,financing',
        profitLoss: '',
        balanceSheet: 'assets',
        sortOrder: 3
      },
      {
        id: 'accrued-expenses',
        name: 'Accrued Expenses',
        selectable: false,
        flowType: 'outflow',
        cashFlow: '',
        profitLoss: '',
        balanceSheet: '',
        sortOrder: 4
      },
      {
        id: 'payables',
        name: 'Payables',
        selectable: false,
        flowType: 'outflow',
        cashFlow: '',
        profitLoss: '',
        balanceSheet: 'liabilities',
        sortOrder: 5
      },
      {
        id: 'unearned-income',
        name: 'Unearned Income',
        selectable: false,
        flowType: 'inflow',
        cashFlow: '',
        profitLoss: '',
        balanceSheet: '',
        sortOrder: 5
      },
      {
        id: 'other-assets',
        name: 'Other Assets',
        selectable: true,
        flowType: 'inflow,outflow',
        cashFlow: 'investing,financing',
        profitLoss: '',
        balanceSheet: 'assets',
        sortOrder: 5
      },
      {
        id: 'other-liabilities',
        name: 'Other Liabilities',
        selectable: true,
        flowType: 'inflow,outflow',
        cashFlow: 'investing,financing',
        profitLoss: '',
        balanceSheet: 'liabilities',
        sortOrder: 6
      },
      {
        id: 'other-equity',
        name: 'Other Equity',
        selectable: true,
        flowType: 'inflow,outflow',
        cashFlow: 'investing,financing',
        profitLoss: '',
        balanceSheet: 'equity',
        sortOrder: 7
      },
      {
        id: 'debt',
        name: 'Debt',
        selectable: true,
        flowType: 'loan,inflow,outflow',
        cashFlow: '',
        profitLoss: '',
        balanceSheet: 'liabilities',
        sortOrder: 5
      },
      {
        id: 'funding',
        name: 'Funding',
        selectable: true,
        flowType: 'inflow',
        cashFlow: 'financing',
        profitLoss: '',
        balanceSheet: 'equity',
        sortOrder: 8
      },
      {
        id: 'retained-earnings',
        name: 'Retained Earnings',
        selectable: true,
        flowType: 'inflow,outflow',
        cashFlow: '',
        profitLoss: '',
        balanceSheet: 'equity',
        sortOrder: 9
      }
    ];
  }
}
