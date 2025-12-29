import { productConstants } from "../_constants/product.constant";
import { productService } from "../_service/product.service";
import { toast } from "react-toastify";

export const productActions = {
  getProducts,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  toggleCart,
  clearProducts,
};

function getProducts() {
  return (dispatch) => {
    dispatch(request());

    productService
      .getProducts()
      .then((data) => {
        return data.json();
      })
      .then((response) => {
        if (response || Array.isArray(response)) {
          dispatch(success(response));
          // Remove toast for products loading
        } else {
          dispatch(failure("Failed to load products"));
          toast.error("Failed to load products");
        }
      })
      .catch((error) => {
        dispatch(failure(error.toString()));
        toast.error("Error loading products");
      });
  };

  function request() {
    return { type: productConstants.GET_PRODUCTS_REQUEST };
  }
  function success(products) {
    return { type: productConstants.GET_PRODUCTS_SUCCESS, payload: products };
  }
  function failure(error) {
    return { type: productConstants.GET_PRODUCTS_FAILURE, error };
  }
}

function addToCart(product) {
  return (dispatch) => {
    dispatch(request(product));

    productService
      .addToCart(product)
      .then((data) => {
        return data.json();
      })
      .then((transaction) => {
        if (transaction.success) {
          dispatch(success(product));
          toast.success("Added to cart!");
        } else {
          dispatch(failure(transaction.message));
          toast.error(transaction.message);
        }
      })
      .catch((error) => {
        toast.error("Error adding to cart");
        dispatch(failure(error.toString()));
      });
  };

  function request(product) {
    return { type: productConstants.ADD_TO_CART_REQUEST, payload: product };
  }
  function success(product) {
    return { type: productConstants.ADD_TO_CART_SUCCESS, payload: product };
  }
  function failure(error) {
    return { type: productConstants.ADD_TO_CART_FAILURE, error };
  }
}

function clearProducts() {
  return { type: productConstants.CLEAR_PRODUCTS };
}

function updateCartQuantity(productId, quantity) {
  return {
    type: productConstants.UPDATE_CART_QUANTITY,
    payload: { productId, quantity },
  };
}

function removeFromCart(productId) {
  return {
    type: productConstants.REMOVE_FROM_CART,
    payload: productId,
  };
}

function toggleCart() {
  return {
    type: productConstants.TOGGLE_CART,
  };
}
