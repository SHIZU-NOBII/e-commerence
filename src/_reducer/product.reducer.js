import { productConstants } from "../_constants/product.constant";

const initialState = {
  loading: false,
  products: [],
  cart: [],
  cartCount: 0,
  error: null,
  addingToCart: {},
};

export function productReducer(state = initialState, action) {
  switch (action.type) {
    case productConstants.GET_PRODUCTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case productConstants.GET_PRODUCTS_SUCCESS:
      return {
        ...state,
        loading: false,
        products: action.payload,
        error: null,
      };
    case productConstants.GET_PRODUCTS_FAILURE:
      return {
        ...state,
        loading: false,
        products: [],
        error: action.error,
      };
    case productConstants.ADD_TO_CART_REQUEST:
      return {
        ...state,
        addingToCart: {
          ...state.addingToCart,
          [action.payload.id]: true,
        },
        error: null,
      };
    case productConstants.ADD_TO_CART_SUCCESS:
      return {
        ...state,
        addingToCart: {
          ...state.addingToCart,
          [action.payload.id]: false,
        },
        cart: [...state.cart, action.payload],
        cartCount: state.cartCount + 1,
        error: null,
      };
    case productConstants.ADD_TO_CART_FAILURE:
      return {
        ...state,
        addingToCart: {
          ...state.addingToCart,
          [action.payload?.id]: false,
        },
        error: action.error,
      };
    case productConstants.UPDATE_CART_QUANTITY:
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
        cartCount: state.cart.reduce(
          (total, item) =>
            item.id === action.payload.productId
              ? total - item.quantity + action.payload.quantity
              : total + item.quantity,
          0
        ),
      };
    case productConstants.REMOVE_FROM_CART:
      const itemToRemove = state.cart.find(
        (item) => item.id === action.payload
      );
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
        cartCount: state.cartCount - (itemToRemove ? itemToRemove.quantity : 0),
      };
    case productConstants.TOGGLE_CART:
      return {
        ...state,
        isCartOpen: !state.isCartOpen,
      };
    case productConstants.CLEAR_PRODUCTS:
      return {
        ...state,
        products: [],
        cart: [],
        cartCount: 0,
        isCartOpen: false,
        error: null,
      };
    default:
      return state;
  }
}
