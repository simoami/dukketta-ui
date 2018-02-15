import { projectConstants } from 'core/constants';

export function projects(state = {}, action) {
  switch (action.type) {
  // case projectConstants.RECOVER_PASSWORD_REQUEST:
  //   return {
  //     loading: true
  //   };
  // case projectConstants.RECOVER_PASSWORD_SUCCESS:
  //   return {};
  // case projectConstants.RECOVER_PASSWORD_FAILURE:
  //   return {
  //     error: action.error
  //   };
  case projectConstants.GETALL_REQUEST:
    return {
      loading: true
    };
  case projectConstants.GETALL_SUCCESS:
    return {
      items: action.projects
    };
  case projectConstants.GETALL_FAILURE:
    return {
      error: action.error
    };

  case projectConstants.GETBYID_REQUEST:
    return {
      loading: true
    };
  case projectConstants.GETBYID_SUCCESS:
    return {
      item: action.project
    };
  case projectConstants.GETBYID_FAILURE:
    return {
      error: action.error
    };

  case projectConstants.CREATE_REQUEST:
    return {
      creating: true
    };
  case projectConstants.CREATE_SUCCESS:
    return {
      items: action.projects
    };
  case projectConstants.CREATE_FAILURE:
    return {
      error: action.error
    };

  case projectConstants.UPDATE_REQUEST:
    return {
      updating: true
    };
  case projectConstants.UPDATE_SUCCESS:
    return {
      items: action.projects
    };
  case projectConstants.UPDATE_FAILURE:
    return {
      error: action.error
    };

  case projectConstants.DELETE_OPEN_PROMPT:
    return {
      projectToDelete: action.project
    };
  case projectConstants.DELETE_CLOSE_PROMPT:
    return {};
  case projectConstants.DELETE_REQUEST:
    // add 'deleting:true' property to project being deleted
    return {
      deleting: true
    };
    // return {
    //   ...state,
    //   items: state.items.map(project =>
    //       project.id === action.id
    //         ? { ...project, deleting: true }
    //         : project
    //     )
    // };
  case projectConstants.DELETE_SUCCESS:
      // remove deleted project from state
    return {
      items: state.items.filter(project => project.id !== action.id)
    };
  case projectConstants.DELETE_FAILURE:
      // remove 'deleting:true' property and add 'deleteError:[error]' property to project
    return {
      ...state,
      items: state.items.map(project => {
        if (project.id === action.id) {
          // make copy of project without 'deleting:true' property

          // eslint-disable-next-line no-unused-vars
          const { deleting, ...projectCopy } = project;
          // return copy of project with 'deleteError:[error]' property
          return { ...projectCopy, deleteError: action.error };
        }
        return project;
      })
    };
  default:
    return state
  }
}
