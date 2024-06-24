import { observable, action, runInAction, makeObservable } from 'mobx';
import FlatToNested from 'flat-to-nested'
import TreeModel from 'tree-model'
import { FlowPresetService } from '@/core/services'
// import { extractError } from '../helpers/common'

export default class FlowPresetStore {
  items = [];
  tree = [];
  busy = false;
  error = null;

  constructor() {
    makeObservable(this, {
      items: observable,
      tree: observable,
      busy: observable,
      error: observable,
      getAll: action,
      filterTree: action
    });

    this.flatToNested = new FlatToNested({
      parent: 'parentId',
    })
    this.treeModel = new TreeModel()
  }

  getAll = async () => {
    this.busy = true
    this.error = null

    try {
      const res = await FlowPresetService.list()
      const {
        data: { presets },
      } = res
      runInAction(() => {
        this.items = presets
        const nested = this.flatToNested.convert(presets)
        const parsed = this.treeModel.parse(nested)
        this.tree = parsed.children
      })
      return presets
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err));
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  filterTree(predicate) {
    const filterFunc = (node) => this.filterNode(node, predicate)
    return this.tree.map((node) => this.filterNode(node, filterFunc)).filter((i) => i !== null)
  }

  isLeaf(node) {
    return !!node.model.type
  }

  filterNode(node, predicate) {
    let tree = null
    const self = this
    // to do fix below, hasChildren is meant to be !isLeaf()
    const filteredChildren = !this.isLeaf(node)
      ? node.children
          .map((childNode) => self.filterNode(childNode, predicate))
          .filter((i) => i !== null)
      : null

    const hasChildrenMatched = filteredChildren && filteredChildren.length > 0
    const isNodeItselfMatched = predicate(node)

    if (isNodeItselfMatched || hasChildrenMatched) {
      const childrenData = filteredChildren ? { children: filteredChildren } : {}
      tree = Object.assign(new node.constructor(), node, childrenData)
    }

    return tree
  }
}
