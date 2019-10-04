import { observable, action, computed, runInAction } from 'mobx';
import { createViewModel } from 'mobx-utils';
import { toJson } from 'core/helpers/common';
import { FlowService } from 'core/services';

export default class FlowStore {
  @observable items = [];
  @observable item = null;
  @observable busy = false;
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
  getAllByGroupId = async groupId => {
    this.busy = true;
    this.error = null;
    try {
      const res = await FlowService.list(groupId);
      const {
        data: { flows }
      } = res;
      runInAction(() => this.replaceItems(flows));
      return flows;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  getById = async id => {
    this.busy = true;
    this.error = null;
    try {
      const res = await FlowService.get(id);
      const {
        data: { flow }
      } = res;
      this.setItem(flow);
      return flow;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  create = async item => {
    this.busy = true;
    this.error = null;
    try {
      const res = await FlowService.create(toJson(item));
      const {
        data: { flow }
      } = res;
      this.groupStore.addFlowToGroups(flow);
      this.notificationStore.info(`Flow "${flow.name}" successfully created`);
      return flow;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  updateById = async (id, attributes) => {
    this.busy = true;
    this.error = null;
    try {
      const res = await FlowService.update(id, toJson(attributes));
      const {
        data: { flow }
      } = res;
      runInAction(() => {
        const idx = this.items.findIndex(i => i.id === flow.id);
        this.items[idx] = this.item;
      });
      this.setItem(flow);
      this.groupStore.updateFlowInGroups(flow);
      this.notificationStore.info(`Flow "${flow.name}" successfully updated`);
      return flow;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  destroy = async item => {
    this.busy = true;
    this.error = null;
    try {
      await FlowService.destroy(item.id);
      runInAction(() => {
        // this will allow us to modify state for the sake of redirecting record
        // if it was selected as the active record
        this.deletedRecord = item;
        this.items = this.items.filter(i => i.id !== item.id);
      });
      this.groupStore.removeFlowFromGroups(item);
      this.notificationStore.info(`Flow "${item.name}" successfully removed`);
      return item;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  duplicateById = async (id, attributes) => {
    this.busy = true;
    this.error = null;

    try {
      const res = await FlowService.duplicate(id, toJson(attributes));
      const {
        data: { flow }
      } = res;
      this.groupStore.addFlowToGroups(flow);
      this.notificationStore.info(`Flow "${flow.name}" successfully created`);
      return flow;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  setStatus = async (data, enabled) => {
    this.busy = true;
    this.error = null;

    const item = {
      ...this.item,
      disabled: !enabled
    };

    const isSelected = this.item && this.item.id === data.id;
    if (isSelected) {
      this.setItem(item);
    }
    // make state change ahead of api to get fast visual feedback when toggling ui switch
    this.groupStore.setGroupFlowStatus(data, enabled);

    try {
      const res = await FlowService.update(data.id, {
        disabled: !enabled
      });
      const {
        data: { flow }
      } = res;
      if (isSelected) {
        const item = {
          ...this.item,
          disabled: flow.disabled
        };
        this.setItem(item);
      }
      const idx = this.items.findIndex(i => i.id === flow.id);
      runInAction(() => (this.items[idx] = this.item));
      return flow;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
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
