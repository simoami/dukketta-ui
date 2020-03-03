import { observable, action, runInAction } from 'mobx'
import { MemberService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

export default class MemberStore {
  @observable items = [];

  @action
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

  @action
  create = async item => {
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
  }

  @action
  update = async item => {
    try {
      const res = await MemberService.update(item.id, item)
      const {
        data: { membership },
      } = res
      runInAction(() => {
        this.item = membership
        const items = this.items.toJSON()
        const idx = items.findIndex(i => i.id === item.id)
        items[idx] = membership
        this.items = items
      })
      notifyInfo(`Member "${membership.user.name}" successfully updated`)
      return membership
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  @action
  invite = async (data, clientId) => {
    try {
      await MemberService.invite(data, clientId)
      notifyInfo(`Email invitation to join account sent to ${data.recipients.length} recipient(s)`)
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  @action
  reactivate = async item => {
    try {
      await MemberService.reactivate(item.id)
      notifyInfo(`Member "${item.user.name}" successfully reactivated`)
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  @action
  deactivate = async item => {
    try {
      await MemberService.deactivate(item.id)
      notifyInfo(`Member "${item.user.name}" successfully deactivated`)
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  @action
  reinvite = async item => {
    try {
      await MemberService.reinvite(item.id)
      notifyInfo('Invite sent')
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  @action
  destroy = async item => {
    try {
      await MemberService.destroy(item.id)
      runInAction(() => {
        this.item = item
        this.items = this.items.filter(i => i.id !== item.id)
      })
      // context can be: removing membership in admin or leaving an org.
      // so notification message can be misleading
      // notifyInfo('Membership removed')
      return item
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  @action
  transferOwnership = async (membershipId, targetMembershipId, password) => {
    try {
      await MemberService.transferOwnership(membershipId, targetMembershipId, password)
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  joinMembership = async (membershipId) => {
    try {
      await MemberService.joinMembership(membershipId)
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  @action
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
}
