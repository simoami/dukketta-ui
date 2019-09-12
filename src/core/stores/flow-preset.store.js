import { observable, action, runInAction } from 'mobx';
import FlatToNested from 'flat-to-nested';
import TreeModel from 'tree-model';
import { FlowPresetService } from 'core/services';

export default class FlowPresetStore {
  @observable items = [];
  @observable tree = [];
  @observable busy = false;
  @observable error = null;

  constructor(notificationStore) {
    this.flatToNested = new FlatToNested({
      parent: 'parentId'
    });
    this.treeModel = new TreeModel();
    this.notificationStore = notificationStore;
  }

  @action
  getAll = async () => {
    this.busy = true;
    this.error = null;

    try {
      const res = await FlowPresetService.list();
      const {
        data: { presets }
      } = res;
      runInAction(() => {
        this.items = presets;
        const nested = this.flatToNested.convert(presets);
        const parsed = this.treeModel.parse(nested);
        this.tree = parsed.children;
      });
      return presets;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  filterTree(predicate) {
    const filterFunc = node => this.filterNode(node, predicate);
    return this.tree
      .map(node => this.filterNode(node, filterFunc))
      .filter(i => i !== null);
  }

  isLeaf(node) {
    return !!node.model.type;
  }

  filterNode(node, predicate) {
    let tree = null;
    const self = this;
    // to do fix below, hasChildren is meant to be !isLeaf()
    const filteredChildren = !this.isLeaf(node)
      ? node.children
          .map(childNode => self.filterNode(childNode, predicate))
          .filter(i => i !== null)
      : null;

    const hasChildrenMatched = filteredChildren && filteredChildren.length > 0;
    const isNodeItselfMatched = predicate(node);

    if (isNodeItselfMatched || hasChildrenMatched) {
      const childrenData = filteredChildren
        ? { children: filteredChildren }
        : {};
      tree = Object.assign(new node.constructor(), node, childrenData);
    }

    return tree;
  }
}
