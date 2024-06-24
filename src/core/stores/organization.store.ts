import { observable, action, computed, runInAction, makeObservable } from 'mobx';
import { OrganizationService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class OrganizationStore {
  item = null;
  items = [];
  busy = false;
  error = null;

  constructor() {
    makeObservable(this, {
      item: observable,
      items: observable,
      busy: observable,
      error: observable,
      itemName: computed,
      list: action,
      get: action,
      create: action,
      update: action,
      destroy: action
    });
  }

  get itemName() {
    return this.item && this.item.name
  }

  list = async () => {
    try {
      const res = await OrganizationService.list()
      const {
        data: { organizations },
      } = res
      runInAction(() => (this.items = organizations))
      return organizations
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  get = async (id) => {
    try {
      const res = await OrganizationService.get(id)
      const {
        data: { organization },
      } = res
      runInAction(() => (this.item = organization))
      return organization
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  create = async (item) => {
    try {
      const res = await OrganizationService.create(item)
      const {
        data: { organization },
      } = res
      runInAction(() => {
        this.item = organization
      })
      return organization
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  update = async (id, item) => {
    try {
      const res = await OrganizationService.update(id, item)
      const {
        data: { organization },
      } = res
      runInAction(() => {
        this.item = organization
      })
      notifyInfo(`Organization "${item.name}" successfully updated`)
      return organization
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  destroy = async (item) => {
    try {
      await OrganizationService.destroy(item.id)
      runInAction(() => {
        this.item = item
      })
      notifyInfo(`Organization "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };
}
