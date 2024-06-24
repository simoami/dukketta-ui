import { observable, action, computed, runInAction, makeObservable } from 'mobx';
import { ProjectTemplateService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class ProjectTemplateStore {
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
      getAll: action,
      create: action,
      update: action,
      destroy: action
    });
  }

  get itemName() {
    return this.item && this.item.name
  }

  getAll = async () => {
    this.busy = true
    this.error = null

    try {
      const res = await ProjectTemplateService.list()
      const {
        data: { templates },
      } = res
      runInAction(() => (this.items = templates))
      return templates
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err));
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  create = async (item) => {
    this.busy = true
    this.error = null

    try {
      const res = await ProjectTemplateService.create(item)
      const {
        data: { template },
      } = res
      runInAction(() => {
        this.item = item
        this.items = this.items.concat(item)
      })
      notifyInfo(`Project template "${item.name}" successfully created`)
      return template
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  update = async (item) => {
    this.busy = true
    this.error = null

    try {
      const res = await ProjectTemplateService.update(item.id, item)
      const {
        data: { template },
      } = res
      runInAction(() => {
        this.item = template
        const idx = this.items.findIndex((i) => i.id === template.id)
        this.items[idx] = template
      })
      notifyInfo(`Project template "${template.name}" successfully updated`)
      return template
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
      await ProjectTemplateService.destroy(item.id)
      runInAction(() => {
        this.item = item
        this.items = this.items.filter((i) => i.id !== item.id)
      })
      notifyInfo(`Project template "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };
}
