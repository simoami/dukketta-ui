import { observable, action, computed, runInAction } from 'mobx'
import { OrganizationService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

export default class OrganizationStore {
  @observable item = null;
  @observable items = [];
  @observable busy = false;
  @observable error = null;

  @computed get itemName() {
    return this.item && this.item.name
  }

  @action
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
  }

  @action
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
  }

  @action
  create = async item => {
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

  @action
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

  @action
  destroy = async item => {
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
