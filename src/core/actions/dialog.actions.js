import { dialogConstants as constants } from 'core/constants';

export const dialogActions = {
  deleteOpenPrompt,
  deleteClosePrompt
};

function deleteOpenPrompt(item) {
  return { type: constants.DELETE_OPEN_PROMPT, item };
}

function deleteClosePrompt() {
  return { type: constants.DELETE_CLOSE_PROMPT };
}
