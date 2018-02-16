import { dialogConstants as constants } from 'core/constants';

export function dialog(state = {}, action) {
  switch (action.type) {
    case constants.DELETE_OPEN_PROMPT:
      return {
        ...state,
        deletePrompt: true,
        item: action.item
      };
    case constants.DELETE_CLOSE_PROMPT:
      return {
        ...state,
        deletePrompt: false
      };

    default:
      return state
  }
}
