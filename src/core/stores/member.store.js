import { observable, action, runInAction } from 'mobx'
import { MemberService } from 'core/services'

export default class MemberStore {
  @observable error = null;
  @observable busy = false;
  @observable items = [];

  constructor (notificationStore) {
    this.notificationStore = notificationStore
  }

  @action
  list = async (params) => {
    this.busy = true
    this.error = null

    try {
      const res = await MemberService.list(params)
      const {
        data: { members },
      } = res
      runInAction(() => (this.items = members))
      return members
    } catch (err) {
      runInAction(() => (this.error = err))
      this.notificationStore.error('failed to load members')
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };
}
