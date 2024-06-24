import { observable, action, runInAction, makeObservable } from 'mobx';
import { ApiKeyService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class ApiKeyStore {
  activeState = false;
  item = null;
  items = [];
  busy = false;
  error = null;

  list = async () => {
    try {
      const res = await ApiKeyService.list()
      const {
        data: { apiKeys },
      } = res
      runInAction(() => (this.items = apiKeys))
      return apiKeys
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  get = async (id) => {
    try {
      const res = await ApiKeyService.get(id)
      const {
        data: { apiKey },
      } = res
      runInAction(() => {
        this.item = apiKey
        this.activeState = apiKey.active
      })
      return apiKey
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  create = async (item) => {
    try {
      const res = await ApiKeyService.create(item)
      const {
        data: { apiKey },
      } = res
      runInAction(() => {
        this.item = apiKey
        this.activeState = apiKey.active
      })
      return apiKey
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  update = async (id, item) => {
    try {
      await ApiKeyService.update(id, item)
      // const {
      //   data: { apiKey },
      // } = res
      // runInAction(() => {
      //   this.item = apiKey
      //   this.activeState = apiKey.active
      // })
      notifyInfo(`API Key "${item.name}" successfully updated`)
      // retsurn apiKey
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  updateState = async (id, active) => {
    try {
      await ApiKeyService.update(id, { active })
      // const {
      //   data: { apiKey },
      // } = res
      runInAction(() => {
        this.activeState = active
      })
      // notifyInfo(`API Key "${item.name}" successfully updated`)
      // return apiKey.active
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  destroy = async (item) => {
    try {
      await ApiKeyService.destroy(item.id)
      runInAction(() => {
        this.item = item
      })
      notifyInfo(`API Key "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  constructor() {
    makeObservable(this, {
      activeState: observable,
      item: observable,
      items: observable,
      busy: observable,
      error: observable,
      list: action,
      get: action,
      create: action,
      update: action,
      updateState: action,
      destroy: action
    });
  }
}
