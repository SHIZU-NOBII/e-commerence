export const wishlistService = {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
};

function addToWishlist(product) {
  // Mock wishlist service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        json: () =>
          Promise.resolve({
            success: true,
            message: "Added to wishlist",
            data: product,
          }),
      });
    }, 500);
  });
}

function removeFromWishlist(productId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        json: () =>
          Promise.resolve({
            success: true,
            message: "Removed from wishlist",
          }),
      });
    }, 300);
  });
}

function getWishlist() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  return Promise.resolve({
    json: () =>
      Promise.resolve({
        success: true,
        data: wishlist,
      }),
  });
}
