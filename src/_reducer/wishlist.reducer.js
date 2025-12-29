import { wishlistConstants } from "../_constants/wishlist.constant";

const initialState = {
  items: [],
  loading: false,
  error: null,
  isWishlistOpen: false,
};

export function wishlistReducer(state = initialState, action) {
  switch (action.type) {
    case wishlistConstants.ADD_TO_WISHLIST_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case wishlistConstants.ADD_TO_WISHLIST_SUCCESS:
      const existsInWishlist = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existsInWishlist) {
        return state; // Don't add duplicate
      }
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload],
        error: null,
      };
    case wishlistConstants.ADD_TO_WISHLIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    case wishlistConstants.REMOVE_FROM_WISHLIST:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case wishlistConstants.TOGGLE_WISHLIST:
      return {
        ...state,
        isWishlistOpen: !state.isWishlistOpen,
      };
    case wishlistConstants.CLEAR_WISHLIST:
      return {
        ...state,
        items: [],
        error: null,
      };
    default:
      return state;
  }
}
