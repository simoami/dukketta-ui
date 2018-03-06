import { observable, action } from 'mobx';

class NotificationStore {

  @observable type = 'info';
  @observable message = '';
  @observable show = false;
  @observable duration = 2000;

  @action
  info(message) {
    this.type = 'info';
    this.message = message;
    this.duration = 3000;
    this.show = true;
  }

  @action
  success(message) {
    this.type = 'success';
    this.message = message;
    this.duration = 3000;
    this.show = true;
  }

  @action
  warning(message) {
    this.type = 'warning';
    this.message = message;
    this.duration = 4000;
    this.show = true;
  }

  @action
  error(message) {
    this.type = 'error';
    this.message = message;
    this.duration = 6000;
    this.show = true;
  }

  @action
  clear() {
    this.message = '';
    this.duration = 0;
    this.show = false;
  }
}

const store = window.notificationStore = new NotificationStore();

export default store;
export { NotificationStore };
