import { userConstants } from "../_constants/user.constant";

const user = JSON.parse(localStorage.getItem("user"));
const initialState = user
  ? {
      loggedIn: true,
      user,
      loading: false,
      error: null,
      isAuthModalOpen: false,
    }
  : {
      loggedIn: false,
      user: null,
      loading: false,
      error: null,
      isAuthModalOpen: false,
    };

export function userReducer(state = initialState, action) {
  switch (action.type) {
    case userConstants.LOGIN_REQUEST:
    case userConstants.REGISTER_REQUEST:
    case userConstants.GET_PROFILE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case userConstants.LOGIN_SUCCESS:
    case userConstants.REGISTER_SUCCESS:
    case userConstants.GET_PROFILE_SUCCESS:
      return {
        ...state,
        loggedIn: true,
        user: action.payload,
        loading: false,
        error: null,
        isAuthModalOpen: false,
      };
    case userConstants.LOGIN_FAILURE:
    case userConstants.REGISTER_FAILURE:
    case userConstants.GET_PROFILE_FAILURE:
      return {
        ...state,
        loggedIn: false,
        user: null,
        loading: false,
        error: action.error,
      };
    case userConstants.LOGOUT:
      return {
        ...state,
        loggedIn: false,
        user: null,
        error: null,
      };
    case userConstants.TOGGLE_AUTH_MODAL:
      return {
        ...state,
        isAuthModalOpen: !state.isAuthModalOpen,
      };
    default:
      return state;
  }
}
