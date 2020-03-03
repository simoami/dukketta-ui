import { action } from 'mobx'
import { TokenService } from 'core/services'
import { notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

export default class TokenStore {
  @action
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
  }

  @action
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
  }

  @action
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
  }

  @action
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
  }
}
