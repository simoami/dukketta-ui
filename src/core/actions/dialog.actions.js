import { dialogConstants as constants } from 'core/constants';

export const dialogActions = {
  openConfirmationDialog,
  closeConfirmationDialog
};

function openConfirmationDialog(item) {
  return { type: constants.OPEN_PROMPT, item };
}

function closeConfirmationDialog(item) {
  return { type: constants.CLOSE_PROMPT, item };
}
