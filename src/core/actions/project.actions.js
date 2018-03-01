import { projectConstants as constants } from 'core/constants';
import { projectService as service } from 'core/services';
import { alertActions } from './';

export const projectActions = {
  getAll,
  getById,
  create,
  update,
  deleteProject,
  deleteEntity
};

function getAll() {
  return dispatch => {
    dispatch(request());

    return service.getAll()
      .then(
        items => {
          dispatch(success(items));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request() { return { type: constants.GETALL_REQUEST } }
  function success(items) { return { type: constants.GETALL_SUCCESS, items } }
  function failure(error) { return { type: constants.GETALL_FAILURE, error } }
}

function getById(id) {
  return dispatch => {
    dispatch(request(id));

    service.getById(id)
      .then(
        item => {
          dispatch(success(item));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request() { return { type: constants.GETBYID_REQUEST } }
  function success(item) { return { type: constants.GETBYID_SUCCESS, item } }
  function failure(error) { return { type: constants.GETBYID_FAILURE, error } }
}

function create(item) {
  return dispatch => {
    dispatch(request(item));

    service.create(item)
      .then(
        item => {
          dispatch(success(item));
          dispatch(alertActions.success(`Project ${item.name} successfully created`));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(item) { return { type: constants.CREATE_REQUEST, item } }
  function success(item) { return { type: constants.CREATE_SUCCESS, item } }
  function failure(error) { return { type: constants.CREATE_FAILURE, error } }
}

function update(item) {
  return dispatch => {
    dispatch(request(item));

    service.update(item)
      .then(
        item => {
          dispatch(success(item));
          dispatch(alertActions.success(`Project ${item.name} successfully updated`));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(item) { return { type: constants.CREATE_REQUEST, item } }
  function success(item) { return { type: constants.CREATE_SUCCESS, item } }
  function failure(error) { return { type: constants.CREATE_FAILURE, error } }
}

function deleteProject(item) {
  return dispatch => {
    dispatch(request({ item }));
    return service.deleteById(item.id)
      .then(
        () => {
          dispatch(success(item));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(item) { return { type: constants.DELETE_REQUEST, item } }
  function success(item) { return { type: constants.DELETE_SUCCESS, item } }
  function failure(error) { return { type: constants.DELETE_FAILURE, error } }
}

function deleteEntity(item) {
  return dispatch => {
    dispatch(request({ item }));
    return service.deleteEntityById(item.project.id, item.id)
      .then(() => dispatch(projectActions.getAll()))
      .then(
        () => {
          dispatch(success(item));
        },
        error => {
          dispatch(failure(error));
          dispatch(alertActions.error(error));
        }
      );
  };

  function request(item) { return { type: constants.DELETE_ENTITY_REQUEST, item } }
  function success(item) { return { type: constants.DELETE_ENTITY_SUCCESS, item } }
  function failure(error) { return { type: constants.DELETE_ENTITY_FAILURE, error } }
}
