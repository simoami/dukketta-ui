import { combineReducers } from 'redux';

import { authentication } from './authentication.reducer';
import { registration } from './registration.reducer';
import { users } from './users.reducer';
import { projects } from './projects.reducer';
import { entities } from './entities.reducer';
import { alert } from './alert.reducer';
import { dialog } from './dialog.reducer';

const rootReducer = combineReducers({
  authentication,
  registration,
  users,
  projects,
  entities,
  alert,
  dialog
});

export default rootReducer;
