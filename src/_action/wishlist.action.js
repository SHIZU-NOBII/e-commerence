import { wishlistConstants } from "../_constants/wishlist.constant";
import { wishlistService } from "../_service/wishlist.service";
import { toast } from "react-toastify";

export const wishlistActions = {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
};

function addToWishlist(product) {
  return (dispatch) => {
    dispatch(request(product));

    wishlistService
      .addToWishlist(product)
      .then((data) => data.json())
      .then((response) => {
        if (response.success) {
          dispatch(success(product));
          toast.success("Added to wishlist!");
        } else {
          dispatch(failure(response.message));
          toast.error(response.message);
        }
      })
      .catch((error) => {
        dispatch(failure(error.toString()));
        toast.error("Failed to add to wishlist");
      });
  };

  function request(product) {
    return {
      type: wishlistConstants.ADD_TO_WISHLIST_REQUEST,
      payload: product,
    };
  }
  function success(product) {
    return {
      type: wishlistConstants.ADD_TO_WISHLIST_SUCCESS,
      payload: product,
    };
  }
  function failure(error) {
    return { type: wishlistConstants.ADD_TO_WISHLIST_FAILURE, error };
  }
}

function removeFromWishlist(productId) {
  return (dispatch) => {
    wishlistService
      .removeFromWishlist(productId)
      .then(() => {
        dispatch({
          type: wishlistConstants.REMOVE_FROM_WISHLIST,
          payload: productId,
        });
        toast.success("Removed from wishlist");
      })
      .catch((error) => {
        toast.error("Failed to remove from wishlist");
      });
  };
}

function toggleWishlist() {
  return { type: wishlistConstants.TOGGLE_WISHLIST };
}

function clearWishlist() {
  return { type: wishlistConstants.CLEAR_WISHLIST };
}
