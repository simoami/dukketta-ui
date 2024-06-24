import { action, makeObservable } from 'mobx';
import { TokenService } from '@/core/services'
import { notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class TokenStore {
  verify = async (payload) => {
    try {
      const res = await TokenService.verify(payload)
      const {
        data: { status },
      } = res
      return status
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  verifyEmail = async (payload) => {
    try {
      const res = await TokenService.verifyEmail(payload)
      const {
        data: { status },
      } = res
      return status
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  acceptInvite = async (payload) => {
    try {
      const res = await TokenService.acceptInvite(payload)
      const {
        data: { status },
      } = res
      return status
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  approveLocation = async (payload) => {
    try {
      const res = await TokenService.approveLocation(payload)
      const {
        data: { status },
      } = res
      return status
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  constructor() {
    makeObservable(this, {
      verify: action,
      verifyEmail: action,
      acceptInvite: action,
      approveLocation: action
    });
  }
}
