import { userConstants } from "../_constants/user.constant";
import { userService } from "../_service/user.service";
import { toast } from "react-toastify";

export const userActions = {
  login,
  register,
  logout,
  getProfile,
  toggleAuthModal,
};

function login(credentials) {
  return (dispatch) => {
    dispatch(request(credentials));

    userService
      .login(credentials)
      .then((data) => data.json())
      .then((response) => {
        if (response.success) {
          dispatch(success(response.data));
          toast.success(response.message);
        } else {
          dispatch(failure(response.message));
          toast.error(response.message);
        }
      })
      .catch((error) => {
        dispatch(failure(error.toString()));
        toast.error("Login failed");
      });
  };

  function request(user) {
    return { type: userConstants.LOGIN_REQUEST, payload: user };
  }
  function success(user) {
    return { type: userConstants.LOGIN_SUCCESS, payload: user };
  }
  function failure(error) {
    return { type: userConstants.LOGIN_FAILURE, error };
  }
}

function register(userData) {
  return (dispatch) => {
    dispatch(request(userData));

    userService
      .register(userData)
      .then((data) => data.json())
      .then((response) => {
        if (response.success) {
          dispatch(success(response.data));
          toast.success(response.message);
        } else {
          dispatch(failure(response.message));
          toast.error(response.message);
        }
      })
      .catch((error) => {
        dispatch(failure(error.toString()));
        toast.error("Registration failed");
      });
  };

  function request(user) {
    return { type: userConstants.REGISTER_REQUEST, payload: user };
  }
  function success(user) {
    return { type: userConstants.REGISTER_SUCCESS, payload: user };
  }
  function failure(error) {
    return { type: userConstants.REGISTER_FAILURE, error };
  }
}

function logout() {
  userService.logout();
  toast.success("Logged out successfully");
  return { type: userConstants.LOGOUT };
}

function getProfile() {
  return (dispatch) => {
    dispatch(request());

    userService
      .getProfile()
      .then((data) => data.json())
      .then((response) => {
        if (response.success && response.data) {
          dispatch(success(response.data));
        } else {
          dispatch(failure("No user found"));
        }
      })
      .catch((error) => {
        dispatch(failure(error.toString()));
      });
  };

  function request() {
    return { type: userConstants.GET_PROFILE_REQUEST };
  }
  function success(user) {
    return { type: userConstants.GET_PROFILE_SUCCESS, payload: user };
  }
  function failure(error) {
    return { type: userConstants.GET_PROFILE_FAILURE, error };
  }
}

function toggleAuthModal() {
  return { type: userConstants.TOGGLE_AUTH_MODAL };
}
