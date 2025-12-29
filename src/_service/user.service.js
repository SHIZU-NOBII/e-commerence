export const userService = {
  login,
  register,
  logout,
  getProfile,
};

function login(credentials) {
  // Mock login service
  return new Promise((resolve) => {
    setTimeout(() => {
      if (
        credentials.email === "user@example.com" &&
        credentials.password === "secret123"
      ) {
        const user = {
          id: 1,
          name: "John Doe",
          email: credentials.email,
          token: "mock-jwt-token",
        };
        localStorage.setItem("user", JSON.stringify(user));
        resolve({
          json: () =>
            Promise.resolve({
              success: true,
              data: user,
              message: "Login successful",
            }),
        });
      } else {
        resolve({
          json: () =>
            Promise.resolve({
              success: false,
              message: "Invalid credentials. Use user@example.com / secret123",
            }),
        });
      }
    }, 1000);
  });
}

function register(userData) {
  // Mock register service
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        token: "mock-jwt-token",
      };
      localStorage.setItem("user", JSON.stringify(user));
      resolve({
        json: () =>
          Promise.resolve({
            success: true,
            data: user,
            message: "Registration successful",
          }),
      });
    }, 1000);
  });
}

function logout() {
  localStorage.removeItem("user");
  return Promise.resolve();
}

function getProfile() {
  const user = JSON.parse(localStorage.getItem("user"));
  return Promise.resolve({
    json: () =>
      Promise.resolve({
        success: true,
        data: user,
      }),
  });
}
