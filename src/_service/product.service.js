export const productService = {
  getProducts,
  addToCart,
};

function getProducts() {
  const requestOptions = {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  };

  return fetch("https://fakestoreapi.com/products?limit=12", requestOptions);
}

function addToCart(productData) {
  // Yahan aap actual cart API call kar sakte hain
  // Abhi ke liye mock response return kar rahe hain
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        json: () =>
          Promise.resolve({
            success: true,
            message: "Product added to cart successfully",
            data: productData,
          }),
      });
    }, 500);
  });
}
