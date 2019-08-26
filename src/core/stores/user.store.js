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
  @observable loading = false;
  @observable processing = false;

  constructor(authStore, notificationStore) {
    this.authStore = authStore;
    this.notificationStore = notificationStore;
  }

  @action
  getProfile = () => {
    this.loading = true;
    this.error = null;

    return UserService.getProfile().then(
      data => {
        const { profile } = data;
        runInAction(() => {
          this.loading = false;
          this.setProfile(profile);
        });
        return profile;
      },
      error => {
        runInAction(() => {
          this.loading = false;
          this.error = error;
          if (error.statusCode === 401) {
            this.authStore.requireLogin();
            return;
          }
        });
      }
    );
  };

  @action
  updateProfile(data) {
    this.processing = true;
    this.error = null;

    UserService.updateById('me', data).then(
      profile => {
        runInAction(() => {
          this.processing = false;
          this.setProfile(profile);
        });
      },
      error => {
        runInAction(() => {
          this.processing = false;
          this.error = error;
        });
      }
    );
  }

  @action
  register(data) {
    this.registering = true;
    this.registered = false;
    this.error = null;

    UserService.register(data).then(
      profile => {
        runInAction(() => {
          this.registering = false;
          this.registered = true;
          this.setProfile(profile);
          this.notificationStore.info('You have successfully registered');
        });
      },
      error => {
        runInAction(() => {
          this.registering = false;
          this.error = error;
        });
      }
    );
  }

  @action
  changePassword(currentPassword, newPassword) {
    this.error = null;
    this.processing = true;

    UserService.changePassword(currentPassword, newPassword).then(
      () => {
        runInAction(() => {
          this.processing = false;
          this.notificationStore.info('Your password was successfully updated');
        });
      },
      error => {
        runInAction(() => {
          this.processing = false;
          this.error = error;
          this.notificationStore.error(error.message);
        });
      }
    );
  }

  @action
  recoverPassword(email) {
    this.error = null;
    this.processing = true;

    UserService.recoverPassword(email).then(
      () => {
        runInAction(() => {
          this.processing = false;
          this.notificationStore.info('A recovery email was sent');
        });
      },
      error => {
        runInAction(() => {
          this.processing = false;
          this.error = error;
        });
      }
    );
  }

  @action
  resetPassword(password, token) {
    this.error = null;
    this.processing = true;

    UserService.resetPassword(password, token).then(
      () => {
        runInAction(() => {
          this.processing = false;
          this.notificationStore.info('Your password was successfully updated');
        });
      },
      error => {
        runInAction(() => {
          this.processing = false;
          this.error = error;
          const message =
            error.statusCode === 401 ? 'Invalid token' : error.message;
          this.notificationStore.error(message);
        });
      }
    );
  }

  @action
  verifyEmail() {
    this.error = null;
    this.processing = true;

    UserService.verifyEmail().then(
      () => {
        runInAction(() => {
          this.processing = false;
          this.notificationStore.info(
            'A link to verify your identity was sent to your email address'
          );
        });
      },
      error => {
        runInAction(() => {
          this.processing = false;
          this.error = error;
        });
      }
    );
  }

  // invoked by the logout function
  @action.bound
  clearProfile() {
    this.profile = null;
  }

  // private
  @action.bound
  setProfile(profile) {
    // this.profile = Object.assign(Object.assign({}, initialProfile), profile);
    this.profile = profile;
  }
}
