import { observable, action, runInAction } from 'mobx';
import { UserService } from 'core/services';

// const initialProfile = {
//   id: null,
//   firstName: null,
//   lastName: null,
//   title: null,
//   email: null,
//   phone: null,
//   language: null
// };

export default class UserStore {
  @observable profile = null; //{ ...initialProfile };
  @observable error = null;
  @observable registering = false;
  @observable registered = false;
  @observable busy = false;

  constructor(notificationStore) {
    this.notificationStore = notificationStore;
  }

  @action
  getProfile = async () => {
    this.busy = true;
    this.error = null;

    try {
      const res = await UserService.getProfile();
      const {
        data: { profile }
      } = res;
      runInAction(() => (this.profile = profile));
      return profile;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  updateProfile = async data => {
    this.busy = true;
    this.error = null;

    try {
      const res = await UserService.updateProfile(data);
      const {
        data: { profile }
      } = res;
      runInAction(() => (this.profile = profile));
      this.notificationStore.info('Profile successfully updated');
      return profile;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  register = async data => {
    this.registering = true;
    this.registered = false;
    this.error = null;

    try {
      const res = await UserService.register(data);
      const {
        data: { profile }
      } = res;
      runInAction(() => {
        this.profile = profile;
        this.registered = true;
      });
      this.notificationStore.info('You have successfully registered');
      return profile;
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.registering = false));
    }
  };

  @action
  changePassword = async (currentPassword, newPassword) => {
    this.error = null;
    this.busy = true;

    try {
      await UserService.changePassword(currentPassword, newPassword);
      this.notificationStore.info('Your password was successfully updated');
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  recoverPassword = async email => {
    this.error = null;
    this.busy = true;

    try {
      await UserService.recoverPassword(email);
      this.notificationStore.info('A recovery email was sent');
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  resetPassword = async (password, token) => {
    this.error = null;
    this.busy = true;

    try {
      await UserService.resetPassword(password, token);
      this.notificationStore.info('Your password was successfully updated');
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  @action
  verifyEmail = async () => {
    this.error = null;
    this.busy = true;

    try {
      await UserService.verifyEmail();
      this.notificationStore.info(
        'A link to verify your identity was sent to your email address'
      );
    } catch (err) {
      runInAction(() => (this.error = err));
      this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };

  // invoked by the logout function
  @action.bound
  clearProfile() {
    this.profile = null;
  }

  // private
  // @action.bound
  // setProfile(profile) {
  //   // this.profile = Object.assign(Object.assign({}, initialProfile), profile);
  //   this.profile = profile;
  // }
}
