import {projectConstants as constants} from 'core/constants';

const initialState = {
  items: []
};
export function projects(state = initialState, action) {
  switch (action.type) {
    case constants.GETALL_REQUEST:
      return {
        ...state,
        loading: true
      };
    case constants.GETALL_SUCCESS:
      return {
        ...state,
        items: action.items,
        loading: false
      };
    case constants.GETALL_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error
      };

    case constants.GETBYID_REQUEST:
      return {
        ...state,
        loading: true
      };
    case constants.GETBYID_SUCCESS:
      return {
        ...state,
        loading: false,
        item: action.item
      };
    case constants.GETBYID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error
      };

    case constants.CREATE_REQUEST:
      return {
        ...state,
        creating: true
      };
    case constants.CREATE_SUCCESS:
      return {
        ...state,
        creating: false,
        items: action.items
      };
    case constants.CREATE_FAILURE:
      return {
        ...state,
        creating: false,
        error: action.error
      };

    case constants.UPDATE_REQUEST:
      return {
        ...state,
        updating: true
      };
    case constants.UPDATE_SUCCESS:
      return {
        ...state,
        updating: false,
        item: action.item
      };
    case constants.UPDATE_FAILURE:
      return {
        ...state,
        updating: false,
        error: action.error
      };
    case constants.DELETE_REQUEST:
      return {
        ...state,
        deleting: true
      };
    case constants.DELETE_SUCCESS:
      // remove deleted item from state
      return {
        ...state,
        deleting: false,
        items: state.items.filter(item => item.id !== action.item.id)
      };
    case constants.DELETE_FAILURE:
      return {
        ...state,
        deleting: false,
        error: action.error
      };
    case constants.DELETE_ENTITY_REQUEST:
      return {
        ...state,
        deleting: true
      };
    case constants.DELETE_ENTITY_SUCCESS:
      // remove deleted item from state
      return {
        ...state,
        deleting: false,
        items: state.items.filter(item => item.id !== action.item.id)
      };
    case constants.DELETE_ENTITY_FAILURE:
      return {
        ...state,
        deleting: false,
        error: action.error
      };
    default:
      return state
  }
}
