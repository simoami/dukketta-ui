import { observable, action, runInAction, makeObservable } from 'mobx';
import { MemberService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class MemberStore {
  items = [];

  list = async (params) => {
    try {
      const res = await MemberService.list(params)
      const {
        data: { memberships },
      } = res
      runInAction(() => (this.items = memberships))
      return memberships
    } catch (err) {
      notifyError(extractError(err, 'failed to load members'))
      throw err
    }
  };

  create = async (item) => {
    try {
      const res = await MemberService.create(item)
      const {
        data: { membership },
      } = res
      runInAction(() => {
        this.item = membership
        const items = this.items.toJSON()
        items.push(this.item)
        this.items = items
      })
      notifyInfo(`Member "${membership.user.name}" successfully invited`)
      return membership
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  update = async (id, data) => {
    try {
      await MemberService.update(id, data)
      // const {
      //   data: { membership },
      // } = res
      // runInAction(() => {
      //   this.item = membership
      //   const items = this.items.toJSON()
      //   const idx = items.findIndex(i => i.id === id)
      //   items[idx] = membership
      //   this.items = items
      // })
      notifyInfo('Membership updated')
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  invite = async (data, clientId) => {
    try {
      await MemberService.invite(data, clientId)
      notifyInfo(`Email invitation to join account sent to ${data.recipients.length} recipient(s)`)
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  reactivate = async (item) => {
    try {
      await MemberService.reactivate(item.id)
      notifyInfo(`Member "${item.user.name}" successfully reactivated`)
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  deactivate = async (item) => {
    try {
      await MemberService.deactivate(item.id)
      notifyInfo(`Member "${item.user.name}" successfully deactivated`)
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  reinvite = async (item) => {
    try {
      await MemberService.reinvite(item.id)
      notifyInfo('Invite sent')
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  destroy = async (item) => {
    try {
      await MemberService.destroy(item.id)
      runInAction(() => {
        this.item = item
        this.items = this.items.filter((i) => i.id !== item.id)
      })
      // context can be: removing membership in admin or leaving an org.
      // so notification message can be misleading
      // notifyInfo('Membership removed')
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  transferOwnership = async (membershipId, targetMembershipId, password) => {
    try {
      await MemberService.transferOwnership(membershipId, targetMembershipId, password)
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  joinMembership = async (membershipId) => {
    try {
      await MemberService.joinMembership(membershipId)
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  getMembershipRoles = async () => {
    try {
      const res = await MemberService.getMembershipRoles()
      const {
        data: { roles },
      } = res
      return roles
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  constructor() {
    makeObservable(this, {
      items: observable,
      list: action,
      create: action,
      update: action,
      invite: action,
      reactivate: action,
      deactivate: action,
      reinvite: action,
      destroy: action,
      transferOwnership: action,
      joinMembership: action,
      getMembershipRoles: action
    });
  }
}
