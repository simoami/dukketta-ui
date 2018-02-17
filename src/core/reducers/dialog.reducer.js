import { dialogConstants as constants } from 'core/constants';

export function dialog(state = {}, action) {
  switch (action.type) {
    case constants.OPEN_PROMPT:
      return {
        ...state,
        showPrompt: true,
        item: action.item
      };
    case constants.CLOSE_PROMPT:
      return {
        ...state,
        showPrompt: false
      };

    default:
      return state
  }
}
