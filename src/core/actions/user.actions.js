import { userConstants } from 'core/constants';
import { userService } from 'core/services';
import { alertActions } from './';

export const userActions = {
  login,
  logout,
  register,
  recoverPassword,
  resetPassword
};

function login(email, password) {
  return dispatch => {
    dispatch(request({ email }));
    userService.login(email, password)
      .then(
        user => {
          dispatch(success(user));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error('Invalid email or password. Please try again'));
        }
      );
  };

  function request(user) { return { type: userConstants.LOGIN_REQUEST, user } }
  function success(user) { return { type: userConstants.LOGIN_SUCCESS, user } }
  function failure(error) { return { type: userConstants.LOGIN_FAILURE, error } }
}

function logout() {
  userService.logout();
  return { type: userConstants.LOGOUT };
}

function register(user) {
  return dispatch => {
    dispatch(request(user));

    userService.register(user)
      .then(
        user => {
          dispatch(success(user));
          dispatch(alertActions.success('You have successfully registered.'));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(user) { return { type: userConstants.REGISTER_REQUEST, user } }
  function success(user) { return { type: userConstants.REGISTER_SUCCESS, user } }
  function failure(error) { return { type: userConstants.REGISTER_FAILURE, error } }
}

function recoverPassword(user) {
  return dispatch => {
    dispatch(request(user));

    userService.recoverPassword(user)
      .then(
        user => {
          dispatch(success(user));
          dispatch(alertActions.success('A valid email was sent to you with details to reset your password.'));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(user) { return { type: userConstants.RECOVER_PASSWORD_REQUEST, user } }
  function success(user) { return { type: userConstants.RECOVER_PASSWORD_SUCCESS, user } }
  function failure(error) { return { type: userConstants.RECOVER_PASSWORD_FAILURE, error } }
}

function resetPassword(password) {
  return dispatch => {
    dispatch(request(password));

    userService.resetPassword(password)
      .then(
        user => {
          dispatch(success(user));
          dispatch(alertActions.success('Your password was successfully updated.'));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(password) { return { type: userConstants.RESET_PASSWORD_REQUEST, password } }
  function success(password) { return { type: userConstants.RESET_PASSWORD_SUCCESS, password } }
  function failure(error) { return { type: userConstants.RESET_PASSWORD_FAILURE, error } }
}
