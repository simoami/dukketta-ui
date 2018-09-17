import {
  serializable,
  identifier
} from 'serializr';
import { observable } from 'mobx';

export default class FlowModel {
  @serializable(identifier()) id = '';
  @serializable @observable name = 'Untitled';
  @serializable @observable description = '';
  @serializable @observable assemblyId = '';
  @serializable @observable entityId = '';
  @serializable @observable projectId = '';
  // @serializable @observable selectedPreset = null;
  @serializable @observable cashFlow = 'operating';
  @serializable @observable profitLoss = 'indirect';
  @serializable @observable profitLossSubcategory = null;
  @serializable @observable balanceSheet = 'retained-earnings';
  @serializable @observable balanceSheetSubcategory = null;
  @serializable @observable type = 'inflow';
  @serializable @observable unitPrice = 0;
  @serializable @observable initialQuantity = 0;
  @serializable @observable assetUsefulLife = 0;
  @serializable @observable source = null;
}
