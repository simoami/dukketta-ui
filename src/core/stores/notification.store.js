import { observable, action } from 'mobx';

export default class NotificationStore {

  @observable messageInfo = null;
  @observable duration = 2000;

  @action
  info(message) {
    this.messageInfo = {
      message,
      type: 'info'
    };
    this.message = message;
    this.duration = 4000;
  }

  @action
  success(message) {
    this.messageInfo = {
      message,
      type: 'success'
    };
    this.duration = 4000;
  }

  @action
  warning(message) {
    this.messageInfo = {
      message,
      type: 'warning'
    };
    this.duration = 5000;
  }

  @action
  error(message) {

    this.messageInfo = {
      message: message instanceof Error ? message.message : message,
      type: 'error'
    };
    this.duration = 8000;
  }

  @action
  clear() {
    this.messageInfo = null;
    this.duration = 0;
  }
}
