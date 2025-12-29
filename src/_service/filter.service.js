export const filterService = {
  getCategories,
  getFilteredProducts,
};

function getCategories() {
  return fetch("https://fakestoreapi.com/products/categories");
}

function getFilteredProducts(filters) {
  let url = "https://fakestoreapi.com/products";

  if (filters.category && filters.category !== "all") {
    url += `/category/${filters.category}`;
  }

  return fetch(url);
}
