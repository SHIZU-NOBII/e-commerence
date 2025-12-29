import { filterConstants } from "../_constants/filter.constant";
import { filterService } from "../_service/filter.service";
import { toast } from "react-toastify";

export const filterActions = {
  setSearchQuery,
  setCategoryFilter,
  setPriceRange,
  setSortBy,
  clearFilters,
  getCategories,
};

function setSearchQuery(query) {
  return {
    type: filterConstants.SET_SEARCH_QUERY,
    payload: query,
  };
}

function setCategoryFilter(category) {
  return {
    type: filterConstants.SET_CATEGORY_FILTER,
    payload: category,
  };
}

function setPriceRange(min, max) {
  return {
    type: filterConstants.SET_PRICE_RANGE,
    payload: { min, max },
  };
}

function setSortBy(sortBy) {
  return {
    type: filterConstants.SET_SORT_BY,
    payload: sortBy,
  };
}

function clearFilters() {
  return { type: filterConstants.CLEAR_FILTERS };
}

function getCategories() {
  return (dispatch) => {
    dispatch(request());

    filterService
      .getCategories()
      .then((data) => data.json())
      .then((categories) => {
        dispatch(success(categories));
      })
      .catch((error) => {
        dispatch(failure(error.toString()));
        toast.error("Failed to load categories");
      });
  };

  function request() {
    return { type: filterConstants.GET_CATEGORIES_REQUEST };
  }
  function success(categories) {
    return {
      type: filterConstants.GET_CATEGORIES_SUCCESS,
      payload: categories,
    };
  }
  function failure(error) {
    return { type: filterConstants.GET_CATEGORIES_FAILURE, error };
  }
}
