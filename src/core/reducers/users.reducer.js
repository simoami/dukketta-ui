import {userConstants} from 'core/constants';

export function users(state = {}, action) {
  switch (action.type) {
    case userConstants.RECOVER_PASSWORD_REQUEST:
      return {
        loading: true
      };
    case userConstants.RECOVER_PASSWORD_SUCCESS:
      return {};
    case userConstants.RECOVER_PASSWORD_FAILURE:
      return {
        error: action.error
      };
    default:
      return state
  }
}
