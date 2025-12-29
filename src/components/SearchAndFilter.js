import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Filter, X } from "lucide-react";
import { filterActions } from "../_action/filter.action";

const SearchAndFilter = () => {
  const dispatch = useDispatch();
  const { searchQuery, selectedCategory, sortBy, categories } = useSelector(
    (state) => state.filters
  );

  const handleSearchChange = (e) => {
    dispatch(filterActions.setSearchQuery(e.target.value));
  };

  const handleCategoryChange = (e) => {
    dispatch(filterActions.setCategoryFilter(e.target.value));
  };

  const handleSortChange = (e) => {
    dispatch(filterActions.setSortBy(e.target.value));
  };

  const clearFilters = () => {
    dispatch(filterActions.clearFilters());
  };

  return (
    <div className="search-filter-container">
      {/* Search Bar */}
      <div className="search-bar">
        <div className="search-input-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="filters-row">
        {/* Category Filter */}
        <div className="filter-group">
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div className="filter-group">
          <select
            value={sortBy}
            onChange={handleSortChange}
            className="filter-select"
          >
            <option value="default">Sort By</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(searchQuery ||
          selectedCategory !== "all" ||
          sortBy !== "default") && (
          <button className="clear-filters-btn" onClick={clearFilters}>
            <X size={16} />
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchAndFilter;
