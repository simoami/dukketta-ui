import { observable, action, computed, runInAction, makeObservable } from 'mobx';
import { GroupService, FlowService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class GroupStore {
  items = [];
  item = null;
  busy = false;
  error = null;

  constructor() {
    makeObservable(this, {
      items: observable,
      item: observable,
      busy: observable,
      error: observable,
      itemName: computed,
      create: action,
      updateById: action,
      destroy: action,
      setStatus: action,
      deleteGroupFlow: action,
      removeFlowFromGroups: action,
      addFlowToGroups: action,
      updateFlowInGroups: action,
      rearrange: action,
      rearrangeFlow: action
    });
  }

  get itemName() {
    return this.item && this.item.name
  }

  create = async (item) => {
    this.busy = true
    this.error = null

    try {
      const res = await GroupService.create(item)
      const {
        data: { group },
      } = res
      runInAction(() => {
        this.item = Object.assign({ flows: [] }, group)
        // const items = this.items.toJSON()
        // items.push(this.item)
        // this.items = items
      })
      notifyInfo(`Group "${group.name}" successfully created`)
      return group
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  updateById = async (item) => {
    this.busy = true
    this.error = null

    try {
      const res = await GroupService.update(item.id, item)
      const {
        data: { group },
      } = res
      runInAction(() => {
        this.item = group
        // const items = this.items.toJSON()
        // const idx = items.findIndex(i => i.id === item.id)
        // items[idx] = Object.assign({ flows: this.items[idx].flows }, group)
        // this.items = items
      })
      notifyInfo(`Group "${item.name}" successfully updated`)
      return group
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  destroy = async (item) => {
    this.busy = true
    this.error = null

    try {
      await GroupService.destroy(item.id)
      runInAction(() => {
        this.item = item
        this.items = this.items.filter((i) => i.id !== item.id)
      })
      notifyInfo(`Group "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  setStatus = async (item, enabled) => {
    item.disabled = !enabled
    const items = this.items.toJSON()
    const idx = items.findIndex((i) => i.id === item.id)
    items[idx] = Object.assign({ flows: this.items[idx].flows }, item)
    this.items = items

    try {
      const res = await GroupService.update(item.id, item)
      const {
        data: { group },
      } = res
      return group
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  deleteGroupFlow = async (item) => {
    this.busy = true
    this.error = null

    try {
      await FlowService.destroy(item.id)
      runInAction(() => {
        this.busy = false
        this.removeFlowFromGroups(item)
      })
      notifyInfo(`Flow "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  removeFlowFromGroups = (item) => {
    const flowId = item.id
    const groupId = item.groupId
    const items = this.items.toJSON()
    const group = items.find((p) => p.id === groupId)
    if (group) {
      group.flows.replace(group.flows.filter((e) => e.id !== flowId))
      this.items = items
    }
  };

  addFlowToGroups = (item) => {
    const groupId = item.groupId
    const items = this.items.toJSON()
    const group = items.find((p) => p.id === groupId)
    if (group) {
      group.flows = (group.flows || []).concat(item)
      this.items = items
    }
  };

  updateFlowInGroups = (item) => {
    const groupId = item.groupId
    const items = this.items.toJSON()
    const group = items.find((p) => p.id === groupId)
    if (group) {
      const idx = group.flows.findIndex((i) => i.id === item.id)
      group.flows[idx] = item
      this.items = items
    }
  };

  rearrange = async (fromIndex, toIndex) => {
    const items = this.items.toJSON()
    const group = items.splice(fromIndex, 1)[0]
    items.splice(toIndex, 0, group)
    this.items = items

    this.busy = true
    this.error = null

    try {
      await GroupService.rearrange(group.id, fromIndex, toIndex)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  rearrangeFlow = async (fromIndex, toIndex, fromGroupId, toGroupId) => {
    const items = this.items.toJSON()
    const fromGroup = items.find((p) => p.id === fromGroupId)
    const toGroup = items.find((p) => p.id === toGroupId)
    if (fromGroup && toGroup) {
      const fromFlows = fromGroup.flows
      const toFlows = toGroup.flows
      const flow = fromFlows.splice(fromIndex, 1)[0]
      if (fromGroup !== toGroup) {
        flow.groupId = toGroupId
      }
      toFlows.splice(toIndex, 0, flow)
      fromGroup.flows = fromFlows
      toGroup.flows = toFlows
      this.items = items

      try {
        await FlowService.rearrange(flow.id, fromIndex, toIndex, toGroupId)
      } catch (err) {
        runInAction(() => (this.error = err))
        notifyError(extractError(err))
        throw err
      } finally {
        runInAction(() => (this.busy = false))
      }
    }
  };
}
