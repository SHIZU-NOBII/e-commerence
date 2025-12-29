import { filterConstants } from "../_constants/filter.constant";

const initialState = {
  searchQuery: "",
  selectedCategory: "all",
  priceRange: { min: 0, max: 1000 },
  sortBy: "default", // default, price-low, price-high, name
  categories: [],
  loading: false,
  error: null,
};

export function filterReducer(state = initialState, action) {
  switch (action.type) {
    case filterConstants.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };
    case filterConstants.SET_CATEGORY_FILTER:
      return {
        ...state,
        selectedCategory: action.payload,
      };
    case filterConstants.SET_PRICE_RANGE:
      return {
        ...state,
        priceRange: action.payload,
      };
    case filterConstants.SET_SORT_BY:
      return {
        ...state,
        sortBy: action.payload,
      };
    case filterConstants.CLEAR_FILTERS:
      return {
        ...state,
        searchQuery: "",
        selectedCategory: "all",
        priceRange: { min: 0, max: 1000 },
        sortBy: "default",
      };
    case filterConstants.GET_CATEGORIES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case filterConstants.GET_CATEGORIES_SUCCESS:
      return {
        ...state,
        loading: false,
        categories: action.payload,
        error: null,
      };
    case filterConstants.GET_CATEGORIES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };
    default:
      return state;
  }
}
