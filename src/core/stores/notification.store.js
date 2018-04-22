import { observable, action } from 'mobx';

export default class NotificationStore {

  @observable messageInfo = null;
  @observable show = false;
  @observable duration = 2000;

  @action
  info(message) {
    this.messageInfo = {
      message,
      type: 'info'
    };
    this.message = message;
    this.duration = 3000;
    this.show = true;
  }

  @action
  success(message) {
    this.messageInfo = {
      message,
      type: 'success'
    };
    this.duration = 3000;
    this.show = true;
  }

  @action
  warning(message) {
    this.messageInfo = {
      message,
      type: 'warning'
    };
    this.duration = 4000;
    this.show = true;
  }

  @action
  error(message) {
    this.messageInfo = {
      message,
      type: 'error'
    };
    this.duration = 6000;
    this.show = true;
  }

  @action
  clear() {
    this.messageInfo = null;
    this.duration = 0;
    this.show = false;
  }
}
