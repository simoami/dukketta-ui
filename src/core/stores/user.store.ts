import { observable, action, runInAction, makeObservable } from 'mobx';
import { UserService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class UserStore {
  profile = null;
  emails = [];
  error = null;
  busy = false;

  updateProfile = async (data: object) => {
    this.busy = true
    this.error = null

    try {
      await UserService.updateById('me', data)
      notifyInfo('Profile successfully updated')
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  changePassword = async (currentPassword: string, newPassword: string) => {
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

  resendEmailVerification = async (id: string, emailId: string) => {
    try {
      await UserService.resendEmailVerification(id, emailId)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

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

  verify2FA = async (code: string) => {
    try {
      await UserService.verify2FA(code)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  disable2FA = async () => {
    try {
      await UserService.disable2FA()
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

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

  constructor() {
    makeObservable(this, {
      profile: observable,
      emails: observable,
      error: observable,
      busy: observable,
      updateProfile: action,
      changePassword: action,
      resendEmailVerification: action,
      enable2FA: action,
      verify2FA: action,
      disable2FA: action,
      getBackupCodes: action,
      regenerateBackupCodes: action,
      clearProfile: action.bound
    });
  }

  // invoked by the logout function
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
