import { observable, action, runInAction } from 'mobx'
import { UserService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

export default class UserStore {
  @observable profile = null;
  @observable emails = [];
  @observable error = null;
  @observable busy = false;

  @action
  getProfile = async () => {
    this.busy = true
    this.error = null

    try {
      const res = await UserService.getById('me')
      const {
        data: { user },
      } = res
      runInAction(() => (this.profile = user))
      return user
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err));
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  updateProfile = async data => {
    this.busy = true
    this.error = null

    try {
      const res = await UserService.updateById('me', data)
      const {
        data: { profile },
      } = res
      runInAction(() => (this.profile = profile))
      notifyInfo('Profile successfully updated')
      return profile
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  changePassword = async (currentPassword, newPassword) => {
    this.error = null
    this.busy = true

    try {
      await UserService.changePassword('me', currentPassword, newPassword)
      notifyInfo('Your password was successfully updated')
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  // @action
  // verifyEmail = async (id) => {
  //   this.error = null
  //   this.busy = true

  //   try {
  //     await UserService.verifyEmail(id)
  //     notifyInfo(
  //       'A link to verify your identity was sent to your email address'
  //     )
  //   } catch (err) {
  //     runInAction(() => (this.error = err))
  //     notifyError(extractError(err))
  //     throw err
  //   } finally {
  //     runInAction(() => (this.busy = false))
  //   }
  // };

  @action
  getEmails = async (id) => {
    try {
      const res = await UserService.getEmails(id)
      const {
        data: { emails },
      } = res
      runInAction(() => (this.emails = emails))
      return emails
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  getEmail = async (id, emailId) => {
    try {
      const res = await UserService.getEmail(id, emailId)
      const {
        data: { email },
      } = res
      return email
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  addEmail = async (id, data) => {
    try {
      const res = await UserService.addEmail(id, data)
      const {
        data: { email },
      } = res
      notifyInfo('Email successfully added')
      return email
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  deleteEmail = async (id, email) => {
    try {
      await UserService.deleteEmail(id, email)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  resendEmailVerification = async (id, emailId) => {
    try {
      await UserService.resendEmailVerification(id, emailId)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  enable2FA = async () => {
    try {
      const res = await UserService.enable2FA()
      const { data } = res
      return data
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  verify2FA = async (code) => {
    try {
      await UserService.verify2FA(code)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  disable2FA = async () => {
    try {
      await UserService.disable2FA()
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  getBackupCodes = async () => {
    try {
      const res = await UserService.getBackupCodes()
      const {
        data: { codes },
      } = res
      return codes
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  regenerateBackupCodes = async () => {
    try {
      const res = await UserService.regenerateBackupCodes()
      const {
        data: { codes },
      } = res
      return codes
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  // invoked by the logout function
  @action.bound
  clearProfile() {
    this.profile = null
  }

  // private
  // @action.bound
  // setProfile(profile) {
  //   // this.profile = Object.assign(Object.assign({}, initialProfile), profile);
  //   this.profile = profile;
  // }
}
