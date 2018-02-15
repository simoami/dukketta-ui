import { projectConstants } from 'core/constants';
import { projectService } from 'core/services';
import { alertActions } from './';

export const projectActions = {
  getAll,
  getById,
  create,
  update,
  deleteOpenPrompt,
  deleteClosePrompt,
  deleteProject
};

function getAll() {
  return dispatch => {
    dispatch(request());

    projectService.getAll()
      .then(
        projects => {
          dispatch(success(projects));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request() { return { type: projectConstants.GETALL_REQUEST } }
  function success(projects) { return { type: projectConstants.GETALL_SUCCESS, projects } }
  function failure(error) { return { type: projectConstants.GETALL_FAILURE, error } }
}

function getById(id) {
  return dispatch => {
    dispatch(request(id));

    projectService.getById(id)
      .then(
        project => {
          dispatch(success(project));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request() { return { type: projectConstants.GETBYID_REQUEST } }
  function success(project) { return { type: projectConstants.GETBYID_SUCCESS, project } }
  function failure(error) { return { type: projectConstants.GETBYID_FAILURE, error } }
}

function create(project) {
  return dispatch => {
    dispatch(request(project));

    projectService.create(project)
      .then(
        project => {
          dispatch(success(project));
          dispatch(alertActions.success(`Project ${project.name} successfully created`));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(project) { return { type: projectConstants.CREATE_REQUEST, project } }
  function success(project) { return { type: projectConstants.CREATE_SUCCESS, project } }
  function failure(error) { return { type: projectConstants.CREATE_FAILURE, error } }
}

function update(project) {
  return dispatch => {
    dispatch(request(project));

    projectService.update(project)
      .then(
        project => {
          dispatch(success(project));
          dispatch(alertActions.success(`Project ${project.name} successfully updated`));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(project) { return { type: projectConstants.CREATE_REQUEST, project } }
  function success(project) { return { type: projectConstants.CREATE_SUCCESS, project } }
  function failure(error) { return { type: projectConstants.CREATE_FAILURE, error } }
}

function deleteOpenPrompt(project) {
  return { type: projectConstants.DELETE_OPEN_PROMPT, project };
}

function deleteClosePrompt() {
  return { type: projectConstants.DELETE_CLOSE_PROMPT };
}

function deleteProject(project) {
  return dispatch => {
    dispatch(request({ project }));
    return projectService.deleteById(project.id)
      .then(
        project => {
          dispatch(success(project));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(project) { return { type: projectConstants.DELETE_REQUEST, project } }
  function success(project) { return { type: projectConstants.DELETE_SUCCESS, project } }
  function failure(error) { return { type: projectConstants.DELETE_FAILURE, error } }
}

